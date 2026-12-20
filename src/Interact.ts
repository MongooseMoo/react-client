import { announce } from "@react-aria/live-announcer";
import type MudClient from "./client";
import { groups, interactTargets, type Root, type Target } from "./interactTargets";
import { setInputTextAndFocus } from "./inputFocus";
import { useInputStore } from "./stores/inputStore";
import { useItemsStore } from "./stores/itemsStore";
import { useKeystrokesStore } from "./stores/keystrokesStore";
import { useRoomStore } from "./stores/roomStore";
import { usePersonalDataStore } from "./stores/personalDataStore";
import { typeaheadIndex } from "./typeahead";

const empty = "Nothing here to interact with";
const help = "Tab or Shift+Tab moves. Type a name to find it. Page Up or Down changes group. Home reads position. " +
  "Space describes. Right explores inside. Left goes back. Up or Down chooses an action. Enter uses it. Ctrl+I interacts. Escape ends.";

function say(message: string) {
  useKeystrokesStore.setState({ interactMessage: message });
  announce(message, "assertive", 2000);
}

function brief(target: Target) {
  return target.name + (target.opened === undefined ? "" : target.opened ? ", open" : ", closed");
}

function position(target: Target, list: Target[]) {
  return `${brief(target)}, ${list.indexOf(target) + 1} of ${list.length}`;
}

function cycle<T>(list: T[], index: number, step: number) {
  return list[(index < 0 && step < 0 ? list.length - 1 : index + step + list.length) % list.length];
}

/** One keyboard visit. The host is always the Room/Inventory selection. Only the path inside it is local. */
export class Interact {
  private roots = interactTargets();
  private path: Target[] = [];
  private action?: string;
  private recovered = false;
  private search = { text: "", time: 0 };
  private readonly keysBefore = useKeystrokesStore.getState().keysMode;
  private readonly input = document.querySelector<HTMLTextAreaElement>("#command-input");
  private readonly focus = document.activeElement;
  private readonly draft = useInputStore.getState();
  private readonly owner = usePersonalDataStore.getState();
  private editing = false;
  private readonly range = this.input && [this.input.selectionStart, this.input.selectionEnd, this.input.selectionDirection] as const;
  private readonly unsubscribe: (() => void)[] = [];

  constructor(private readonly client: MudClient) {
    if (!this.roots.length) {
      say(empty);
      return;
    }
    const id = useItemsStore.getState().selected?.id;
    const start = this.roots.find(root => root.id === id) ?? this.roots[0];
    useKeystrokesStore.getState().setKeysMode(true);
    useKeystrokesStore.setState({ interacting: true });
    this.land([start]);
    say(`Interact mode on. ${position(start, this.roots)}. Tab moves, Ctrl+I interacts, Escape ends. Question mark for help.`);
    this.unsubscribe.push(
      useItemsStore.subscribe((state, before) => {
        if (state.itemsByLocation !== before.itemsByLocation || state.selected !== before.selected) this.refresh();
      }),
      useRoomStore.subscribe(() => this.refresh()),
      usePersonalDataStore.subscribe((state, before) => {
        if (state.owner !== before.owner || state.visitor !== before.visitor) {
          useKeystrokesStore.getState().setKeysMode(false);
        }
      }),
      useKeystrokesStore.subscribe((state, before) => {
        if (!state.interacting) {
          for (const stop of this.unsubscribe) stop();
          useKeystrokesStore.setState({ interactMessage: undefined });
          this.restore();
        } else if (state.keysMode && before.resumeOnSend) {
          this.editing = false;
        } else if (before.keysMode && state.resumeOnSend && useInputStore.getState().text === this.draft.text) {
          // A server menu is asking for free text. Don't submit the player's old command as the answer.
          useInputStore.getState().clear();
        }
      }),
    );
  }

  private restore() {
    const state = useInputStore.getState();
    const { owner, visitor } = usePersonalDataStore.getState();
    if (state.ownerResets !== this.draft.ownerResets || owner !== this.owner.owner || visitor !== this.owner.visitor) return;
    if (state.text !== this.draft.text) {
      useInputStore.setState({ text: this.draft.text, needsFreshEnter: this.draft.needsFreshEnter });
    }
    if (this.focus instanceof HTMLElement && this.focus.isConnected) this.focus.focus();
    const { input, range } = this;
    if (!input || !range) return;
    const restoreRange = () => {
      if (input.value === this.draft.text && useInputStore.getState().ownerResets === this.draft.ownerResets) {
        input.setSelectionRange(...range);
      }
    };
    if (input.value === this.draft.text) restoreRange();
    else requestAnimationFrame(restoreRange);
  }

  private get siblings(): Target[] {
    return this.path.at(-2)?.children ?? this.roots;
  }

  private land(path: Target[]) {
    this.path = path;
    this.action = undefined;
    this.recovered = false;
    const root = path[0] as Root;
    useItemsStore.getState().select(root.id);
    if (path.length === 1 && root.earcon !== undefined) this.client.gmcp.handlers["Client.Media"]?.playEarcon(root.earcon);
  }

  /** Rejoin by identity after each update, never by a saved index or label. */
  private refresh() {
    const previous = this.path;
    const oldRoot = previous[0] as Root | undefined;
    const old = previous.at(-1);
    const selected = useItemsStore.getState().selected;
    this.roots = interactTargets();
    const root = selected ? this.roots.find(item => item.id === selected.id) :
      this.roots.find(item => item.id === null && item.key === oldRoot?.key);
    if (!root) {
      if (!oldRoot) return;
      // Show a surviving target, but require a deliberate choice before either activation shortcut works.
      const fallback = this.roots.find(item => item.key !== oldRoot.key);
      this.path = fallback ? [fallback] : [];
      this.action = undefined;
      this.recovered = true;
      useItemsStore.getState().select(fallback?.id ?? null);
      const hint = fallback ? `Now on ${fallback.name}. Tab to choose or Space to check it.` :
        this.roots.length ? "Tab to choose again." : empty;
      say(`${oldRoot.name} is no longer here. ${hint}`);
      return;
    }
    this.path = [root];
    if (root.key !== oldRoot?.key) {
      this.action = undefined;
      this.recovered = false;
      useKeystrokesStore.setState({ interactMessage: position(root, this.roots) });
      return;
    }
    for (const part of previous.slice(1)) {
      const parent = this.path[this.path.length - 1];
      const child = parent.children?.find(candidate => candidate.key === part.key);
      if (!child) {
        this.action = undefined;
        this.recovered = true;
        say(parent.opened === false ? `${parent.name} closed. Back on ${parent.name}.` :
          `${part.name} is no longer visible. Back on ${brief(parent)}.`);
        return;
      }
      this.path.push(child);
    }
    const current = this.path[this.path.length - 1];
    if (old?.opened !== current.opened) {
      this.action = undefined;
      say([brief(current), current.detail].filter(Boolean).join(", "));
    } else if (this.action && !current.actions.some(a => a.command === this.action)) {
      this.action = undefined;
      this.recovered = true;
      say(`Action unavailable. Back on ${brief(current)}. Use Up or Down to choose again.`);
    }
  }

  private send(command: string) {
    if (this.client.autosay) this.client.sendCommand(command, { answer: true });
    else this.client.sendCommand(command);
  }

  private choose(target: Target, step: number) {
    const index = target.actions.findIndex(action => action.command === this.action);
    const next = cycle(target.actions, index, step);
    this.action = next?.command;
    this.recovered = false;
    if (!next) return say(`No listed actions for ${target.name}.`);
    say(`${next.description}, ${target.actions.indexOf(next) + 1} of ${target.actions.length}. Enter to ${next.caret === undefined ? "use" : "edit"}.`);
  }

  private activate(target: Target, menu: boolean) {
    if (this.recovered) return say(`Now on ${brief(target)}. Press Space to check it before acting.`);
    if (menu && this.path.length === 1) return this.send((target as Root).menu);
    const action = this.action ? target.actions.find(a => a.command === this.action) :
      this.path.length > 1 ? target.actions[0] : undefined;
    if (!action) return this.choose(target, 1);
    this.action = undefined;
    if (action.caret === undefined) this.send(action.command);
    else {
      this.editing = true;
      useKeystrokesStore.getState().pauseKeysMode();
      setInputTextAndFocus(action.command, action.caret);
      useInputStore.getState().setNeedsFreshEnter(true);
      say("Finish the command. Enter sends, Escape cancels.");
    }
  }

  cancelEdit(): boolean {
    if (!this.editing) return false;
    this.restore();
    useKeystrokesStore.getState().setKeysMode(true);
    say("Action cancelled. Interact mode on.");
    return true;
  }

  key(key: string, shift: boolean, menu: boolean) {
    const current = this.path.at(-1);
    const list = this.siblings;
    const index = current && !(this.recovered && this.path.length === 1) ? list.indexOf(current) : -1;
    const typing = !menu && key.length === 1 && key !== " " && key !== "?";
    if (!typing) this.search.text = "";
    if (key === "Escape") {
      useKeystrokesStore.setState({ interacting: false });
      useKeystrokesStore.getState().setKeysMode(this.keysBefore);
      announce("Interact mode off", "assertive", 2000);
      return;
    }
    if (key === "?") return say(help);
    if (!this.roots.length) return say(empty);
    if (key === "Tab" || typing) {
      const next = typing ? list[typeaheadIndex(this.search, key, list, index, item => item.name)] :
        cycle(list, index, shift ? -1 : 1);
      if (!next) return say(`No match for ${this.search.text}.`);
      this.land([...this.path.slice(0, -1), next]);
      return say(position(next, list));
    }
    const root = this.path[0] as Root | undefined;
    if (key === "PageDown" || key === "PageUp") {
      const available = groups.filter(group => this.roots.some(item => item.group === group));
      const group = cycle(available, root ? available.indexOf(root.group) : -1, key === "PageUp" ? -1 : 1);
      const members = this.roots.filter(item => item.group === group);
      this.land([members[0]]);
      return say(`${group}. ${position(members[0], members)}`);
    }
    if (!current || !root) return say("That is no longer here. Tab to choose again.");
    if (menu || key === "Enter") return this.activate(current, menu);
    if (key === "ArrowUp" || key === "ArrowDown") return this.choose(current, key === "ArrowUp" ? -1 : 1);
    if (key === "Home") {
      const parent = this.path.at(-2);
      const members = parent ? list : this.roots.filter(item => item.group === root.group);
      return say(`${parent?.name ?? root.group}. ${position(current, members)}`);
    }
    if (key === " ") {
      this.recovered = false;
      const count = current.children?.length;
      return say([brief(current), current.detail, current === root && count && `${count} parts or fittings`,
        current.actions.length > 1 ? `${current.actions.length} actions. Up or Down to choose` :
          current.actions[0]?.description].filter(Boolean).join(". "));
    }
    if (key === "ArrowRight") {
      const first = current.children?.[0];
      if (!first) return say(current.opened === false ? `${current.name} is closed.` : "No visible contents or parts.");
      this.land([...this.path, first]);
      return say(position(first, this.siblings));
    }
    if (key === "ArrowLeft") {
      const parent = this.path.at(-2);
      if (!parent) return say("Already at the top level.");
      this.land(this.path.slice(0, -1));
      say(position(parent, this.siblings));
    }
  }
}
