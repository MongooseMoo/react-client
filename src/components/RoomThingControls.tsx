import type React from "react";
import type { LayoutThing } from "../gmcp/Room";

import { roomControls } from "../map/roomControls";

interface RoomThingControlsProps {
  thing: LayoutThing;
  /** The thing's name as shown, for the lists' accessible names. */
  name: string;
  onCommand: (command: string) => void;
  /** The buttons by key (`inspectKey`, `fittingKey`), so a click on a part in the 3D picture can focus its button. */
  buttons: React.MutableRefObject<Map<string, HTMLButtonElement>>;
}

/**
 * The selected thing's authored parts (Inspect) and fitted drawers (Open or Close, and Get for each
 * visible item), from its Room.Layout `form_parts`. Every command is the server's own or the native
 * `look <role> on <id>`. Renders nothing for a thing with neither.
 */
const RoomThingControls: React.FC<RoomThingControlsProps> = ({ thing, name, onCommand, buttons }) => {
  const { parts, fittings } = roomControls(thing);
  if (!parts.length && !fittings.length) return null;
  const keep = (key: string) => (node: HTMLButtonElement | null) => {
    if (node) buttons.current.set(key, node);
    else buttons.current.delete(key);
  };

  return (
    <div className="room-thing-controls">
      {parts.length > 0 && (
        <ul aria-label={`Parts of ${name}`}>
          {parts.map(part => (
            <li key={part.key}><button type="button" ref={keep(part.key)} onClick={() => onCommand(part.command)}>
              Inspect {part.name}
            </button></li>
          ))}
        </ul>
      )}
      {fittings.length > 0 && (
        <ul aria-label={`Fittings of ${name}`}>
          {fittings.map(fitting => (
            <li key={fitting.key}>
              <button type="button" aria-expanded={fitting.opened} disabled={!fitting.command}
                ref={keep(fitting.key)}
                onClick={() => onCommand(fitting.command)}>
                {fitting.label}
              </button>
              {fitting.opened && (fitting.contents.length ? (
                <ul aria-label={`Contents of ${fitting.name}`}>
                  {fitting.contents.map((item) => (
                    <li key={item.lifetime}>
                      <button type="button" disabled={!item.command} onClick={() => {
                        buttons.current.get(fitting.key)?.focus({ preventScroll: true });
                        onCommand(item.command);
                      }}>Get {item.name}</button>
                    </li>
                  ))}
                </ul>
              ) : " No visible contents.")}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default RoomThingControls;
