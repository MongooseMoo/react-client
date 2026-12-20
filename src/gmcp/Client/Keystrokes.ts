import { announce } from "@react-aria/live-announcer";
import { inbound, outbound } from "../../protocol/messages";
import { GMCPMessage, GMCPPackage } from "../package";
import { useInputStore } from "../../stores/inputStore";
import {
    bindingLabel,
    findBinding,
    keysModeBindings,
    keysModeLayers,
    resolveLayer,
    type KeystrokeAxis,
    type KeystrokeBinding,
    type KeystrokeLayer,
    type PadBinding,
    useKeystrokesStore,
} from "../../stores/keystrokesStore";
import { usePreferences } from "../../stores/preferencesStore";
import { chordFromEvent, chordsEqual, formatChord, matchesEvent, parseChord } from "../../keystrokeChords";
import { INTERACT_CHORD, interactKeyHelp, isInteractModeToggle, isKeysHelpToggle, isKeysModeToggle, reservedReason } from "../../reservedShortcuts";
import { Interact } from "../../Interact";
import { gmcpJsonMessage } from "../messages";
import { startGamepadInput } from "../../gamepad/GamepadInput";


/** A binding as it arrives on the wire: a key, or in a Layer a pad button instead. */
interface WireBinding {
    key: string;
    pad?: string;
    modifiers: string[];
    command: string;
    label?: string;
    autosend?: boolean;
}

class GMCPMessageClientKeystrokesLayer extends GMCPMessage {
    public readonly id!: string;
    public readonly label!: string;
    public readonly modal?: boolean;
    public readonly bindings!: WireBinding[];
    public readonly axes?: KeystrokeAxis[];
}

class GMCPMessageClientKeystrokesRemoveLayer extends GMCPMessage {
    public readonly id!: string;
}

class GMCPMessageClientKeystrokesBind extends GMCPMessage {
    public readonly key!: string;
    public readonly modifiers!: string[];
    public readonly command!: string;
    public readonly label?: string;
    public readonly autosend?: boolean;
}

class GMCPMessageClientKeystrokesUnbind extends GMCPMessage {
    public readonly key!: string;
    public readonly modifiers!: string[];
}

class GMCPMessageClientKeystrokesBindAll extends GMCPMessage {
    public readonly bindings!: WireBinding[];
}

class GMCPMessageClientKeystrokesUnbindAll extends GMCPMessage {}

class GMCPMessageClientKeystrokesListBindings extends GMCPMessage {}

type ListedBinding = KeystrokeBinding & { id: string };

const keystrokesLayer = gmcpJsonMessage<"Layer", GMCPMessageClientKeystrokesLayer>("Layer");
const keystrokesRemoveLayer = gmcpJsonMessage<"RemoveLayer", GMCPMessageClientKeystrokesRemoveLayer>("RemoveLayer");
const keystrokesBind = gmcpJsonMessage<"Bind", GMCPMessageClientKeystrokesBind>("Bind");
const keystrokesUnbind = gmcpJsonMessage<"Unbind", GMCPMessageClientKeystrokesUnbind>("Unbind");
const keystrokesBindAll = gmcpJsonMessage<"Bind_all", GMCPMessageClientKeystrokesBindAll>("Bind_all");
const keystrokesUnbindAll = gmcpJsonMessage<"UnbindAll", GMCPMessageClientKeystrokesUnbindAll>("UnbindAll");
const keystrokesListBindings = gmcpJsonMessage<"ListBindings", GMCPMessageClientKeystrokesListBindings>("ListBindings");
const keystrokesBindingsList = gmcpJsonMessage<"BindingsList", never, ListedBinding[]>("BindingsList");

const GMCPClientKeystrokesBase = GMCPPackage.with({
    packageName: "Client.Keystrokes",
    messages: [
        inbound(keystrokesLayer),
        inbound(keystrokesRemoveLayer),
        inbound(keystrokesBind),
        inbound(keystrokesUnbind),
        inbound(keystrokesBindAll),
        inbound(keystrokesUnbindAll),
        inbound(keystrokesListBindings),
        outbound(keystrokesBindingsList),
    ] as const,
});

/** The layer older Bind/Unbind/Bind_all messages act on. */
const SERVER_KEYS_ID = "";
const SERVER_KEYS_LABEL = "Server keys";

function toBinding(wire: WireBinding): KeystrokeBinding {
    return {
        key: wire.key,
        modifiers: wire.modifiers,
        command: wire.command,
        label: wire.label,
        autosend: wire.autosend ?? true,
    };
}

function sameKey(binding: { key: string; modifiers: string[] }, other: { key: string; modifiers: string[] }): boolean {
    const left = parseChord(binding.key, binding.modifiers).chord;
    const right = parseChord(other.key, other.modifiers).chord;
    return left !== undefined && right !== undefined && chordsEqual(left, right);
}

function isTextField(element: Element): boolean {
    return element.matches("input, textarea, select") ||
        (element instanceof HTMLElement && element.isContentEditable);
}

/** Bindings fire only in the command input, in the output, or with focus on nothing. */
function keysWorkAt(target: EventTarget | null): boolean {
    if (!(target instanceof Element)) return true;
    if (target === document.body || target === document.documentElement) return true;
    if (target.id === "command-input") return true;
    return target.closest('.output[role="region"]') !== null && !isTextField(target);
}

/** A key press that would put a character in the command input. */
function typesCharacter(event: KeyboardEvent): boolean {
    return event.key.length === 1 && !event.ctrlKey && !event.altKey && !event.metaKey;
}

function say(message: string): void {
    announce(message, "assertive", 2000);
}

/**
 * The key is this package's: no other keydown listener gets it, the client's own on the document
 * included (App.tsx's Escape pauses every sound).
 */
function consume(event: KeyboardEvent): void {
    event.preventDefault();
    event.stopImmediatePropagation();
}

const NOTHING_NEEDS_KEYS_MODE = "No keys here need keys mode";


export class GMCPClientKeystrokes extends GMCPClientKeystrokesBase {
    private readonly boundKeyDownHandler = (event: KeyboardEvent) => this.handleKeydown(event);
    private get keysHelp() { return useKeystrokesStore.getState().keysHelp; }
    private set keysHelp(keysHelp: boolean) { useKeystrokesStore.setState({ keysHelp }); }
    private get interacting() { return useKeystrokesStore.getState().interacting; }
    private explorer?: Interact;
    private readonly gamepad: ReturnType<typeof startGamepadInput>;
    private readonly stopNotingCommands: () => void;

    constructor(client: ConstructorParameters<typeof GMCPClientKeystrokesBase>[0]) {
        super(client);
        this.on("layer", (data) => this.handleLayer(data));
        this.on("removeLayer", (data) => this.handleRemoveLayer(data));
        this.on("bind", (data) => this.handleBind(data));
        this.on("unbind", (data) => this.handleUnbind(data));
        this.on("bindAll", (data) => this.handleBindAll(data));
        this.on("unbindAll", () => this.handleUnbindAll());
        this.on("listBindings", () => this.sendBindingsList(this.listBindings()));
        // Capture, so a binding runs before the input's or output's own key handling.
        document.addEventListener("keydown", this.boundKeyDownHandler, true);
        this.gamepad = startGamepadInput({
            layers: () => useKeystrokesStore.getState().layers,
            assignments: () => usePreferences.getState().gamepads,
            active: () => document.hasFocus() && document.querySelector('dialog[open], [role="dialog"], [role="alertdialog"]') === null,
            send: (command) => this.client.sendCommand(command),
            pad: (binding) => this.firePad(binding),
        });
        this.stopNotingCommands = useKeystrokesStore.subscribe((state, before) => {
            if (before.interacting && !state.interacting) this.explorer = undefined;
            if (state.lastCommand && state.lastCommand !== before.lastCommand) this.gamepad.input.noteCommand(state.lastCommand.text);
        });
    }

    shutdown() {
        this.reset();
        document.removeEventListener("keydown", this.boundKeyDownHandler, true);
        this.gamepad.stop();
        this.stopNotingCommands();
    }

    /** A pad button was pressed: in key help it says its label; otherwise it sends or stages its command as a key does. */
    public firePad(binding: PadBinding): void {
        const label = binding.label ?? binding.command;
        if (this.keysHelp) {
            say(`${binding.pad} button: ${label}`);
            return;
        }
        if (binding.autosend) {
            this.client.sendCommand(binding.command);
            return;
        }
        useInputStore.getState().setText(binding.command);
        if (useKeystrokesStore.getState().keysMode) {
            useKeystrokesStore.getState().pauseKeysMode();
            say("Keys mode off");
        }
    }


    override reset(): void {
        this.keysHelp = false;
        this.explorer = undefined;
        useKeystrokesStore.getState().clearLayers();
    }

    private handleKeydown(event: KeyboardEvent): void {
        if (event.isComposing || !keysWorkAt(event.target)) return;
        const store = useKeystrokesStore.getState();
        const chord = chordFromEvent(event);
        const menu = matchesEvent(INTERACT_CHORD, event);
        const explore = store.keysMode && store.interacting && (menu || (chord && interactKeyHelp(chord)));
        if (event.repeat) {
            if (explore) consume(event);
            return;
        }

        if (isKeysHelpToggle(event)) {
            consume(event);
            this.keysHelp = !this.keysHelp;
            say(this.keysHelp ? "Key help on. Press a key to hear what it does. Escape ends key help." : "Key help off");
            return;
        }

        if (this.keysHelp) {
            this.describeKey(event);
            return;
        }

        if (isInteractModeToggle(event)) {
            consume(event);
            if (this.interacting) this.explorer?.key("Escape", false, false);
            else this.explorer = new Interact(this.client);
            return;
        }

        if (store.resumeOnSend && event.key === "Escape" && !event.altKey && !event.metaKey &&
            !event.ctrlKey && !event.shiftKey && this.explorer?.cancelEdit()) {
            consume(event);
            return;
        }
        if (isKeysModeToggle(event)) {
            consume(event);
            this.toggleKeysMode();
            return;
        }

        const { layers, keysMode } = useKeystrokesStore.getState();
        if (explore) {
            consume(event);
            this.explorer?.key(event.key, event.shiftKey, menu);
            return;
        }
        const found = findBinding(layers, usePreferences.getState().keystrokes, keysMode, event);
        // In keys mode a key never types, bound or not, and an unbound one says so.
        if (!found && !(keysMode && typesCharacter(event))) return;

        consume(event);
        if (!found) {
            const chord = chordFromEvent(event);
            if (chord) say(`${formatChord(chord)}: not bound`);
            return;
        }
        this.runBinding(found.binding);
    }

    public runBinding(binding: KeystrokeBinding): void {
        const command = this.parseCommand(binding.command, useInputStore.getState().text);
        if (binding.autosend) {
            this.client.sendCommand(command);
            return;
        }
        useInputStore.getState().setText(command);
        if (useKeystrokesStore.getState().keysMode) {
            // The player types the rest; sending it turns keys mode back on.
            useKeystrokesStore.getState().pauseKeysMode();
            say("Keys mode off");
        }
    }

    /** Key help: says what a key does, and does nothing else. */
    private describeKey(event: KeyboardEvent): void {
        const chord = chordFromEvent(event);
        if (!chord) return;
        consume(event);
        if (chord.key === "escape" && chord.modifiers.length === 0) {
            this.keysHelp = false;
            say("Key help off");
            return;
        }
        const { layers, keysMode, interacting } = useKeystrokesStore.getState();
        if (keysMode && interacting && matchesEvent(INTERACT_CHORD, event)) {
            say("Ctrl+I interacts with the selected thing");
            return;
        }
        const description = keysMode && interacting && interactKeyHelp(chord);
        if (description) {
            say(`${formatChord(chord)}: ${description}`);
            return;
        }
        const found = findBinding(layers, usePreferences.getState().keystrokes, keysMode, event);
        const keyName = formatChord(found?.chord ?? chord);
        if (found) {
            say(`${keyName}: ${bindingLabel(found.binding)}`);
            return;
        }
        const inactive = !keysMode && findBinding(layers, usePreferences.getState().keystrokes, true, event);
        if (inactive) {
            say(`${keyName}: ${bindingLabel(inactive.binding)} (keys mode only)`);
            return;
        }
        const tab = Array.from(document.querySelectorAll<HTMLElement>('.sidebar [role="tab"]'))
            .find(button => button.getAttribute("aria-keyshortcuts")?.replace("Control", "Ctrl") === keyName);
        if (tab) say(`${keyName}: Open ${tab.textContent}`);
        else if (/^Ctrl\+Shift\+\d$/.test(keyName)) say(`${keyName}: not bound`);
        else say(reservedReason(chord) ?? `${keyName}: not bound`);
    }


    /** Keys mode is only for keys that need it: with none bound it stays off and says so. */
    private toggleKeysMode(): void {
        const store = useKeystrokesStore.getState();
        if (store.keysMode) {
            store.setKeysMode(false);
            say("Keys mode off");
            return;
        }
        const layers = keysModeLayers(store.layers, usePreferences.getState().keystrokes);
        if (layers.length === 0) {
            say(NOTHING_NEEDS_KEYS_MODE);
            return;
        }
        store.setKeysMode(true);
        say(`Keys mode on: ${layers.map((layer) => layer.label).join(", ")}`);
    }

    private parseCommand(commandTemplate: string, commandInput: string): string {
        const inputWords = commandInput.trim().split(/\s+/);
        return commandTemplate.replace(/%(\d+|\*)/g, (match, number) => {
            if (number === "*") {
                return commandInput;
            }
            const index = parseInt(number, 10) - 1;
            return index >= 0 && index < inputWords.length ? inputWords[index] : match;
        });
    }

    public handleLayer(data: GMCPMessageClientKeystrokesLayer): void {
        const layer: KeystrokeLayer = {
            id: data.id,
            label: data.label,
            modal: data.modal ?? false,
            bindings: data.bindings.filter((wire) => wire.pad === undefined).map(toBinding),
        };
        const pads = data.bindings.filter((wire) => wire.pad !== undefined);
        if (pads.length > 0) {
            layer.pads = pads.map((wire) => ({
                pad: wire.pad as string,
                command: wire.command,
                label: wire.label,
                autosend: wire.autosend ?? true,
            }));
        }
        if (data.axes && data.axes.length > 0) layer.axes = data.axes;
        if (!useKeystrokesStore.getState().putLayer(layer)) return;
        if (layer.modal) {
            say(`${layer.label} keys available. Alt+Shift+H for keys mode.`);
            return;
        }
        const installed = resolveLayer(layer, usePreferences.getState().keystrokes)
            .filter((binding) => binding.unavailable === undefined).length;
        say(`${layer.label} keys: ${installed}`);
    }

    public handleRemoveLayer(data: GMCPMessageClientKeystrokesRemoveLayer): void {
        const removed = this.removeLayer(data.id);
        if (removed) say(removed);
    }

    /** Removes a layer; returns what to say about it, if anything. */
    private removeLayer(id: string): string | undefined {
        const store = useKeystrokesStore.getState();
        const overrides = usePreferences.getState().keystrokes;
        const removed = store.removeLayer(id);
        if (!removed) return undefined;
        // When the last keys that need keys mode go, so does keys mode (and a pause for a staged command).
        const lastGone = keysModeBindings(removed, overrides).length > 0 &&
            keysModeLayers(useKeystrokesStore.getState().layers, overrides).length === 0;
        const keysModeEnds = lastGone && store.keysMode;
        if (lastGone) store.setKeysMode(false);
        if (removed.id === SERVER_KEYS_ID) return keysModeEnds ? "Keys mode off" : undefined;
        return keysModeEnds ? `${removed.label} keys removed. Keys mode off` : `${removed.label} keys removed`;
    }

    private serverKeys(): KeystrokeBinding[] {
        return useKeystrokesStore.getState().layers.find((layer) => layer.id === SERVER_KEYS_ID)?.bindings ?? [];
    }

    private setServerKeys(bindings: KeystrokeBinding[]): void {
        const store = useKeystrokesStore.getState();
        if (bindings.length === 0) {
            store.removeLayer(SERVER_KEYS_ID);
        } else {
            store.updateLayer({ id: SERVER_KEYS_ID, label: SERVER_KEYS_LABEL, modal: false, bindings });
        }
    }

    public handleBind(data: GMCPMessageClientKeystrokesBind): void {
        const others = this.serverKeys().filter((binding) => !sameKey(binding, data));
        this.setServerKeys([...others, toBinding(data)]);
    }

    public handleUnbind(data: GMCPMessageClientKeystrokesUnbind): void {
        this.setServerKeys(this.serverKeys().filter((binding) => !sameKey(binding, data)));
    }

    public handleBindAll(data: GMCPMessageClientKeystrokesBindAll): void {
        this.setServerKeys(data.bindings.map(toBinding));
    }

    public handleUnbindAll(): void {
        const messages = useKeystrokesStore.getState().layers
            .map((layer) => this.removeLayer(layer.id))
            .filter((message): message is string => message !== undefined);
        if (messages.length > 0) say(messages.join(". "));
    }

    public listBindings(): ListedBinding[] {
        return useKeystrokesStore.getState().layers.flatMap((layer) =>
            layer.bindings.map((binding) => ({ id: layer.id, ...binding })),
        );
    }
}
