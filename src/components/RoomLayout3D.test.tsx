import { fireEvent, render } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { sampleLayout } from "../map/roomLayout.fixture";
import * as roomScene from "../map/roomScene";
import RoomLayout3D from "./RoomLayout3D";

const draw = vi.hoisted(() => vi.fn());
let finishBake: () => void;
const bake = vi.fn();
vi.mock("../map/roomRenderer", () => ({
  roomRenderer: () => ({
    renderer: { domElement: document.createElement("canvas"), setSize: vi.fn(), shadowMap: {} },
    dispose: vi.fn(),
  }),
}));
vi.mock("../map/roomPost", () => ({
  roomPost: () => ({ setRoom: vi.fn(), setSize: vi.fn(), render: draw, dispose: vi.fn() }),
}));
vi.mock("../map/roomBounce", () => ({
  lightRoom: () => ({
    bake: () => {
      bake();
      return new Promise<void>((resolve) => { finishBake = resolve; });
    },
    dispose: vi.fn(),
  }),
}));

afterEach(() => {
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

it("combines wheel events into one room draw and cancels the last request on unmount", async () => {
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
  const view = render(picture(layout.size));
  expect(bake).not.toHaveBeenCalled();
  paint();
  expect(draw).toHaveBeenCalledTimes(1);
  expect(draw.mock.invocationCallOrder[0]).toBeLessThan(bake.mock.invocationCallOrder[0]);
  draw.mockClear();
  const room = view.getByRole("img");
  for (let i = 0; i < 5; i++) fireEvent.wheel(room, { deltaY: -20 });
  expect(draw).not.toHaveBeenCalled();
  expect(pending.size).toBe(1);
  paint();
  expect(draw).toHaveBeenCalledTimes(1);
  expect(pending.size).toBe(0);
  finishBake();
  await Promise.resolve();
  expect(pending.size).toBe(1);
  paint();
  expect(draw).toHaveBeenCalledTimes(2);
  view.rerender(picture([8, 8, 3]));
  expect(dispose).not.toHaveBeenCalled();
  view.rerender(picture([9, 8, 3]));
  expect(dispose).toHaveBeenCalledTimes(1);
  expect(bake).toHaveBeenCalledTimes(1);
  paint();
  expect(bake).toHaveBeenCalledTimes(2);
  expect(dispose).toHaveBeenCalledTimes(2);
  fireEvent.keyDown(room, { key: "ArrowLeft" });
  expect(pending.size).toBe(1);
  view.unmount();
  expect(dispose).toHaveBeenCalledTimes(3);
  finishBake();
  await Promise.resolve();
  expect(pending.size).toBe(0);
});
