import type React from "react";
import { lazy, Suspense, useContext, useMemo, useState } from "react";
import { downloadFile } from "../downloadFile";
import { type RoomLayout, roomFinish, roomLight } from "../gmcp/Room";
import { lightWords, placedLights } from "../map/lightUnits";
import { describeWhere, layoutSummary, metres, placeThings } from "../map/roomLayout";
import { useItemsStore } from "../stores/itemsStore";
import { useRoomStore } from "../stores/roomStore";
import { useSpatialStore } from "../stores/spatialStore";
import { stripMudAnsiTags } from "../stripMudAnsiTags";
import { type LocalStorageSchema, loadStoredValue, saveStoredValue } from "../persistence";
import RoomLayoutPicture, { standaloneSvg } from "./RoomLayoutPicture";
import { TabShownContext } from "./tabs";
import "./RoomLayoutView.css";

/** three.js and the 3D views load only when one of them is chosen. */
const RoomLayout3D = lazy(() => import("./RoomLayout3D"));

export type RoomLayoutViewName = "plan" | "dollhouse" | "eyes";

const VIEWS: Array<{ value: RoomLayoutViewName; label: string; help: string }> = [
  {
    value: "plan",
    label: "Plan",
    help: "Zoom with the wheel, a pinch, or + and - on the picture; arrows pan; 0 shows the whole room. Click a thing or person to select it.",
  },
  {
    value: "dollhouse",
    label: "Dollhouse",
    help: "Drag to turn the room, the wheel or a pinch to zoom; on the picture arrows turn it, F frames your selection, + and - zoom, 0 shows the whole room. Click a thing or person to select it.",
  },
  {
    value: "eyes",
    label: "Your eyes",
    help: "The room from where you stand, facing where you face; it turns as you turn. Click a thing or person to select it.",
  },
];

/** The chosen view, kept across rooms and visits. */
const isViewName = (value: unknown): value is RoomLayoutViewName => VIEWS.some((view) => view.value === value);

export const roomLayoutViewSchema: LocalStorageSchema<RoomLayoutViewName> = {
  key: "roomLayoutView",
  version: 1,
  migrate: (data) => (isViewName(data) ? data : undefined),
};

/**
 * The current spatial room from Room.Layout: the drawing and its controls, and the room's size
 * and finishes. The Room tab lists the exits, things and people beside it; the
 * drawing shows the one selection (the items store's) and sets it when a thing or person is
 * clicked. Things follow Room.LayoutUpdate body changes; nothing here is announced or takes focus
 * when they do.
 */
interface RoomLayoutViewProps {
  layout: RoomLayout;
  roomName: string;
  onChooseExit: (command: string) => void;
  /** A part of a thing was clicked in a 3D view. */
  onInspect: (id: string, lifetime: string, role: string) => void;
  /** A fitted drawer's face was clicked in a 3D view. */
  onFitting: (lifetime: string) => void;
}

const RoomLayoutView: React.FC<RoomLayoutViewProps> = ({ layout, roomName, onChooseExit, onInspect, onFitting }) => {
  const youId = useSpatialStore((state) => state.listenerEntityId);
  const selectedId = useItemsStore((state) => state.selected?.id ?? null);
  const select = useItemsStore((state) => state.select);
  // Behind another tab a 3D view is not mounted: three.js is not loaded, no scene is built and
  // nothing is drawn. The view choice (here) and the selection (the store's) wait for the tab.
  const tabShown = useContext(TabShownContext);
  const [expanded, setExpanded] = useState(false);
  const name = stripMudAnsiTags(roomName);
  const [view, setView] = useState<RoomLayoutViewName>(() => loadStoredValue(roomLayoutViewSchema, "plan"));
  const chooseView = (next: RoomLayoutViewName) => {
    setView(next);
    saveStoredValue(roomLayoutViewSchema, next);
  };

  const placed = useMemo(() => placeThings(layout), [layout]);
  const beyond = useRoomStore((state) => state.roomBeyond);
  // The room's light in words, from what the MOO sends; nothing when it sends none.
  const light = useMemo(() => lightWords(roomLight(layout), placedLights(placed)), [layout, placed]);
  const summary = layoutSummary(name, layout);
  const chosen = placed.find(({ thing }) => thing.id === selectedId);
  const support = chosen?.thing.relation?.target ?? selectedId;
  const related = support && layout.things.filter((thing) => thing.id === support || thing.relation?.target === support);
  const [w, d, h] = layout.size;

  const save = (svg: SVGSVGElement) => {
    const file = name.replace(/[^a-z0-9]+/gi, "-").replace(/^-|-$/g, "") || "room";
    downloadFile(standaloneSvg(svg, summary), `${file}-layout.svg`, "image/svg+xml");
  };

  return (
    <section className="room-layout" aria-labelledby="room-layout-heading" data-expanded={expanded && tabShown ? "true" : undefined}>
      <h5 id="room-layout-heading">Room layout</h5>
      <fieldset className="room-layout-views">
        <legend>View</legend>
        {VIEWS.map((option) => (
          <label key={option.value}>
            <input
              type="radio"
              name="room-layout-view"
              value={option.value}
              checked={view === option.value}
              onChange={() => chooseView(option.value)}
            />
            {option.label}
          </label>
        ))}
      </fieldset>
      <button type="button" className="room-expand" aria-pressed={expanded} onClick={() => setExpanded(!expanded)}>
        {expanded ? "Restore layout" : "Expand room"}
      </button>
      <p className="room-layout-help">{VIEWS.find((option) => option.value === view)?.help}</p>
      {view === "plan" ? (
        <RoomLayoutPicture
          layout={layout}
          placed={placed}
          youId={youId}
          label={summary}
          selectedId={selectedId}
          onSelect={select}
          onExit={onChooseExit}
          onSave={save}
        />
      ) : !tabShown ? null : (
        <Suspense fallback={<p>Loading the 3D view…</p>}>
          <RoomLayout3D
            layout={layout}
            placed={placed}
            beyond={beyond}
            youId={youId}
            label={summary}
            mode={view}
            selectedId={selectedId}
            onSelect={select}
            onExit={onChooseExit}
            onInspect={onInspect}
            onFitting={onFitting}
          />
        </Suspense>
      )}

      {chosen && (
        <div className="room-target">
          <strong>{stripMudAnsiTags(chosen.thing.name)}</strong>{" "}
          {describeWhere(chosen.thing, chosen.bounds, layout.size)}
          {related && related.length > 1 && (
            <label>
              Related objects
              <select value={selectedId ?? ""} onChange={(event) => select(event.target.value)}>
                {related.map((thing) => (
                  <option key={thing.id} value={thing.id}>
                    {stripMudAnsiTags(thing.name)}{thing.id === support ? " (support)" : ""}
                  </option>
                ))}
              </select>
            </label>
          )}
        </div>
      )}
      <p>
        {metres(w)} east to west, {metres(d)} north to south, {metres(h)} high.
      </p>
      {light && <p className="room-layout-light">{light}</p>}
      {layout.finishes && <dl aria-label="Room finishes">
        {(["floor", "wall", "ceiling"] as const).map((slot) => {
          const finish = roomFinish(layout, slot);
          return finish ? <div key={slot}>
            <dt>{slot === "wall" ? "Walls" : slot === "floor" ? "Floor" : "Ceiling"}</dt><dd>{finish.paint ? `${finish.paint} ` : ""}{finish.name.replaceAll("_", " ")}</dd>
          </div> : null;
        })}
      </dl>}
    </section>
  );
};

export default RoomLayoutView;
