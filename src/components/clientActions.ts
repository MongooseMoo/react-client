import { createContext, useContext, useLayoutEffect, useReducer } from 'react';
import type MudClient from '../client';
import { type Chord, formatChord } from '../keystrokeChords';
import {
  HEAD_RECENTER_CHORD, INTERACT_CHORD, INTERACT_MODE_CHORD, interactKeys, KEYS_HELP_CHORD, pointKeys,
  KEYS_MODE_CHORD, navigationKeyMaps, PAUSE_READING_CHORD, SEARCH_HISTORY_CHORD, STATUS_KEYS,
} from '../reservedShortcuts';
import { activeBindings, bindingLabel, findPadBinding, useKeystrokesStore } from '../stores/keystrokesStore';
import { PAD_NAMES } from '../gamepad/GamepadInput';
import { returnToDraft, setDraftAside } from '../inputFocus';
import { useInputStore } from '../stores/inputStore';
import { usePreferences } from '../stores/preferencesStore';
import { useReviewStore } from '../stores/reviewStore';

export interface ClientAction {
  name: string;
  description: string;
  shortcut?: string;
  sidebar?: boolean;
  run: () => void;
}

export interface ActionTargets {
  client: MudClient;
  sidebar: (id: string) => void;
  preferences: (target: HTMLElement) => void;
  replay?: () => void;
  review?: { search: () => void; bookmark: () => void; unreadMessage: () => void };
}

export const ChannelBuffers = createContext<{ bufferOrder: string[]; currentBufferIndex: number }>({
  bufferOrder: ['all'], currentBufferIndex: 0,
});

function controlName(control: HTMLElement): string {
  const label = (control as HTMLInputElement).labels?.[0];
  const text = control.getAttribute('aria-label') ?? (label
    ? Array.from(label.childNodes).filter(node => node !== control).map(node => node.textContent).join(' ')
    : control.textContent ?? '');
  const name = text.replace(/\s+/g, ' ').trim().replace(/:$/, '');
  const group = control.closest('fieldset')?.querySelector('legend')?.textContent;
  return group && !name.startsWith(group) ? `${group} – ${name}` : name;
}

function shortcut(control: HTMLElement) {
  return control.getAttribute('aria-keyshortcuts')?.replace('Control', 'Ctrl')
    ?? (control.accessKey ? `Access key ${control.accessKey.toUpperCase()}` : undefined);
}

// The sidebar stays mounted even when collapsed. Its rendered tabs already have
// the right order and aria-keyshortcuts. Observe the controls only while reading
// help or searching, never the transcript or the results themselves.
function useLiveControls(searching: boolean) {
  const [, refresh] = useReducer((count: number) => count + 1, 0);
  useLayoutEffect(() => {
    const observer = new MutationObserver(() => refresh());
    const updatePads = () => refresh();
    window.addEventListener('gamepadconnected', updatePads);
    window.addEventListener('gamepaddisconnected', updatePads);
    const roots = ['.toolbar', '.sidebar [role="tablist"]', '.command-input-container'];
    if (searching) roots.push('.preferences-dialog', '.sidebar', '.menu-prompt');
    for (const root of document.querySelectorAll(roots.join(','))) {
      observer.observe(root, {
        subtree: true, childList: true, characterData: true,
        attributes: true, attributeFilter: ['aria-label', 'aria-keyshortcuts', 'disabled', 'hidden'],
      });
    }
    refresh();
    return () => {
      observer.disconnect();
      window.removeEventListener('gamepadconnected', updatePads);
      window.removeEventListener('gamepaddisconnected', updatePads);
    };
  }, [searching]);
}

// Route keyboard actions through the same handlers as a physical press, including
// draft selection, history, repeated output review and the active channel scheme.
function press(target: HTMLElement, key: string, modifiers: KeyboardEventInit = {}) {
  target.focus();
  target.dispatchEvent(new KeyboardEvent('keydown', { bubbles: true, cancelable: true, key, ...modifiers }));
}

export function useClientActions(targets?: ActionTargets): ClientAction[] {
  useLiveControls(!!targets);
  const scheme = usePreferences(state => state.keyboard.navigationKeyScheme);
  const { bufferOrder, currentBufferIndex } = useContext(ChannelBuffers);
  const tracking = usePreferences(state => state.sound.headTracking);
  const overrides = usePreferences(state => state.keystrokes);
  const { layers, keysMode, interacting, keysHelp } = useKeystrokesStore();
  const active = [...activeBindings(layers, overrides, keysMode, interacting)];
  const { paused, reviewed, messages } = useReviewStore();
  const actions: ClientAction[] = [];
  const input = document.getElementById('command-input');
  const output = document.querySelector<HTMLElement>('.output[role="region"]');
  const command = input && !input.closest('[hidden]') ? input : undefined;
  const game = command ?? output ?? document.body;
  const interact = interacting && keysMode;
  const keyboard = (name: string, description: string, key: string, init: KeyboardEventInit,
    target = game, alternative?: string) => {
    const chord: Chord = { key: key.toLowerCase(), modifiers: [] };
    if (init.ctrlKey) chord.modifiers.push('ctrl');
    if (init.altKey) chord.modifiers.push('alt');
    if (init.shiftKey) chord.modifiers.push('shift');
    const primary = formatChord(chord);
    if (active.some(binding => formatChord(binding.chord) === primary)) return;
    actions.push({ name, description, shortcut: alternative ? `${primary} or ${alternative}` : primary,
      run: () => press(target, key, init) });
  };

  const controls = document.querySelectorAll<HTMLElement>(
    '.toolbar button, .toolbar input, .command-input-container > button, .sidebar-collapse-btn, ' +
    '.sidebar-resize-handle, .sidebar [role="tabpanel"] button, .sidebar [role="tabpanel"] input, ' +
    '.sidebar [role="tabpanel"] select, .output > button, .menu-prompt button, .menu-prompt [role="option"]');
  for (const control of controls) {
    if ((targets && control.matches('.palette-button')) || control.closest('[hidden], [inert], dialog, [aria-hidden="true"]') ||
        control.matches(':disabled, [aria-disabled="true"], [type="hidden"]')) continue;
    const name = controlName(control);
    if (!name) continue;
    const choice = control.matches('.menu-prompt [role="option"]');
    const button = control instanceof HTMLButtonElement || choice;
    const section = control.closest('[role="tabpanel"]')?.getAttribute('aria-labelledby');
    const scope = section ? document.getElementById(section)?.textContent : 'the client';
    let keys = shortcut(control);
    if (choice) keys = control.querySelector('.menu-prompt-key')?.textContent ?? undefined;
    if (control.matches('.menu-prompt-cancel')) keys = 'Escape';
    if (control.matches('.send-button') && !interact) keys = 'Enter';
    if (name === 'Pause sounds' && !interact && command) keys = 'Escape';
    if (keysHelp && !control.matches('.palette-button')) keys = control.accessKey ? keys : undefined;
    actions.push({ name, shortcut: keys,
      description: control.dataset.description ?? (button ? `Use ${name} in ${scope}.` : `Focus the ${name} control.`),
      run: () => { control.focus(); if (button) control.click(); } });
  }

  for (const tab of document.querySelectorAll<HTMLElement>('.sidebar [role="tab"]')) {
    actions.push({ name: tab.textContent ?? '', sidebar: true, description: 'Open this sidebar tab and focus its contents.',
      shortcut: keysHelp ? undefined : shortcut(tab), run: () => targets?.sidebar(tab.id) });
  }

  if (targets) {
    const prefs = document.querySelectorAll<HTMLElement>(
      '.preferences-dialog [role="tab"], .preferences-dialog [role="tabpanel"] :is(input,select,button,summary)');
    for (const control of prefs) {
      if (control.matches(':disabled, [type="hidden"]') || !control.closest('dialog')?.matches('.preferences-dialog')) continue;
      const panel = control.closest('[role="tabpanel"]');
      const section = panel && document.getElementById(panel.getAttribute('aria-labelledby') ?? '')?.textContent;
      const name = control.dataset.actionName ?? controlName(control);
      if (!name) continue;
      actions.push({ name: section ? name : `${name} preferences`,
        description: section ? `Focus this setting in Preferences, ${section}.` : 'Open this section of Preferences.',
        run: () => targets.preferences(control) });
    }
  }

  const mode = (name: string, description: string, chord: Chord, code: string) => {
    actions.push({ name, description, shortcut: formatChord(chord), run: () => press(game,
      chord.key.length === 1 ? chord.key : code, { code, altKey: true, shiftKey: chord.modifiers.includes('shift') }) });
  };
  mode(keysHelp ? 'End key help' : 'Key help', 'Hear what a key does without running it.', KEYS_HELP_CHORD, 'F1');
  if (keysHelp) return actions;

  mode('Keys mode', 'Turn game bindings on typing keys on or off.', KEYS_MODE_CHORD, 'KeyH');
  mode('Interact mode', 'Type a name to find a possession, person, room object or exit. Press ? for help.', INTERACT_MODE_CHORD, 'Backquote');
  if (tracking) mode('Recenter head tracking', 'Make the current direction straight ahead.', HEAD_RECENTER_CHORD, 'KeyO');
  if (interact) {
    for (const [key, name, description] of interactKeys) keyboard(name, description, key, {});
    for (const [key, name, description] of pointKeys) keyboard(name, description, key, { shiftKey: true });
    keyboard('Next thing', 'Select the next thing or exit.', 'Tab', {});
    keyboard('Previous thing', 'Select the previous thing or exit.', 'Tab', { shiftKey: true });
    keyboard('Interact', 'Open the selected thing’s menu.', INTERACT_CHORD.key, { ctrlKey: true });
    keyboard('End interact mode', 'Stop moving between things.', 'Escape', {});
  }

  if (command) {
    actions.push({ name: 'Command input', description: 'Return to your draft.', run: () => command.focus() });
    const { text, finishing, aside } = useInputStore.getState();
    if (text && !finishing) actions.push({ name: 'Set draft aside', description: 'Empty the command input and keep the draft for later.', run: () => { setDraftAside(); } });
    if (aside.length) actions.push({ name: 'Return to draft set aside', description: aside[aside.length - 1].text, run: () => { returnToDraft(); } });
    keyboard('Command history', 'Search previous commands. Escape keeps your draft.', 'r', { ctrlKey: true });
    keyboard('Verb help', 'Look up the command at the cursor.', 'F1', { ctrlKey: true });
    if (!interact) {
      keyboard('Older command', 'Recall an older match for a single-line draft.', 'ArrowUp', {});
      keyboard('Newer command', 'Recall a newer match for a single-line draft.', 'ArrowDown', {});
    }
    if (!interact) keyboard('Complete command', 'Suggest a verb, name, exit or missing argument.', 'Tab', {});
  }
  if (output) {
    actions.push({ name: 'Game output', description: 'Focus the transcript to review lines.', run: () => output.focus() });
    for (const [key, line] of [['Home', 'first'], ['End', 'last'], ['ArrowUp', 'previous'], ['ArrowDown', 'next']]) {
      if (!interact || key === 'End') keyboard(`Read ${line} output line`, 'Review a line with focus in game output.', key, {}, output);
    }
  }
  mode(paused ? 'Resume automatic reading' : 'Pause automatic reading',
    'Stop or start the reading of game text as it comes. Answers to your commands are still read.', PAUSE_READING_CHORD, 'KeyM');
  actions.push({ name: 'Search history', description: 'Find a line of game output or a channel message.',
    shortcut: formatChord(SEARCH_HISTORY_CHORD), run: () => targets?.review?.search() });
  if (reviewed) {
    actions.push({ name: 'Bookmark reviewed line', description: 'Add or remove a bookmark on the line or message you last reviewed.',
      run: () => targets?.review?.bookmark() });
  }
  if (messages) {
    actions.push({ name: 'First unread message', description: 'Go to the first channel message that came while reading was paused.',
      run: () => targets?.review?.unreadMessage() });
  }
  if (targets?.replay) {
    actions.push({ name: 'Replay', description: 'Go back over the last minutes: text, sounds and who was where.', run: targets.replay });
  }
  actions.push({ name: 'Stop speech', description: 'Cancel the current spoken message.', shortcut: 'Ctrl',
    run: () => targets?.client.cancelSpeech() });
  const nav = navigationKeyMaps[scheme];
  const alt = { altKey: true };
  const shifted = { altKey: true, shiftKey: true };
  for (const [key, readout] of Object.entries(STATUS_KEYS)) {
    if (!Object.values(nav).includes(key)) keyboard(`Read ${readout}`, 'Speak your current status.', key, alt);
  }
  for (const direction of ['left', 'right', 'up', 'down'] as const) {
    const name = { left: 'Previous buffer', right: 'Next buffer', up: 'Previous message', down: 'Next message' }[direction];
    keyboard(name, 'Review channel history.', `Arrow${direction[0].toUpperCase()}${direction.slice(1)}`,
      alt, game, `Alt+${nav[direction].toUpperCase()}`);
  }
  for (const [key, name] of [['PageUp', 'Back ten messages'], ['PageDown', 'Forward ten messages'],
    ['Home', 'First message'], ['End', 'Last message'], [' ', 'Repeat message'], ['Enter', 'Open message link']]) {
    keyboard(name, 'Review the current channel buffer.', key, alt);
  }
  keyboard('Copy message', 'Copy the reviewed channel message.', ' ', shifted);
  keyboard('Toggle timestamps', 'Change whether message times are spoken.', 't', shifted);
  if (bufferOrder[currentBufferIndex] !== 'all') {
    keyboard('Channel reading', 'Change how the current channel is read aloud.', 'r', shifted);
    keyboard('Delete buffer', 'Remove the current channel buffer.', 'Backspace', alt, game, 'Alt+Shift+Delete');
  }
  for (let i = 1; i <= 10; i++) {
    const key = String(i % 10);
    keyboard(`Recent output ${i}`, 'Read from newest to oldest. Repeat within half a second to copy.', key, { ctrlKey: true });
    keyboard(`Recent message ${i}`, 'Read from the current channel. Repeat to copy.', key, alt);
    if (bufferOrder[i - 1]) keyboard(`Select buffer ${i}`, `Jump to ${bufferOrder[i - 1]}.`, key, shifted);
  }

  for (const { layer, binding, chord } of active) {
    actions.push({ name: bindingLabel(binding), shortcut: formatChord(chord),
      description: `${layer.label}. ${binding.autosend ? 'Send' : 'Edit'} ${binding.command}`,
      run: () => {
        game.focus();
        targets?.client.gmcp.handlers['Client.Keystrokes']?.runBinding(binding);
      } });
  }
  if (layers.some(layer => layer.pads?.length)) {
    const pads = navigator.getGamepads?.() ?? [];
    PAD_NAMES.forEach((pad, index) => {
      const binding = findPadBinding(layers, pad);
      if (!binding) return;
      const available = pads.some(device => device?.connected && device.mapping === 'standard' && device.buttons[index]);
      actions.push({ name: binding.label ?? binding.command, shortcut: available ? `Gamepad ${pad}` : undefined,
        description: `${binding.autosend ? 'Send' : 'Edit'} ${binding.command}`,
        run: () => { game.focus(); targets?.client.gmcp.handlers['Client.Keystrokes']?.firePad(binding); } });
    });
  }
  return actions;
}
