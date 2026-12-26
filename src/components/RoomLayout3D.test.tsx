import { fireEvent, render } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { crowdLayout, sampleLayout } from "../map/roomLayout.fixture";
import { placeThings } from "../map/roomLayout";
import { type BufferGeometry, type Mesh, type MeshStandardMaterial, Texture } from "three";
import { useRoomStore } from "../stores/roomStore";
import { lightRoom } from "../map/roomBounce";
import * as roomScene from "../map/roomScene";
import { FigureActions } from "../map/figureAction";
import RoomLayout3D from "./RoomLayout3D";

const draw = vi.hoisted(() => vi.fn());
let preparation: Promise<void> | undefined;
let finishBake: () => void;
const bake = vi.fn();
vi.mock("../map/roomRenderer", () => ({
  roomRenderer: () => ({
    renderer: { domElement: document.createElement("canvas"), setSize: vi.fn(), shadowMap: {} },
    dispose: vi.fn(),
  }),
}));
vi.mock("../map/roomPost", () => ({
  roomPost: () => ({ prepare: () => preparation, setRoom: vi.fn(), setSize: vi.fn(), render: draw, dispose: vi.fn(), air: { setAir: vi.fn(), setEyes: vi.fn() } }),
}));
vi.mock("../map/roomBounce", () => ({
  lightRoom: vi.fn(() => ({
    environment: new Texture(),
    bake: () => {
      bake();
      return new Promise<void>((resolve) => { finishBake = resolve; });
    },
    dispose: vi.fn(),
  })),
}));

afterEach(() => {
  preparation = undefined;
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

it("frames the selection and returns without rebuilding until the actual outline changes", () => {
  vi.stubGlobal("requestAnimationFrame", () => 1);
  vi.stubGlobal("cancelAnimationFrame", vi.fn());
  vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue({} as WebGL2RenderingContext);
  vi.mocked(lightRoom).mockClear();
  const layout = sampleLayout();
  const picture = () => <RoomLayout3D layout={{ ...layout }} placed={placeThings(layout)} youId="#99"
    label="Room" mode="dollhouse" selectedId="#5678" onSelect={vi.fn()} onExit={vi.fn()} onFitting={vi.fn()} onInspect={vi.fn()} />;
  const view = render(picture());
  const firstRoom = vi.mocked(lightRoom).mock.calls[0][0];
  const stage = firstRoom.root.parent;
  const focus = vi.spyOn(roomScene, "dollhousePose");
  fireEvent.click(view.getByRole("button", { name: /Frame / }));
  fireEvent.click(view.getByRole("button", { name: "Show whole room" }));
  expect(focus).toHaveBeenCalledOnce();
  expect(lightRoom).toHaveBeenCalledOnce();
  layout.floor_outline = [[-1, -1], [1, -1], [0, 1]];
  view.rerender(picture());
  expect(lightRoom).toHaveBeenCalledTimes(2);
  expect(vi.mocked(lightRoom).mock.calls[1][0]).not.toBe(firstRoom);
  expect(vi.mocked(lightRoom).mock.calls[1][0].root.parent).toBe(stage);
  view.unmount();
});

it("keeps the room, environment and unchanged people through occupant snapshots; emitting lights invalidate the bake", () => {
  vi.stubGlobal("requestAnimationFrame", () => 1);
  vi.stubGlobal("cancelAnimationFrame", vi.fn());
  vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue({} as WebGL2RenderingContext);
  vi.mocked(lightRoom).mockClear();
  const layout = crowdLayout(2);
  const picture = (data: typeof layout, selectedId: string | null) => <RoomLayout3D layout={data} placed={placeThings(data)}
    youId="" label="Room" mode="dollhouse" selectedId={selectedId} onSelect={vi.fn()} onExit={vi.fn()} onFitting={vi.fn()} onInspect={vi.fn()} />;
  const view = render(picture(layout, "#p1"));
  const room = vi.mocked(lightRoom).mock.calls[0][0];
  const light = vi.mocked(lightRoom).mock.results[0].value;
  const original = room.things.get("#p0");
  const marker = room.markers.get("#p0");
  const label = view.container.querySelector(".rl3d-label-person");
  const fewer = structuredClone(layout);
  fewer.things.pop();
  view.rerender(picture(fewer, "#p1"));
  expect(room.things.has("#p1")).toBe(false);
  expect(room.heads.has("#p1")).toBe(false);
  expect(room.markers.has("#p1")).toBe(false);
  expect(room.things.get("#p0")).toBe(original);
  expect(room.markers.get("#p0")).toBe(marker);
  expect(label?.isConnected).toBe(true);
  view.rerender(picture(structuredClone(layout), "#p1"));
  expect(view.container.querySelector(".rl3d-label-selected")?.textContent).toBeTruthy();
  const added = room.things.get("#p1")!.children[0] as Mesh<BufferGeometry, MeshStandardMaterial>;
  expect(added.material.envMap).toBe(light.environment);
  expect(lightRoom).toHaveBeenCalledTimes(1);
  expect(light.dispose).not.toHaveBeenCalled();
  const lit = structuredClone(layout);
  lit.things[1].light = { on: true, lumens: 500, cct: 2700, shape: "point" };
  view.rerender(picture(lit, "#p1"));
  expect(lightRoom).toHaveBeenCalledTimes(2);
  expect(light.dispose).toHaveBeenCalledOnce();
  view.rerender(picture(fewer, null));
  expect(lightRoom).toHaveBeenCalledTimes(3);
  view.unmount();
});

it("retains the stored layout for an identical decoded snapshot", () => {
  const layout = crowdLayout(2);
  useRoomStore.getState().reset();
  useRoomStore.getState().setRoomLayout(layout);
  const updated = vi.fn();
  const unsubscribe = useRoomStore.subscribe(updated);
  try {
    useRoomStore.getState().setRoomLayout(structuredClone(layout));
    expect(updated).not.toHaveBeenCalled();
    expect(useRoomStore.getState().roomLayout).toBe(layout);
  } finally {
    unsubscribe();
    useRoomStore.getState().reset();
  }
});

it.each([true, false])("overlaps lighting with shader preparation and coalesces draws (lighting first %s)", async lightingFirst => {
  bake.mockClear();
  draw.mockClear();
  vi.spyOn(HTMLElement.prototype, "clientWidth", "get").mockReturnValue(480);
  vi.spyOn(HTMLElement.prototype, "clientHeight", "get").mockReturnValue(320);
  vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue({} as WebGL2RenderingContext);
  const pending = new Map<number, FrameRequestCallback>();
  let id = 0;
  vi.stubGlobal("requestAnimationFrame", (step: FrameRequestCallback) => {
    pending.set(++id, step);
    return id;
  });
  vi.stubGlobal("cancelAnimationFrame", (handle: number) => pending.delete(handle));
  const paint = () => {
    const callbacks = [...pending.values()];
    pending.clear();
    for (const callback of callbacks) callback(100);
  };
  const layout = { ...sampleLayout(), things: [] };
  const picture = (size: typeof layout.size) => <RoomLayout3D layout={{ ...layout, size }} placed={[]} youId="" label="Room" mode="dollhouse"
    selectedId={null} onSelect={vi.fn()} onExit={vi.fn()} onFitting={vi.fn()} onInspect={vi.fn()} />;
  const dispose = vi.spyOn(roomScene, "disposeRoomScene");
  let prepared!: () => void;
  preparation = new Promise<void>(resolve => { prepared = resolve; });
  const view = render(picture(layout.size));
  paint();
  expect(draw).not.toHaveBeenCalled();
  expect(bake).toHaveBeenCalledTimes(1);
  if (lightingFirst) {
    finishBake();
    await Promise.resolve();
    expect(pending.size).toBe(0);
  }
  prepared();
  await preparation;
  preparation = undefined;
  paint();
  expect(draw).toHaveBeenCalledTimes(1);
  expect(bake.mock.invocationCallOrder[0]).toBeLessThan(draw.mock.invocationCallOrder[0]);
  expect(bake).toHaveBeenCalledTimes(1);
  draw.mockClear();
  const room = view.getByRole("img");
  for (let i = 0; i < 5; i++) fireEvent.wheel(room, { deltaY: -20 });
  expect(draw).not.toHaveBeenCalled();
  expect(pending.size).toBe(1);
  paint();
  expect(draw).toHaveBeenCalledTimes(1);
  expect(pending.size).toBe(0);
  if (!lightingFirst) {
    finishBake();
    await Promise.resolve();
    expect(pending.size).toBe(1);
    paint();
    expect(draw).toHaveBeenCalledTimes(2);
  }
  preparation = new Promise<void>(resolve => { prepared = resolve; });
  view.rerender(picture([8, 8, 3]));
  expect(dispose).not.toHaveBeenCalled();
  const stale = preparation;
  preparation = undefined;
  view.rerender(picture([9, 8, 3]));
  expect(dispose).toHaveBeenCalledTimes(1);
  expect(bake).toHaveBeenCalledTimes(1);
  paint();
  expect(bake).toHaveBeenCalledTimes(2);
  // Without asynchronous compilation the direct view still gets the first frame.
  expect(draw.mock.invocationCallOrder.at(-1)).toBeLessThan(bake.mock.invocationCallOrder[1]);
  expect(dispose).toHaveBeenCalledTimes(2);
  prepared();
  await stale;
  expect(pending.size).toBe(0);
  fireEvent.keyDown(room, { key: "ArrowLeft" });
  expect(pending.size).toBe(1);
  view.unmount();
  expect(dispose).toHaveBeenCalledTimes(3);
  finishBake();
  await Promise.resolve();
  expect(pending.size).toBe(0);
});

it("shows what somebody is doing, and nothing of it under reduced motion", () => {
  vi.stubGlobal("requestAnimationFrame", () => 1);
  vi.stubGlobal("cancelAnimationFrame", vi.fn());
  vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue({} as WebGL2RenderingContext);
  let reduced = true;
  vi.stubGlobal("matchMedia", (query: string) => ({ matches: reduced && query.includes("reduce"), addEventListener: vi.fn(), removeEventListener: vi.fn() }));
  const begin = vi.spyOn(FigureActions.prototype, "begin");
  const layout = crowdLayout(2);
  useRoomStore.getState().reset();
  useRoomStore.getState().setRoomLayout(layout);
  const view = render(<RoomLayout3D layout={layout} placed={placeThings(layout)} youId="" label="Room" mode="dollhouse"
    selectedId={null} onSelect={vi.fn()} onExit={vi.fn()} onFitting={vi.fn()} onInspect={vi.fn()} />);
  const person = layout.things[0];
  const act = () => useRoomStore.getState().setRoomAction({ num: layout.num, room_lifetime: layout.room_lifetime as string, id: person.id,
    lifetime: person.lifetime as string, action: "social", name: "wave", seconds: 0 });
  act();
  expect(useRoomStore.getState().roomAction?.name).toBe("wave");
  expect(begin).not.toHaveBeenCalled();
  reduced = false;
  act();
  expect(begin).toHaveBeenCalledOnce();
  view.unmount();
  act();
  expect(begin).toHaveBeenCalledOnce();
  useRoomStore.getState().reset();
});
