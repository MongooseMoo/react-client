import { announce } from "@react-aria/live-announcer";
import { inbound, outbound } from "../../protocol/messages";
import { GMCPMessage, GMCPPackage } from "../package";
import { useInputStore } from "../../stores/inputStore";
import { finishInInput } from "../../inputFocus";
import {
    bindingLabel,
    findBinding,
    keysModeBindings,
    keysModeLayers,
    resolveLayer,
    type KeystrokeAxis,
    type KeystrokeBinding,
    type KeystrokeLayer,
    overrideFor,
    type PadBinding,
    useKeystrokesStore,
} from "../../stores/keystrokesStore";
import { usePreferences } from "../../stores/preferencesStore";
import { chordFromEvent, chordsEqual, formatChord, matchesEvent, parseChord } from "../../keystrokeChords";
import { INTERACT_CHORD, interactKeyHelp, isInteractModeToggle, isKeysHelpToggle, isKeysModeToggle, reservedReason } from "../../reservedShortcuts";
import { Interact } from "../../Interact";
import { layoutOfRoom } from "../../map/roomContents";
import { useRoomStore } from "../../stores/roomStore";
import { stickCommand, WALK_LAYER, Walker } from "../../walk";
import { gmcpJsonMessage } from "../messages";
import { startGamepadInput } from "../../gamepad/GamepadInput";
import { assignmentFor, connectedPads, controlText } from "../../gamepad/axes";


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

/** A binding of a layer as listed: its key, or its pad button, and the key the player chose in its place. */
type ListedBinding = ({ id: string } & Partial<KeystrokeBinding> & Partial<PadBinding>) & {
    server_key?: string;
    server_modifiers?: string[];
};

/** An axis of a layer and the control of the connected controller that moves it (none connected: no `control`). */
interface ListedAxis {
    id: string;
    axis: string;
    control?: string;
}

type ListedEntry = ListedBinding | ListedAxis;

/** The connected controllers, sent as Client.Keystrokes.Devices. */
class GMCPMessageClientKeystrokesDevices extends GMCPMessage {
    public readonly controllers!: { id: string; standard: boolean }[];
}

const keystrokesLayer = gmcpJsonMessage<"Layer", GMCPMessageClientKeystrokesLayer>("Layer");
const keystrokesRemoveLayer = gmcpJsonMessage<"RemoveLayer", GMCPMessageClientKeystrokesRemoveLayer>("RemoveLayer");
const keystrokesBind = gmcpJsonMessage<"Bind", GMCPMessageClientKeystrokesBind>("Bind");
const keystrokesUnbind = gmcpJsonMessage<"Unbind", GMCPMessageClientKeystrokesUnbind>("Unbind");
const keystrokesBindAll = gmcpJsonMessage<"Bind_all", GMCPMessageClientKeystrokesBindAll>("Bind_all");
const keystrokesUnbindAll = gmcpJsonMessage<"UnbindAll", GMCPMessageClientKeystrokesUnbindAll>("UnbindAll");
const keystrokesListBindings = gmcpJsonMessage<"ListBindings", GMCPMessageClientKeystrokesListBindings>("ListBindings");
const keystrokesBindingsList = gmcpJsonMessage<"BindingsList", never, ListedEntry[]>("BindingsList");
const keystrokesDevices = gmcpJsonMessage<"Devices", never, GMCPMessageClientKeystrokesDevices>("Devices");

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
        outbound(keystrokesDevices),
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

/** How long the walking keys wait for a new room's layout before they go. */
const LAYOUT_WAIT_MS = 3000;

const NOTHING_NEEDS_KEYS_MODE = "No keys here need keys mode";


export class GMCPClientKeystrokes extends GMCPClientKeystrokesBase {
    private readonly boundKeyDownHandler = (event: KeyboardEvent) => this.handleKeydown(event);
    private get keysHelp() { return useKeystrokesStore.getState().keysHelp; }
    private set keysHelp(keysHelp: boolean) { useKeystrokesStore.setState({ keysHelp }); }
    private get interacting() { return useKeystrokesStore.getState().interacting; }
    private explorer?: Interact;
    private readonly walker: Walker;
    /** The walking key that is down. Its repeats are the client's, even after its walk has ended. */
    private walkKey?: string;
    private readonly endWalk = () => {
        this.walkKey = undefined;
        this.walker.keyChanged();
    };
    private readonly stopWatchingRoom: () => void;
    private walkLayerTimer: ReturnType<typeof setTimeout> | undefined;
    private readonly gamepad: ReturnType<typeof startGamepadInput>;
    private readonly stopNotingCommands: () => void;
    private readonly stopWatchingChoices: () => void;
    /** Set when the connection starts (publishDevices); unprompted sends wait for it. */
    private connected = false;
    private listTimer: ReturnType<typeof setTimeout> | undefined;
    /** The BindingsList the server last got, so a change that alters nothing sends nothing. */
    private lastList = "[]";

    constructor(client: ConstructorParameters<typeof GMCPClientKeystrokesBase>[0]) {
        super(client);
        this.on("layer", (data) => this.handleLayer(data));
        this.on("removeLayer", (data) => this.handleRemoveLayer(data));
        this.on("bind", (data) => this.handleBind(data));
        this.on("unbind", (data) => this.handleUnbind(data));
        this.on("bindAll", (data) => this.handleBindAll(data));
        this.on("unbindAll", () => this.handleUnbindAll());
        this.on("listBindings", () => this.sendList(this.listBindings()));
        // Capture, so a binding runs before the input's or output's own key handling.
        document.addEventListener("keydown", this.boundKeyDownHandler, true);
        this.walker = new Walker(this.client);
        document.addEventListener("keyup", this.endWalk, true);
        window.addEventListener("blur", this.endWalk);
        this.stopWatchingRoom = useRoomStore.subscribe((state, before) => {
            if (state.roomLayout !== before.roomLayout || state.roomInfo !== before.roomInfo) this.offerWalking();
        });
        this.offerWalking();
        this.gamepad = startGamepadInput({
            layers: () => useKeystrokesStore.getState().layers,
            assignments: () => usePreferences.getState().gamepads,
            active: () => document.hasFocus() && document.querySelector('dialog[open], [role="dialog"], [role="alertdialog"]') === null,
            send: (command) => this.client.sendCommand(command),
            pad: (binding) => this.firePad(binding),
            walk: (gamepads) => this.walker.stick(this.hasWalkLayer && !this.keysHelp ? stickCommand(gamepads) : undefined),
            changed: () => this.devicesChanged(),
        });
        this.stopNotingCommands = useKeystrokesStore.subscribe((state, before) => {
            if (before.interacting && !state.interacting) this.explorer = undefined;
            if (state.lastCommand && state.lastCommand !== before.lastCommand) this.gamepad.input.noteCommand(state.lastCommand.text);
            if (state.layers !== before.layers) this.scheduleBindingsList();
        });
        this.stopWatchingChoices = usePreferences.subscribe((state, before) => {
            if (state.keystrokes !== before.keystrokes || state.gamepads !== before.gamepads) this.scheduleBindingsList();
        });
    }

    shutdown() {
        this.reset();
        document.removeEventListener("keydown", this.boundKeyDownHandler, true);
        document.removeEventListener("keyup", this.endWalk, true);
        window.removeEventListener("blur", this.endWalk);
        this.stopWatchingRoom();
        clearTimeout(this.walkLayerTimer);
        this.gamepad.stop();
        this.stopNotingCommands();
        this.stopWatchingChoices();
        this.cancelBindingsList();
    }

    /** Tells the server which controllers are connected. Called once per connection, and again when one connects or goes. */
    public publishDevices(): void {
        this.connected = true;
        this.lastList = "[]";
        this.sendDevicesList();
    }

    private sendDevicesList(): void {
        this.sendDevices({
            controllers: connectedPads().map((pad) => ({ id: pad.id, standard: pad.mapping === "standard" })),
        });
    }

    private devicesChanged(): void {
        if (!this.connected) return;
        this.sendDevicesList();
        this.scheduleBindingsList();
    }

    /** One BindingsList for any number of changes in a tick, and none when the list is what the server has. */
    private scheduleBindingsList(): void {
        if (!this.connected || this.listTimer !== undefined) return;
        this.listTimer = setTimeout(() => {
            this.listTimer = undefined;
            const list = this.listBindings();
            if (JSON.stringify(list) === this.lastList) return;
            this.sendList(list);
        }, 0);
    }

    private cancelBindingsList(): void {
        if (this.listTimer !== undefined) clearTimeout(this.listTimer);
        this.listTimer = undefined;
    }

    /** A pad button was pressed: in key help it says its label; otherwise it sends or stages its command as a key does. */
    public firePad(binding: PadBinding): void {
        const label = binding.label ?? binding.command;
        if (this.keysHelp) {
            say(`${binding.pad} button: ${label}`);
            return;
        }
        if (WALK_LAYER.pads?.includes(binding)) {
            this.walker.run(binding.command);
            return;
        }
        if (binding.autosend) {
            this.client.sendCommand(binding.command);
            return;
        }
        finishInInput(binding.command);
        if (useKeystrokesStore.getState().keysMode) {
            useKeystrokesStore.getState().pauseKeysMode();
            say("Keys mode off");
        }
    }


    private get hasWalkLayer(): boolean {
        return useKeystrokesStore.getState().layers.includes(WALK_LAYER);
    }

    /** The walking keys are there in a room with a layout. A new room's layout follows its Room.Info. */
    private offerWalking(): void {
        clearTimeout(this.walkLayerTimer);
        const { roomLayout, roomInfo } = useRoomStore.getState();
        if (layoutOfRoom(roomLayout, roomInfo)) {
            if (!this.hasWalkLayer) useKeystrokesStore.setState(({ layers }) => ({ layers: [WALK_LAYER, ...layers] }));
        } else if (this.hasWalkLayer) {
            this.walkLayerTimer = setTimeout(() => {
                const keysMode = useKeystrokesStore.getState().keysMode;
                const removed = this.removeLayer(WALK_LAYER.id);
                if (removed && keysMode && !useKeystrokesStore.getState().keysMode) say(removed);
            }, LAYOUT_WAIT_MS);
        }
    }

    override reset(): void {
        this.endWalk();
        this.walker.stop();
        clearTimeout(this.walkLayerTimer);
        this.keysHelp = false;
        this.explorer = undefined;
        useKeystrokesStore.getState().clearLayers();
        this.connected = false;
        this.cancelBindingsList();
    }

    private handleKeydown(event: KeyboardEvent): void {
        if (!event.repeat && this.explorer?.stopSweep() && event.key === "Escape") {
            consume(event);
            return;
        }
        if (event.repeat && this.walkKey === event.code && this.walkKey !== undefined) {
            consume(event);
            return;
        }
        this.endWalk();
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
        if (WALK_LAYER.bindings.includes(found.binding)) this.walkKey = event.code;
        this.runBinding(found.binding, true);
    }

    public runBinding(binding: KeystrokeBinding, held = false): void {
        if (WALK_LAYER.bindings.includes(binding)) {
            this.walker.run(binding.command, held);
            return;
        }
        const command = this.parseCommand(binding.command, useInputStore.getState().text);
        if (binding.autosend) {
            this.client.sendCommand(command);
            return;
        }
        const draft = useInputStore.getState().text;
        // A command that takes in what was typed has not lost it.
        if (command.includes(draft)) useInputStore.setState({ text: command, needsFreshEnter: false, finishing: true });
        else finishInInput(command);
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
            .filter((layer) => layer !== WALK_LAYER)
            .map((layer) => this.removeLayer(layer.id))
            .filter((message): message is string => message !== undefined);
        if (messages.length > 0) say(messages.join(". "));
    }

    /**
     * Every binding of every layer as the player has it now, then each layer's axes with their control.
     * A key the player changed shows their key; the server's is kept as server_key and server_modifiers.
     */
    public listBindings(): ListedEntry[] {
        const layers = useKeystrokesStore.getState().layers.filter((layer) => layer !== WALK_LAYER);
        const overrides = usePreferences.getState().keystrokes;
        const entries: ListedEntry[] = layers.flatMap((layer) => [
            ...layer.bindings.map((binding): ListedBinding => {
                const chosen = overrideFor(layer, binding, overrides);
                if (!chosen || sameKey(binding, chosen)) return { id: layer.id, ...binding };
                return {
                    id: layer.id,
                    ...binding,
                    key: chosen.key,
                    modifiers: chosen.modifiers,
                    server_key: binding.key,
                    server_modifiers: binding.modifiers,
                };
            }),
            ...(layer.pads ?? []).map((pad): ListedBinding => ({ id: layer.id, ...pad })),
        ]);
        const pads = connectedPads();
        const saved = usePreferences.getState().gamepads;
        for (const layer of layers) {
            for (const axis of layer.axes ?? []) {
                const pad = pads.find((candidate) => assignmentFor(candidate, saved)[axis.name]);
                const control = pad ? controlText(pad, assignmentFor(pad, saved)[axis.name]) : pads.length > 0 ? "not assigned" : undefined;
                entries.push(control === undefined ? { id: layer.id, axis: axis.name } : { id: layer.id, axis: axis.name, control });
            }
        }
        return entries;
    }

    private sendList(list: ListedEntry[]): void {
        this.lastList = JSON.stringify(list);
        this.sendBindingsList(list);
    }
}
