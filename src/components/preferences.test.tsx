import { act, cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import Preferences from './preferences';
import { AudioDiagnosticsRing } from '../audio/audioDiagnostics';

const media = { diagnostics: new AudioDiagnosticsRing() };
import { usePreferences } from '../stores/preferencesStore';
import { suspendClientSpeech } from '../clientSpeechSuspension';
import { FakeRecognition, fakeRecognizer } from '../voiceInputTestHelpers';

vi.mock('../hooks/useVoices', () => ({ useVoices: () => [] }));
vi.mock('./AutoLogDialog', () => ({ default: () => null }));

beforeEach(() => {
  usePreferences.setState(usePreferences.getInitialState(), true);
  vi.stubGlobal('speechSynthesis', { cancel: vi.fn(), getVoices: () => [] });
});
afterEach(() => cleanup());

it('renders every section, Speech included, without asking the speech recognizer anything', () => {
  // Some browsers (headless Chromium 147) crash the page when asked about
  // on-device recognition; opening Preferences must never be what asks.
  const available = vi.fn((): Promise<'available'> => { throw new Error('probing crashes this browser'); });
  FakeRecognition.instances = [];
  window.webkitSpeechRecognition = fakeRecognizer(available);
  try {
    render(<Preferences media={media} />);
    expect(screen.getByRole('checkbox', { name: 'Local Echo' })).toBeTruthy();
    fireEvent.click(screen.getByRole('tab', { name: 'Speech' }));
    expect(screen.getByRole('checkbox', { name: 'Voice commands' })).toBeTruthy();
    expect(available).not.toHaveBeenCalled();
    expect(FakeRecognition.instances).toHaveLength(0);
  } finally {
    delete window.webkitSpeechRecognition;
  }
});

it('still renders when the speech recognizer throws on the check', async () => {
  const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
  window.webkitSpeechRecognition = fakeRecognizer(() => { throw new Error('probe failed'); });
  try {
    render(<Preferences media={media} />);
    fireEvent.click(screen.getByRole('tab', { name: 'Speech' }));
    await act(async () => fireEvent.click(screen.getByRole('button', { name: 'Check this browser' })));
    expect(await screen.findByText(/does not say where speech is turned into text/)).toBeTruthy();
    expect(screen.getByRole('checkbox', { name: 'Local Echo', hidden: true })).toBeTruthy();
  } finally {
    delete window.webkitSpeechRecognition;
    warn.mockRestore();
  }
});

class PreviewUtterance {
  onend: (() => void) | null = null;
  onerror: (() => void) | null = null;
  voice: unknown = null;
  constructor(public text: string) {}
}

it('plays no voice preview while a voice command is listening', () => {
  const speak = vi.fn();
  vi.stubGlobal('speechSynthesis', { cancel: vi.fn(), speak, getVoices: () => [{ name: 'A' }] });
  vi.stubGlobal('SpeechSynthesisUtterance', PreviewUtterance);
  render(<Preferences media={media} />);
  fireEvent.click(screen.getByRole('tab', { name: 'Speech' }));
  const release = suspendClientSpeech();
  fireEvent.click(screen.getByRole('button', { name: 'Preview Voice' }));
  expect(speak).not.toHaveBeenCalled();
  expect(screen.getByRole('button', { name: 'Preview Voice' })).toBeTruthy();
  release();
  fireEvent.click(screen.getByRole('button', { name: 'Preview Voice' }));
  expect(speak).toHaveBeenCalledTimes(1);
});

it('plays no delayed voice preview if a voice command starts before the voices load', () => {
  const speak = vi.fn();
  const synth: { cancel: () => void; speak: typeof speak; getVoices: () => unknown[]; onvoiceschanged: (() => void) | null } =
    { cancel: vi.fn(), speak, getVoices: () => [], onvoiceschanged: null };
  vi.stubGlobal('speechSynthesis', synth);
  vi.stubGlobal('SpeechSynthesisUtterance', PreviewUtterance);
  render(<Preferences media={media} />);
  fireEvent.click(screen.getByRole('tab', { name: 'Speech' }));
  fireEvent.click(screen.getByRole('button', { name: /Preview Voice|Playing/ }));
  const release = suspendClientSpeech();
  synth.getVoices = () => [{ name: 'A' }];
  act(() => synth.onvoiceschanged?.());
  expect(speak).not.toHaveBeenCalled();
  expect(screen.getByRole('button', { name: 'Preview Voice' })).toBeTruthy();
  release();
});

it('allows clearing and replacing a storage cap, committing only a valid completed edit', async () => {
  render(<Preferences media={media} />);
  fireEvent.click(screen.getByRole('tab', { name: 'Logging' }));
  const cap = screen.getByRole('spinbutton', { name: 'Storage Cap (MB):' });
  const original = usePreferences.getState().autologging.maxBytes;
  await act(async () => fireEvent.input(cap, { target: { value: '' } }));
  expect(cap).toHaveValue(null);
  expect(usePreferences.getState().autologging.maxBytes).toBe(original);
  await act(async () => fireEvent.input(cap, { target: { value: '2500' } }));
  fireEvent.blur(cap);
  expect(cap).toHaveAttribute('aria-invalid', 'true');
  expect(cap).toHaveAccessibleDescription(/1.*2048/);
  expect(usePreferences.getState().autologging.maxBytes).toBe(original);
  await act(async () => fireEvent.input(cap, { target: { value: '30' } }));
  fireEvent.keyDown(cap, { key: 'Enter' });
  expect(usePreferences.getState().autologging.maxBytes).toBe(30 * 1024 * 1024);
  expect(cap).not.toHaveAttribute('aria-invalid', 'true');
});

it('retains the valid timeout through an invalid edit and accepts a replacement on blur', async () => {
  usePreferences.getState().setHaptics({ ...usePreferences.getState().haptics, enabled: true });
  render(<Preferences media={media} />);
  fireEvent.click(screen.getByRole('tab', { name: 'Haptics' }));
  const timeout = screen.getByRole('spinbutton', { name: 'Auto-Stop Timeout (seconds):' });
  const original = usePreferences.getState().haptics.autoStopTimeout;
  await act(async () => fireEvent.input(timeout, { target: { value: '90' } }));
  fireEvent.blur(timeout);
  expect(timeout).toHaveAttribute('aria-invalid', 'true');
  expect(usePreferences.getState().haptics.autoStopTimeout).toBe(original);
  await act(async () => fireEvent.input(timeout, { target: { value: '30' } }));
  fireEvent.blur(timeout);
  expect(usePreferences.getState().haptics.autoStopTimeout).toBe(30);
});

it('has a Keys section and lists Alt+Shift+H with the keyboard shortcuts', async () => {
  render(<Preferences media={media} />);
  fireEvent.click(screen.getByRole('tab', { name: 'Keys' }));
  expect(screen.getByText(/No keys yet/)).toBeInTheDocument();
  fireEvent.click(screen.getByRole('tab', { name: 'Keyboard' }));
  fireEvent.click(screen.getByText('Keyboard shortcuts'));
  expect(await screen.findByText('Keys mode — Alt+Shift+H')).toBeInTheDocument();
});

it('has a Status section that turns each status cue on and off and sets its volume', () => {
  render(<Preferences media={media} />);
  fireEvent.click(screen.getByRole('tab', { name: 'Status' }));
  expect(within(screen.getByRole('tabpanel')).getByText(/Alt\+H reads your health/)).toBeInTheDocument();

  fireEvent.click(screen.getByRole('checkbox', { name: 'Spoken health warnings' }));
  expect(usePreferences.getState().status.warnings.enabled).toBe(false);
  fireEvent.click(screen.getByRole('checkbox', { name: 'Spoken effect changes' }));
  expect(usePreferences.getState().status.effectSpeech.enabled).toBe(false);

  const heartbeat = screen.getByRole('group', { name: 'Heartbeat' });
  fireEvent.input(within(heartbeat).getByRole('slider', { name: 'Heartbeat volume' }), { target: { value: '0.25' } });
  expect(usePreferences.getState().status.heartbeat).toEqual({ enabled: true, volume: 0.25 });
  fireEvent.click(within(heartbeat).getByRole('checkbox', { name: 'Play' }));
  expect(usePreferences.getState().status.heartbeat.enabled).toBe(false);
  expect(within(heartbeat).getByRole('slider', { name: 'Heartbeat volume' })).toBeDisabled();
  for (const name of ['Reserve tones', 'Target blip', 'Effect sounds']) {
    expect(screen.getByRole('group', { name })).toBeInTheDocument();
  }
});

it('lists current status and navigation shortcuts, and no access key for Mute or Volume', async () => {
  render(<Preferences media={media} />);
  fireEvent.click(screen.getByRole('tab', { name: 'Keyboard' }));
  const keyboard = within(screen.getByRole('tabpanel'));
  fireEvent.click(keyboard.getByText('Keyboard shortcuts'));
  expect(await keyboard.findByText(/Read power — Alt\+M/)).toBeInTheDocument();
  expect(keyboard.getByText(/Read body — Alt\+V/)).toBeInTheDocument();
  fireEvent.change(keyboard.getByRole('combobox'), { target: { value: 'dvorak-rh' } });
  expect(keyboard.queryByText(/Read health — Alt\+H/)).toBeNull();
  expect(keyboard.getByText('Previous buffer — Alt+Left Arrow or Alt+H')).toBeInTheDocument();
  expect(keyboard.getByText(/Browser access keys:/).textContent).not.toMatch(/Mute|Volume/);
});

it('uses stable slider names and keeps disabled-feature help references valid', () => {
  render(<Preferences media={media} />);
  fireEvent.click(screen.getByRole('tab', { name: 'Speech' }));
  expect(screen.getByRole('slider', { name: 'Rate' })).toBeInTheDocument();
  expect(screen.getByRole('slider', { name: 'Pitch' })).toBeInTheDocument();
  expect(screen.getByRole('slider', { name: 'Volume' })).toBeInTheDocument();
  fireEvent.click(screen.getByRole('tab', { name: 'MIDI' }));
  expect(screen.getByRole('checkbox', { name: 'Enable MIDI' })).toHaveAccessibleDescription(/Device selection/);
  fireEvent.click(screen.getByRole('tab', { name: 'Haptics' }));
  expect(screen.getByRole('checkbox', { name: 'Enable Haptics' })).toHaveAccessibleDescription(/Bluetooth/);
});
