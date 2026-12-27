import type React from "react";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { CSS2DObject, CSS2DRenderer } from "three/examples/jsm/renderers/CSS2DRenderer.js";
import { webAudioToMongooseVector } from "../audio/mongooseCoordinates";
import { type LayoutBeyond, type LayoutThing, type RoomLayout, roomLight } from "../gmcp/Room";
import {
  type Box,
  displayName,
  isPerson,
  type LabelOver,
  labelOrder,
  type PlacedThing,
  placeLabelsOver,
  selectedFirst,
  shortLabel,
} from "../map/roomLayout";
import {
  FigureCache,
  animateJoints,
  buildRoomScene,
  jointPositions,
  jointSwingMs,
  updateRoomBodies,
  updateRoomMatter,
  updateRoomPools,
  updateRoomOccupants,
  type CameraMode,
  type CameraPose,
  cutWalls,
  DOLLHOUSE_FOV,
  DOLLHOUSE_NEAR,
  disposeRoomScene,
  disposeSelectionOutline,
  holdTool,
  pickables,
  scenePick,
  selectionOutline,
  dollhouseMaxDistance,
  dollhousePose,
  EYES_FOV,
  orbitNearest,
  panTo,
  personFocus,
  zoomFocus,
  eyesPose,
  Pinch,
  type RoomScene,
  screenBox,
  screenTop,
  updateTinyMarkers,
  wheelNotches,
  wheelStep,
  wheelZoom,
  wheelZoomPoint,
  ZOOM_NEAREST,
  type ZoomPick,
  ZOOM_STEP,
  zoomedFov,
  zoomedFovBy,
} from "../map/roomScene";
import { showNextRooms } from "../map/nextRoom";
import { onMeshFileArrived } from "../map/meshFiles";
import { FigureActions, type Found } from "../map/figureAction";
import { drawnPoses, type Glide, glideBodies } from "../map/roomGlide";
import { roomRenderer } from "../map/roomRenderer";
import { lightLooksChanged, needsNightVision, placedLights } from "../map/lightUnits";
import { roomAir } from "../map/air";
import { stepPools } from "../map/pools";
import { fallingWeather, type RoomWeather } from "../map/weather";
import { sameRoomData, useRoomStore } from "../stores/roomStore";
import { type RoomPost, roomPost } from "../map/roomPost";
import { lightRoom, type RoomLight } from "../map/roomBounce";
import { useSpatialStore } from "../stores/spatialStore";

/**
 * The Room.Layout room in 3D: Dollhouse (orbit around it) or Your eyes (from
 * where you stand, facing where you face, turning as you turn). Loaded only
 * when one of those views is chosen, so three.js stays out of startup. It is
 * one image to a screen reader; the Room tab's lists say the room in words and
 * hold the same selection this picture outlines.
 */

interface RoomLayout3DProps {
  layout: RoomLayout;
  placed: PlacedThing[];
  /** What is seen through the doorways, drawn in Your eyes. */
  beyond: LayoutBeyond[];
  youId: string;
  label: string;
  mode: CameraMode;
  /** The one selected thing or person (the items store's), outlined in the picture; null for none. */
  selectedId: string | null;
  /** A thing or person was clicked (not dragged across). */
  onSelect: (id: string) => void;
  onExit: (name: string) => void;
  onFitting: (lifetime: string) => void;
  onInspect: (id: string, lifetime: string, role: string) => void;
}

/** Space between a label and the top of what it names, CSS pixels. */
const LABEL_GAP = 3;
/** How far the selected label's dashed box reaches past its text: outline width plus offset (`.rl3d-label-selected`), CSS pixels. */
const SELECTED_LABEL_RING = 4;

/**
 * A label's size as drawn, CSS pixels: its text's width in its own computed font (the
 * label has no padding), and its line height. Kept by class and text, which fix it.
 */
function labelSize(element: HTMLElement, sizes: Map<string, { width: number; height: number }>): { width: number; height: number } {
  const key = `${element.className}\n${element.textContent}`;
  let size = sizes.get(key);
  if (!size) {
    const style = getComputedStyle(element);
    const fontSize = Number.parseFloat(style.fontSize);
    const context = document.createElement("canvas").getContext("2d");
    if (!context || !(fontSize > 0)) return { width: 0, height: 0 };
    context.font = `${style.fontStyle} ${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
    const lineHeight = Number.parseFloat(style.lineHeight);
    size = { width: context.measureText(element.textContent ?? "").width, height: lineHeight > 0 ? lineHeight : fontSize * 1.2 };
    sizes.set(key, size);
  }
  return size;
}

interface Stage {
  renderer: THREE.WebGLRenderer;
  labels: CSS2DRenderer;
  camera: THREE.PerspectiveCamera;
  controls: OrbitControls;
  scene: THREE.Scene;
  room: RoomScene | null;
  stepJoints: ReturnType<typeof animateJoints>;
  /** People and things on their way to where the game has put them. */
  glide: Glide | null;
  /** What people are doing (Room.Action), over wherever they stand or glide. */
  actions: FigureActions;
  /** Keep its materials alive until the replacement has drawn with the shared shaders. */
  lastDrawn: RoomScene | null;
  preparing?: RoomScene;
  layout: RoomLayout | null;
  /** The layout whose light is drawn: later ones are held against it, so slow changes add up (`lightLooksChanged`). */
  litAs: RoomLayout | null;
  /** The rain and snow falling, when any is. */
  weather: RoomWeather | undefined;
  placed: PlacedThing[];
  youId: string;
  /** People's figure geometries, reused while their look is unchanged. */
  figures: FigureCache;
  /** The current room's light bounced off its own surfaces (`lightRoom`): probe grid and reflected environment. */
  light: RoomLight | null;
  /** The steps every frame is drawn through: contact shadow, night vision when the room needs it, tone mapping (`roomPost`). */
  post: RoomPost;
  labelObjects: Map<string, CSS2DObject>;
  /** Labels' drawn sizes (`labelSize`). */
  labelSizes: Map<string, { width: number; height: number }>;
  /** People's labels as last shown, screen boxes in CSS pixels from the picture's top left: the wheel picks a person by their label. */
  personLabels: Array<Box & { id: string }>;
  /** The outline round the selected thing or person, when it is drawn. */
  selection: ReturnType<typeof selectionOutline> | null;
  requestDraw: () => void;
}

/**
 * Sets the renderer for a newly built room's light: the contact shadow's reach for its size, the night-vision step when
 * the room is below photopic, and the light bounced off its own surfaces (`lightRoom`, without the selection outline),
 * drawn again when its probe grid is baked.
 */
function lightStage(stage: Stage, room: RoomScene, layout: RoomLayout) {
  stage.post.setRoom(layout.size, needsNightVision(roomLight(layout)), room.exposure);
  stage.litAs = layout;
  stage.light?.dispose();
  stage.light = lightRoom(room, layout,
    () => [...(stage.selection ? [stage.selection] : []), ...(stage.weather ? [stage.weather.root] : [])]);
  const ready = stage.post.prepare();
  stage.preparing = ready ? room : undefined;
  if (ready) {
    const resume = () => {
      if (stage.preparing !== room) return;
      stage.preparing = undefined;
      stage.requestDraw();
    };
    void ready.then(resume, error => {
      console.error("Room shader preparation failed", error);
      resume();
    });
  }
}

/** Draws the pools on the floor of `layout`, what lies on its things and has become of them, its rain and snow and its fog and smoke, when they are not drawn so already. */
function showWeather(stage: Stage, layout: RoomLayout, room: RoomScene, changed: boolean) {
  updateRoomPools(room, layout, stage.light?.environment);
  updateRoomMatter(room, layout);
  if (!changed && sameRoomData(stage.layout?.weather, layout.weather)) return;
  if (stage.weather) {
    stage.scene.remove(stage.weather.root);
    stage.weather.dispose();
  }
  stage.post.air.setAir(roomAir(layout, room.exposure));
  stage.weather = fallingWeather(layout, room.exposure);
  if (stage.weather) stage.scene.add(stage.weather.root);
}

/** Outlines the selected thing or person where it now is, marks its label, and clears the last outline. */
function showSelection(stage: Stage, selectedId: string | null) {
  if (stage.selection) disposeSelectionOutline(stage.selection);
  stage.selection = null;
  for (const [id, object] of stage.labelObjects) object.element.classList.toggle("rl3d-label-selected", id === selectedId);
  const chosen = selectedId === null ? undefined : stage.placed.find((p) => p.thing.id === selectedId);
  // What is not drawn (you, in your own eyes) gets no outline.
  const drawn = chosen && stage.room?.things.get(chosen.thing.id);
  if (!chosen || !drawn?.visible) return;
  stage.selection = selectionOutline(chosen.bounds, drawn);
  stage.scene.add(stage.selection);
}

/** Whether a person is where they stood (turning on the spot counts), elsewhere, or no longer in the posture they were in. */
function foundAgain(before: LayoutThing | undefined, now: LayoutThing | undefined): Found {
  if (!before || !now || before.lifetime !== now.lifetime || before.pose?.posture !== now.pose?.posture) return "gone";
  const a = before.pose?.centre_m;
  const b = now.pose?.centre_m;
  return (!a || !b ? a === b : Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]) < 0.05) ? "put" : "moved";
}

/** The browser's media queries, where it has them (`jointSwingMs` asks for reduced motion). */
const prefersMedia = () => typeof window.matchMedia === "function" ? (query: string) => window.matchMedia(query) : undefined;

function applyPose(stage: Stage, pose: CameraPose) {
  stage.camera.position.set(...pose.position);
  stage.controls.target.set(...pose.target);
  stage.camera.lookAt(stage.controls.target);
}

const RoomLayout3D: React.FC<RoomLayout3DProps> = ({ layout, placed, beyond, youId, label, mode, selectedId, onSelect, onExit, onFitting, onInspect }) => {
  const frameRef = useRef<HTMLDivElement | null>(null);
  const stageRef = useRef<Stage | null>(null);
  const modeRef = useRef(mode);
  const onExitRef = useRef(onExit);
  onExitRef.current = onExit;
  const selectedIdRef = useRef(selectedId);
  selectedIdRef.current = selectedId;
  const [supported, setSupported] = useState(true);
  const listenerPosition = useSpatialStore((state) => state.listenerPosition);
  const listenerForward = useSpatialStore((state) => state.listenerOrientation.forward);
  // What labels to place and in what order, read by every render.
  const labelPlan = useRef<Array<{ id: string; text: string; person: boolean }>>([]);

  // The renderer, camera, controls and label layer live as long as the component.
  useLayoutEffect(() => {
    const frame = frameRef.current;
    if (!frame || !supported) return;
    // The renderer needs its own WebGL 2 context with antialiasing. A separate
    // probe can succeed even when creating that context fails.
    let drawing: ReturnType<typeof roomRenderer>;
    try {
      drawing = roomRenderer();
    } catch (error) {
      console.warn("Could not start the 3D room renderer", error);
      setSupported(false);
      return;
    }
    const { renderer, dispose: disposeRenderer } = drawing;
    renderer.domElement.setAttribute("aria-hidden", "true");
    frame.appendChild(renderer.domElement);
    const labels = new CSS2DRenderer();
    labels.domElement.className = "room-layout-3d-labels";
    labels.domElement.setAttribute("aria-hidden", "true");
    frame.appendChild(labels.domElement);

    const camera = new THREE.PerspectiveCamera(DOLLHOUSE_FOV, 4 / 3, DOLLHOUSE_NEAR, 200);
    camera.up.set(0, 0, 1);
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.maxPolarAngle = Math.PI / 2 - 0.05;
    controls.minDistance = ZOOM_NEAREST;
    // The controls turn the view (drag, one finger) and nothing else: the wheel never reaches them
    // (`onWheel` below takes it), and two fingers are left to `onTouchPointer`, which zooms the same way.
    controls.touches.TWO = null;
    const scene = new THREE.Scene();
    let pending: number | null = null;
    let started: RoomLight | null = null;
    function startLighting() {
      const light = stage.light;
      if (!light || started === light) return;
      started = light;
      void light.bake().then(
        () => { if (stage.light === light && !stage.preparing) stage.requestDraw(); },
        error => {
          if (stage.light === light) console.error("Room indirect lighting failed", error);
        },
      );
    }
    let width = 0;
    let height = 0;
    function draw(time: number) {
      pending = null;
      if (!stage.room || !stage.layout || !width || !height) return;
      // While the GPU prepares shaders the worker can already trace the room.
      // If lighting finishes first, shader readiness will request the draw.
      if (stage.preparing) {
        startLighting();
        return;
      }
      if (stage.stepJoints) {
        renderer.shadowMap.needsUpdate = true;
        if (stage.stepJoints(time)) stage.requestDraw();
        else stage.stepJoints = null;
      }
      if (stage.glide) {
        renderer.shadowMap.needsUpdate = true;
        if (stage.glide.step(time)) stage.requestDraw();
        else stage.glide = null;
      }
      if (stage.actions.size) {
        renderer.shadowMap.needsUpdate = true;
        if (stage.actions.step(time)) stage.requestDraw();
      }
      const still = typeof window.matchMedia === "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const seconds = still ? 0 : time / 1000;
      stage.weather?.step(seconds);
      const poolsMove = stepPools(stage.room.pools.values(), seconds);
      if (!still && (stage.weather || poolsMove)) stage.requestDraw();
      stage.post.air.setEyes(modeRef.current === "eyes");
      camera.updateMatrixWorld();
      cutWalls(stage.room, stage.layout, camera.position, modeRef.current);
      updateTinyMarkers(stage.room, camera, width, height, modeRef.current);
      stage.selection?.updateGlow(camera);
      stage.post.render();
      placeVisibleLabels(stage, width, height);
      labels.render(scene, camera);
      if (stage.lastDrawn !== stage.room) {
        if (stage.lastDrawn) disposeRoomScene(stage.lastDrawn);
        stage.lastDrawn = stage.room;
        startLighting();
      }
    }

    const stage: Stage = {
      renderer,
      labels,
      camera,
      controls,
      scene,
      room: null,
      stepJoints: null,
      glide: null,
      actions: new FigureActions((figure, tool) => (stage.room ? holdTool(stage.room, figure, tool, stage.light?.environment) : [])),
      lastDrawn: null,
      layout: null,
      litAs: null,
      weather: undefined,
      placed: [],
      youId: "",
      figures: new FigureCache(),
      light: null,
      post: roomPost(renderer, scene, camera),
      labelObjects: new Map(),
      labelSizes: new Map(),
      personLabels: [],
      selection: null,
      requestDraw: () => {
        if (pending === null) pending = requestAnimationFrame(draw);
      },
    };
    stageRef.current = stage;
    controls.addEventListener("change", stage.requestDraw);
    // A mesh part's own triangles arrived in place of its hull: its shadow and picture are drawn again.
    const stopMeshFiles = onMeshFileArrived(() => {
      renderer.shadowMap.needsUpdate = true;
      stage.requestDraw();
    });

    const resize = () => {
      const nextWidth = frame.clientWidth;
      const nextHeight = frame.clientHeight;
      if (width === nextWidth && height === nextHeight) return;
      width = nextWidth;
      height = nextHeight;
      if (width === 0 || height === 0) return;
      renderer.setSize(width, height, false);
      stage.post.setSize(width, height);
      renderer.domElement.style.width = "100%";
      renderer.domElement.style.height = "100%";
      labels.setSize(width, height);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      stage.requestDraw();
    };
    const observer = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(resize);
    if (observer) observer.observe(frame);
    else window.addEventListener("resize", resize);
    resize();
    // Taken on the way down to the canvas, so the orbit controls' own wheel zoom never runs.
    const wheel = (event: WheelEvent) => onWheelRef.current(event);
    frame.addEventListener("wheel", wheel, { capture: true, passive: false });

    return () => {
      frame.removeEventListener("wheel", wheel, { capture: true });
      observer?.disconnect();
      if (!observer) window.removeEventListener("resize", resize);
      controls.removeEventListener("change", stage.requestDraw);
      stopMeshFiles();
      if (pending !== null) cancelAnimationFrame(pending);
      controls.dispose();
      stage.actions.pause();
      if (stage.lastDrawn && stage.lastDrawn !== stage.room) disposeRoomScene(stage.lastDrawn);
      if (stage.selection) disposeSelectionOutline(stage.selection);
      if (stage.room) disposeRoomScene(stage.room);
      stage.weather?.dispose();
      stage.figures.dispose();
      stage.light?.dispose();
      stage.light = null;
      stage.preparing = undefined;
      stage.post.dispose();
      disposeRenderer();
      renderer.domElement.remove();
      labels.domElement.remove();
      stageRef.current = null;
    };
  }, [supported]);

  // Straight from the store, so two people acting in the same moment are both seen.
  useEffect(() => useRoomStore.subscribe((now, before) => {
    const stage = stageRef.current;
    if (!stage?.room || !now.roomAction || now.roomAction === before.roomAction || jointSwingMs(prefersMedia()) === 0) return;
    stage.actions.begin(now.roomAction, stage.room.things);
    stage.requestDraw();
  }), []);

  /** Shows the labels that fit, most important first, each just above its head or thing; hides the rest. */
  function placeVisibleLabels(stage: Stage, width: number, height: number) {
    const requests: LabelOver[] = [];
    const anchors = new Map<string, { x: number; y: number; width: number; height: number; person: boolean }>();
    const projected = new THREE.Vector3();
    // The selected thing's or person's label first, so it always shows where there is any room for it.
    for (const { id, text, person } of selectedFirst(labelPlan.current, selectedIdRef.current)) {
      const points = stage.room?.labelPoints.get(id);
      const object = stage.labelObjects.get(id);
      if (!points || !object) continue;
      object.visible = false;
      if (!object.parent?.visible) continue;
      const shown = screenTop(points, stage.camera, width, height);
      if (!shown) continue;
      // Where CSS2DRenderer puts the label before it is moved: its object's point.
      object.getWorldPosition(projected).project(stage.camera);
      const drawnSize = labelSize(object.element, stage.labelSizes);
      if (drawnSize.width === 0) continue;
      // The selected label's dashed box (`.rl3d-label-selected`) stands SELECTED_LABEL_RING px outside its text on every side.
      const ring = id === selectedIdRef.current ? SELECTED_LABEL_RING * 2 : 0;
      const size = { width: drawnSize.width + ring, height: drawnSize.height + ring };
      anchors.set(id, { x: ((projected.x + 1) / 2) * width, y: ((1 - projected.y) / 2) * height, ...size, person });
      // Centred over the head (or thing), its bottom edge LABEL_GAP pixels above the head's top as drawn: clear of hair and face at any zoom.
      requests.push({ id, text, x: shown.x, top: shown.top, ...size });
    }
    // Every head drawn in the picture is kept clear of labels (you are not drawn in your own eyes).
    const heads: Array<Box & { id: string }> = [];
    for (const [id, corners] of stage.room?.heads ?? []) {
      if (!stage.room?.things.get(id)?.visible) continue;
      const box = screenBox(corners, stage.camera, width, height);
      if (box) heads.push({ id, ...box });
    }
    const inset = 4;
    const placedLabels = placeLabelsOver(requests, LABEL_GAP, { x0: inset, x1: width - inset, y0: inset, y1: height - inset }, heads);
    stage.personLabels = [];
    for (const placedLabel of placedLabels) {
      const object = stage.labelObjects.get(placedLabel.id);
      const anchor = anchors.get(placedLabel.id);
      if (!object || !anchor) continue;
      object.visible = true;
      object.element.style.translate = `${placedLabel.x - anchor.x}px ${placedLabel.y - anchor.y}px`;
      if (anchor.person) {
        stage.personLabels.push({
          id: placedLabel.id,
          x0: placedLabel.x - anchor.width / 2,
          x1: placedLabel.x + anchor.width / 2,
          y0: placedLabel.y - anchor.height / 2,
          y1: placedLabel.y + anchor.height / 2,
        });
      }
    }
  }

  // Body deltas retain the room dimensions by reference. Full snapshots arrive as freshly decoded records.
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    if (mode === "dollhouse") stage.controls.maxDistance = dollhouseMaxDistance(layout);
    const old = stage.layout;
    // Everything stands where the game last had it before it is compared or moved; the next glide goes on from where it was drawn.
    const drawn = drawnPoses(stage.placed, stage.glide?.land());
    stage.glide = null;
    // Likewise everybody is at rest while the scene changes; whoever has not walked off then goes on with what they were doing.
    stage.actions.pause();
    const stood = new Map(stage.placed.map((p) => [p.thing.id, p.thing]));
    const resumeActions = (room: RoomScene) => stage.actions.resume(room.things, (id) => foundAgain(stood.get(id), placed.find((p) => p.thing.id === id)?.thing));
    const glide = (peopleOnly: boolean) => {
      if (!stage.room || jointSwingMs(prefersMedia()) === 0) return;
      stage.glide = glideBodies(stage.room, drawn, placed, {
        peopleOnly,
        moved: (id, delta) => { if (id === selectedIdRef.current) stage.selection?.applyMatrix4(delta); },
      });
    };
    const sameShell = old && old.num === layout.num && old.room_lifetime === layout.room_lifetime &&
      sameRoomData(old.size, layout.size) && sameRoomData(old.floor_outline, layout.floor_outline) &&
      sameRoomData(old.exits, layout.exits) &&
      sameRoomData(old.finishes, layout.finishes) && stage.litAs && !lightLooksChanged(stage.litAs, layout);
    const sameLights = sameShell && (stage.placed === placed || sameRoomData(placedLights(stage.placed), placedLights(placed)));
    if (stage.room && sameLights && old?.size === layout.size && stage.youId === youId &&
      updateRoomBodies(stage.room, stage.placed, placed)) {
      showWeather(stage, layout, stage.room, false);
      stage.layout = layout;
      stage.placed = placed;
      for (const [id, object] of stage.labelObjects) {
        const point = stage.room.labelPoints.get(id)?.[0];
        if (point && object.parent) object.position.copy(object.parent.worldToLocal(point.clone()));
      }
      const you = stage.room.things.get(youId);
      if (you) you.visible = mode !== "eyes";
      showSelection(stage, selectedIdRef.current);
      glide(false);
      resumeActions(stage.room);
      stage.renderer.shadowMap.needsUpdate = true;
      stage.requestDraw();
      return;
    }
    const previous = stage.room;
    // The capture hides people but still sees their light sources, checked above.
    const staticThings = (items: PlacedThing[]) => items.filter(p => !isPerson(p.thing)).map(p => p.thing);
    const keepRoom = sameLights && sameRoomData(staticThings(stage.placed), staticThings(placed));
    const kept = new Set<string>();
    if (keepRoom) {
      const before = new Map(stage.placed.map(p => [p.thing.id, p.thing]));
      for (const { thing } of placed) {
        if ((thing.id === stage.youId) === (thing.id === youId) && sameRoomData(before.get(thing.id), thing)) kept.add(thing.id);
      }
    }
    if (stage.selection) disposeSelectionOutline(stage.selection);
    stage.selection = null;
    for (const [id, object] of stage.labelObjects) {
      if (kept.has(id)) continue;
      object.removeFromParent();
      stage.labelObjects.delete(id);
    }

    let room: RoomScene;
    if (previous && keepRoom) {
      room = previous;
      updateRoomOccupants(room, placed, youId, stage.figures, stage.light?.environment, kept);
    } else {
      if (previous) stage.scene.remove(previous.root);
      const drawnJoints = previous && old?.num === layout.num && old.room_lifetime === layout.room_lifetime
        ? jointPositions(previous) : new Map<string, number>();
      room = buildRoomScene({ layout, placed, youId, figures: stage.figures });
      stage.room = room;
      stage.scene.add(room.root);
      lightStage(stage, room, layout);
      stage.stepJoints = animateJoints(room, drawnJoints,
        jointSwingMs(prefersMedia()));
      if (previous && previous !== stage.lastDrawn) disposeRoomScene(previous);
    }
    showWeather(stage, layout, room, room !== previous);
    stage.layout = layout;
    stage.placed = placed;
    stage.youId = youId;
    // In your own eyes you are not drawn.
    const you = room.things.get(youId);
    if (you) you.visible = mode !== "eyes";

    const ordered = labelOrder(placed, youId);
    const plan = [
      ...ordered.filter((p) => isPerson(p.thing)).map((p) => ({ id: p.thing.id, text: shortLabel(displayName(p.thing, youId)), person: true })),
      ...ordered.filter((p) => !isPerson(p.thing)).map(({ thing }) => {
        const visible = thing.form_parts?.flatMap(({ fitting }) => fitting?.opened ? fitting.contents : []) ?? [];
        const name = shortLabel(displayName(thing, youId));
        const text = visible.length ? `${name} · ${shortLabel(visible[0].name)}${visible.length > 1 ? ` (+${visible.length - 1})` : ""}` : name;
        return { id: thing.id, text, person: false };
      }),
    ];
    labelPlan.current = plan;
    for (const { id, text, person } of plan) {
      if (stage.labelObjects.has(id)) continue;
      const points = room.labelPoints.get(id);
      const group = room.things.get(id);
      if (!points || !group) continue;
      const element = document.createElement("div");
      element.className = id === youId ? "rl3d-label rl3d-label-you" : person ? "rl3d-label rl3d-label-person" : "rl3d-label";
      element.textContent = text;
      // In the label layer from the start, so its drawn size can be read before it is first shown.
      element.style.display = "none";
      stage.labels.domElement.appendChild(element);
      // A person's floor ring (shown while their figure is too small to find) takes their label's colour.
      const ring = room.markers.get(id)?.material as THREE.MeshBasicMaterial | undefined;
      const colour = ring ? getComputedStyle(element).color : "";
      // An unresolved system keyword (e.g. CanvasText) has no RGB value for Three. Keep the marker fallback.
      if (ring && /^rgba?\(/i.test(colour)) ring.color.setStyle(colour);
      const object = new CSS2DObject(element);
      group.updateWorldMatrix(true, false);
      object.position.copy(group.worldToLocal(points[0].clone()));
      object.visible = false;
      group.add(object);
      stage.labelObjects.set(id, object);
    }
    showSelection(stage, selectedIdRef.current);
    // A rebuilt room's light is baked with its furniture where it stands, so there only people glide.
    if (old && old.num === layout.num && old.room_lifetime === layout.room_lifetime) glide(true);
    resumeActions(room);
    stage.renderer.shadowMap.needsUpdate = true;
    stage.requestDraw();
  }, [layout, placed, youId, mode]);

  // The rooms beyond the doorways: built again when they change, or when the room they are seen from was.
  const drawnBeyond = useRef<{ room: RoomScene; beyond: LayoutBeyond[] } | null>(null);
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage?.room || mode !== "eyes") return;
    if (drawnBeyond.current?.room === stage.room && drawnBeyond.current.beyond === beyond) return;
    showNextRooms(stage.room, layout, beyond);
    drawnBeyond.current = { room: stage.room, beyond };
    stage.requestDraw();
  }, [beyond, layout, placed, youId, mode]);

  // The selection changed (in a list, in this picture, by interact mode): outline it. Nothing else moves.
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    // The mark is drawn where the game has the thing, so a body still on its way arrives first.
    stage.glide?.land();
    stage.glide = null;
    showSelection(stage, selectedId);
    stage.requestDraw();
  }, [selectedId]);

  // A new room or a new view starts the dollhouse at its whole-room view.
  const youBounds = placed.find((p) => p.thing.id === youId)?.bounds;
  useEffect(() => {
    const stage = stageRef.current;
    modeRef.current = mode;
    if (!stage) return;
    stage.controls.enabled = mode === "dollhouse";
    stage.camera.fov = mode === "eyes" ? EYES_FOV : DOLLHOUSE_FOV;
    stage.camera.updateProjectionMatrix();
    wheelFocus.current = null;
    if (mode === "dollhouse") {
      // Far enough out for this room's whole-room view, however large the room.
      stage.controls.minDistance = ZOOM_NEAREST;
      stage.controls.maxDistance = dollhouseMaxDistance(layout);
      applyPose(stage, dollhousePose(layout));
      stage.controls.update();
      stage.requestDraw();
    }
  }, [mode, layout.num, layout.room_lifetime]);

  // Your eyes follow your Client.Spatial position and facing.
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage || mode !== "eyes") return;
    const position = listenerPosition ? webAudioToMongooseVector(listenerPosition) : null;
    const forward = listenerForward ? webAudioToMongooseVector(listenerForward) : null;
    applyPose(stage, eyesPose(layout, position, forward, youBounds));
    stage.requestDraw();
  }, [mode, layout, listenerPosition, listenerForward, youBounds?.x0, youBounds?.y0, youBounds?.z1]);

  // A pick selects a target or focuses its control. Dragging only changes the camera.
  const down = useRef<{ id: number; x: number; y: number } | null>(null);
  const onPointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    onTouchPointer(event);
    down.current = event.isPrimary && event.button === 0 ? { id: event.pointerId, x: event.clientX, y: event.clientY } : null;
  };
  const onPointerUp = (event: React.PointerEvent<HTMLDivElement>) => {
    onTouchPointer(event);
    const start = down.current;
    down.current = null;
    const stage = stageRef.current;
    if (!stage?.room || !start || start.id !== event.pointerId || Math.hypot(event.clientX - start.x, event.clientY - start.y) > 4) return;
    const rect = stage.renderer.domElement.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;
    const pointer = new THREE.Vector2(
      ((event.clientX - rect.left) / rect.width) * 2 - 1,
      -((event.clientY - rect.top) / rect.height) * 2 + 1,
    );
    const ray = new THREE.Raycaster();
    ray.setFromCamera(pointer, stage.camera);
    const pick = scenePick(ray.intersectObjects(pickables(stage.room), true)[0]?.object);
    if (pick?.kind === "fitting") onFitting(pick.lifetime);
    else if (pick?.kind === "inspect") onInspect(pick.id, pick.lifetime, pick.role);
    else if (pick?.kind === "exit") onExitRef.current(pick.name);
    else if (pick?.kind === "thing") onSelect(pick.id);
  };

  /** Your eyes zoom by narrowing the field of view, as binoculars would; they stay where you stand. */
  const zoomEyes = (key: string): boolean => {
    const stage = stageRef.current;
    const fov = stage ? zoomedFov(stage.camera.fov, key) : undefined;
    if (!stage || fov === undefined) return false;
    stage.camera.fov = fov;
    stage.camera.updateProjectionMatrix();
    stage.requestDraw();
    return true;
  };

  // What the dollhouse wheel is zooming onto, kept while the pointer stays where it was.
  const wheelFocus = useRef<{ x: number; y: number; pick: ZoomPick | undefined } | null>(null);
  const onWheel = (event: WheelEvent) => {
    const stage = stageRef.current;
    if (!stage) return;
    event.preventDefault();
    event.stopPropagation();
    // deltaMode first: Firefox then reports a mouse wheel in lines, not in pixels of the page's font.
    const deltaMode = event.deltaMode;
    const deltaY = event.deltaY;
    if (deltaY === 0) return;
    const notches = wheelNotches(deltaY, deltaMode) * (deltaY < 0 ? 1 : -1);
    if (mode === "eyes") {
      stage.camera.fov = zoomedFovBy(stage.camera.fov, notches);
      stage.camera.updateProjectionMatrix();
      stage.requestDraw();
      return;
    }
    zoomOnto(stage, event.clientX, event.clientY, wheelStep(layout) ** notches);
  };
  const onWheelRef = useRef(onWheel);
  onWheelRef.current = onWheel;

  /**
   * One dollhouse zoom by `scale` onto what is at (clientX, clientY) (`wheelZoomPoint`: a person
   * whose shown label is within PICK_TOLERANCE first, then a person drawn within it): picked there the first time, and kept while the wheel
   * or pinch stays within 4 px of it. The camera stops short of it, outside what it zooms onto.
   */
  const zoomOnto = (stage: Stage, clientX: number, clientY: number, scale: number) => {
    const focus = wheelFocus.current;
    if (!focus || Math.hypot(clientX - focus.x, clientY - focus.y) > 4) {
      const rect = stage.renderer.domElement.getBoundingClientRect();
      const pick = stage.room
        ? wheelZoomPoint(stage.camera, { x: clientX - rect.left, y: clientY - rect.top }, rect, stage.room, placed, layout, stage.personLabels)
        : undefined;
      wheelFocus.current = { x: clientX, y: clientY, pick };
    }
    const pick = wheelFocus.current?.pick;
    wheelZoom(stage.camera.position, stage.controls.target, pick?.point ?? stage.controls.target.clone(), scale, pick?.nearest ?? ZOOM_NEAREST, pick?.pace);
    // A small animal form frames nearer than ZOOM_NEAREST; the orbit keeps the camera that near when the keys turn it.
    stage.controls.minDistance = orbitNearest(pick);
    stage.controls.update();
    stage.requestDraw();
  };

  // Two fingers zoom like the wheel, onto what is under the point where the pinch began.
  const pinch = useRef(new Pinch());
  const onTouchPointer = (event: React.PointerEvent<HTMLDivElement>) => {
    const stage = stageRef.current;
    if (!stage || event.pointerType !== "touch" || mode !== "dollhouse") return;
    if (event.type === "pointerdown") pinch.current.down(event.pointerId, event.clientX, event.clientY);
    else if (event.type === "pointerup" || event.type === "pointercancel") pinch.current.up(event.pointerId);
    else {
      const step = pinch.current.move(event.pointerId, event.clientX, event.clientY);
      if (step) zoomOnto(stage, step.at.x, step.at.y, step.scale);
    }
  };

  const overview = () => {
    const stage = stageRef.current;
    if (!stage) return;
    wheelFocus.current = null;
    stage.controls.minDistance = ZOOM_NEAREST;
    applyPose(stage, dollhousePose(layout));
    stage.controls.update();
    stage.requestDraw();
  };

  const selectedBounds = (stage: Stage) => {
    const drawn = selectedId && stage.room?.things.get(selectedId);
    if (!drawn || !drawn.visible) return;
    const box = new THREE.Box3().setFromObject(drawn, true);
    return box.isEmpty() ? undefined : box.getBoundingSphere(new THREE.Sphere());
  };

  const frameSelected = () => {
    const stage = stageRef.current;
    if (!stage) return;
    const sphere = selectedBounds(stage);
    if (!sphere) return;
    const { camera, controls } = stage;
    // Fit through the narrower side of a portrait or landscape viewport.
    const halfAngle = Math.atan(Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * Math.min(1, camera.aspect));
    const distance = Math.max(camera.near * 2 + sphere.radius, 1.16 * sphere.radius / Math.sin(halfAngle));
    wheelFocus.current = null;
    controls.minDistance = Math.min(ZOOM_NEAREST, sphere.radius + camera.near);
    camera.position.sub(controls.target).setLength(distance).add(sphere.center);
    controls.target.copy(sphere.center);
    controls.update();
    stage.requestDraw();
  };

  /** Dolly toward a selected object, otherwise toward your own figure. */
  const zoomToward = (stage: Stage, scale: number) => {
    wheelFocus.current = null;
    // Your face, or the middle of your figure as drawn when you are an animal form (`personFocus`).
    const you = placed.find((p) => p.thing.id === youId);
    const focus = you && stage.room ? personFocus(stage.room, you, layout) : undefined;
    const target = selectedId !== youId ? selectedBounds(stage) : undefined;
    panTo(stage.camera, stage.controls.target, target?.center ?? focus?.point ?? zoomFocus(youBounds, layout));
    // As small as your figure frames when you are a small animal form (a song bird), else ZOOM_NEAREST.
    stage.controls.minDistance = target
      ? Math.min(ZOOM_NEAREST, target.radius + stage.camera.near)
      : focus && focus.frame > 0 ? Math.min(ZOOM_NEAREST, focus.frame) : ZOOM_NEAREST;
    stage.controls.dollyIn(scale);
  };

  const onKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    const stage = stageRef.current;
    if (!stage || event.altKey || event.ctrlKey || event.metaKey) return;
    if (mode === "eyes") {
      if (zoomEyes(event.key)) event.preventDefault();
      return;
    }
    const turn = Math.PI / 18;
    // OrbitControls multiplies the camera's distance by the scale it is given: below 1 comes closer.
    const actions: Record<string, () => void> = {
      ArrowLeft: () => stage.controls.rotateLeft(-turn),
      ArrowRight: () => stage.controls.rotateLeft(turn),
      ArrowUp: () => stage.controls.rotateUp(turn / 2),
      ArrowDown: () => stage.controls.rotateUp(-turn / 2),
      f: frameSelected,
      "+": () => zoomToward(stage, ZOOM_STEP),
      "=": () => zoomToward(stage, ZOOM_STEP),
      "-": () => zoomToward(stage, 1 / ZOOM_STEP),
      _: () => zoomToward(stage, 1 / ZOOM_STEP),
      "0": overview,
    };
    const action = actions[event.key];
    if (!action) return;
    event.preventDefault();
    action();
    stage.requestDraw();
  };

  if (!supported) {
    return <p role="status">The 3D view could not start. It requires WebGL 2. Choose Plan or use the lists below to explore the room.</p>;
  }

  const target = placed.find(({ thing }) => thing.id === selectedId);
  return (
    <>
    {mode === "dollhouse" && (
      <div className="room-layout-controls">
        <button type="button" disabled={!target} onClick={frameSelected}>
          {target ? `Frame ${displayName(target.thing, youId)}` : "Frame selection"}
        </button>
        <button type="button" onClick={overview}>Show whole room</button>
      </div>
    )}
    <div
      ref={frameRef}
      className="room-layout-3d"
      role="img"
      aria-label={label}
      tabIndex={0}
      data-mode={mode}
      onPointerDown={onPointerDown}
      onPointerUp={onPointerUp}
      onPointerMove={onTouchPointer}
      onPointerCancel={(event) => { down.current = null; onTouchPointer(event); }}
      onKeyDown={onKeyDown}
    />
    </>
  );
};

export default RoomLayout3D;
