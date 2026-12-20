import { ANYTHING, fullVerb, verbNames } from "./itemActions";
import { directionLabel } from "./map/directions";
import { layoutOfRoom, roomContents } from "./map/roomContents";
import { useInputStore } from "./stores/inputStore";
import { useItemsStore } from "./stores/itemsStore";
import { useRoomStore } from "./stores/roomStore";
import { stripMudAnsiTags } from "./stripMudAnsiTags";

export interface Draft {
  text: string;
  start: number;
  end: number;
  direction: HTMLTextAreaElement["selectionDirection"];
}

export interface Completion {
  key: string;
  label: string;
  text: string;
  caret: number;
}

interface Target {
  id: string;
  name: string;
  context: string;
  fullname?: string;
  verbs?: string[][];
}

function targetsHere() {
  const { inv = [], room = [] } = useItemsStore.getState().itemsByLocation;
  const { roomInfo, roomPlayers, roomLayout } = useRoomStore.getState();
  const { things, people } = roomContents(room, roomPlayers, layoutOfRoom(roomLayout, roomInfo), "");
  const targets: Target[] = inv.map(({ id, name, verbs }) =>
    ({ id, name: stripMudAnsiTags(name) || name, verbs, context: "carried" }));
  for (const entry of [...things, ...people]) {
    targets.push({
      id: entry.id,
      name: entry.player?.name ?? entry.name,
      fullname: entry.player ? entry.name : undefined,
      verbs: entry.item?.verbs,
      context: [entry.person ? "player" : "room", entry.where].filter(Boolean).join(", "),
    });
  }
  return { targets, exits: Object.keys(roomInfo?.exits ?? {}) };
}

export function commandVerb(line: string): string {
  return line.trimStart().split(/\s/, 1)[0].replace(/^-/, "");
}

function matchesVerb(pattern: string, typed: string): boolean {
  const name = fullVerb(pattern).toLowerCase();
  const minimum = pattern.indexOf("*");
  return name === typed || (minimum >= 0 && typed.length >= minimum && name.startsWith(typed));
}

// A free argument may occupy several words. Only a following fixed word
// delimits it. An item's own slot accepts its id or its displayed name.
function nextArgument(args: string[], words: string[], target: Target): string | undefined {
  let pos = 0;
  for (const [index, arg] of args.entries()) {
    if (pos === words.length) return arg;
    if (arg === ANYTHING) {
      const next = args[index + 1];
      if (!next) return ANYTHING;
      const boundary = words.indexOf(next.toLowerCase(), pos + 1);
      if (boundary < 0) return next;
      pos = boundary;
    } else if (arg === target.id) {
      if (words[pos] === arg.toLowerCase()) pos++;
      else {
        const name = target.name.toLowerCase();
        let phrase = words[pos++];
        while (pos < words.length && name.startsWith(phrase + " ")) phrase += " " + words[pos++];
        if (phrase !== name) return;
      }
    } else if (words[pos++] !== arg.toLowerCase()) return;
  }
}

/** Re-read the room even on repeated Tab. Always splice into the original line. */
export function completions({ text, start, end }: Draft): Completion[] {
  const line = text.slice(text.lastIndexOf("\n", start - 1) + 1, start);
  const tokens = [...line.matchAll(/(?:[^\s"]|"(?:\\.|[^"\\])*"?)+/g)];
  const token = tokens.at(-1)?.[0] ?? "";
  let raw = line.endsWith(token) ? tokens.pop()?.[0] ?? "" : "";
  if (!raw && !tokens.length) return [];
  const { targets, exits } = targetsHere();
  // Include preceding words only while the entire phrase is a name prefix.
  // For example, "put brass k" replaces "brass k", not just the "k".
  if (raw && !raw.includes('"') && tokens.length > 1) {
    const names = targets.map(target => target.name.toLowerCase());
    const longest = names.reduce((length, name) => Math.max(length, name.length), 0);
    for (let i = tokens.length - 1; i > 0; i--) {
      const phrase = line.slice(tokens[i].index);
      if (phrase.length > longest || phrase.includes('"')) break;
      if (names.some(name => name.startsWith(phrase.toLowerCase()))) {
        raw = phrase;
        tokens.length = i;
      }
    }
  }
  const punctuation = raw.match(/^[^\p{L}\p{N}_\s"]+/u)?.[0] ?? "";
  const part = raw.slice(punctuation.length);
  const quoted = part.startsWith('"');
  const prefix = part.replace(/^"|"$/g, "").toLowerCase();
  const first = tokens.length === 0;
  if (!prefix && (first || raw)) return [];

  const results = new Map<string, Completion>();
  const suffix = text.slice(end);
  function add(key: string, name: string, label: string, match = name, verb = false) {
    if (!name || results.has(key)) return;
    const literal = verb && punctuation && name.startsWith(punctuation);
    const needle = literal ? punctuation + prefix : prefix;
    if (!match.toLowerCase().startsWith(needle)) return;
    const quote = quoted || (!verb && /[\s"\\]/.test(name));
    const replacement = quote ? '"' + name.replace(/["\\]/g, "\\$&") + '"' : name;
    const before = text.slice(0, start - raw.length) + (literal ? "" : punctuation) + replacement;
    const after = quoted && !part.endsWith('"') && suffix.startsWith('"') ? suffix.slice(1) : suffix;
    results.set(key, { key, label, text: before + after, caret: before.length });
  }

  const counts = new Map<string, number>();
  for (const { name } of targets) {
    const lower = name.toLowerCase();
    counts.set(lower, (counts.get(lower) ?? 0) + 1);
  }
  function addTarget(target: Target) {
    const { name, id, context, fullname } = target;
    const duplicate = (counts.get(name.toLowerCase()) ?? 0) > 1;
    const label = [name, fullname !== name && fullname, context, duplicate && id].filter(Boolean).join(", ");
    const match = [name, ...(fullname?.split(/\s+/) ?? [])].find(word => word.toLowerCase().startsWith(prefix));
    if (match) add("target " + id, duplicate ? id : name, label, match);
  }

  const verb = commandVerb(line).toLowerCase();
  const words = tokens.slice(1).map(token => token[0].replace(/^"|"$/g, "").toLowerCase());
  const addVerb = (name: string) => add("verb " + name, name, name + ", verb", name, true);
  if (first && !quoted) {
    for (const name of useInputStore.getState().visibleCommands) addVerb(name);
  }
  let free = false;
  let constrained = false;
  for (const target of targets) {
    for (const [names, ...args] of target.verbs ?? []) {
      const aliases = verbNames(names);
      if (first) {
        if (!quoted) for (const alias of aliases) addVerb(fullVerb(alias));
      } else if (aliases.some(alias => matchesVerb(alias, verb))) {
        const next = nextArgument(args, words, target);
        if (!next) continue;
        if (next === ANYTHING) free = true;
        else {
          constrained = true;
          if (next === target.id) addTarget(target);
          else add("word " + next, next, next + ", fixed word");
        }
      }
    }
  }

  if (free || (!constrained && prefix)) {
    const addExits = () => {
      for (const exit of exits) {
        const direction = directionLabel(exit);
        const match = exit.toLowerCase().startsWith(prefix) ? exit : direction;
        add("exit " + exit, exit, direction + ", exit", match);
      }
    };
    if (first || verb === "go") addExits();
    for (const target of targets) {
      if (!first || target.fullname) addTarget(target);
    }
    if (!first && verb !== "go") addExits();
  }
  return [...results.values()];
}
