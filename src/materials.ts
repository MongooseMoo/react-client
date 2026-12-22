import {
  type LayoutThing, type MaterialSurface, materialSurface, partMaterial, roomFinish, finishSurface, type RoomLayout, type SurfaceKind,
} from "./gmcp/Room";
import { mainComponent, partFootprints } from "./map/roomLayout";

/** How a thing answers a tap. */
export type Struck = "metal" | "glass" | "stone" | "wood" | "plastic" | "soft" | "liquid" | "unknown";

export interface Touched {
  struck: Struck;
  surface?: MaterialSurface;
  /** "oak, wood grain" */
  words: string;
}

/** The server's families of material ($material_engine.profiles). */
const FAMILIES: Record<string, Struck> = {
  metal: "metal", glass: "glass", ceramic: "glass", stone: "stone", wood: "wood", plastic: "plastic", liquid: "liquid",
  cloth: "soft", leather: "soft", paper: "soft", plant: "soft", flesh: "soft", earth: "soft",
};

const SURFACES: Record<SurfaceKind, { words: string; struck: Struck }> = {
  smooth: { words: "smooth", struck: "plastic" },
  wood_grain: { words: "wood grain", struck: "wood" },
  brushed: { words: "brushed", struck: "metal" },
  cast: { words: "cast", struck: "stone" },
  woven: { words: "woven", struck: "soft" },
  knit: { words: "knitted", struck: "soft" },
  leather_grain: { words: "leather grain", struck: "soft" },
  granular: { words: "grainy", struck: "stone" },
  veined: { words: "veined", struck: "stone" },
  fibrous: { words: "fibrous", struck: "soft" },
  crystalline: { words: "crystalline", struck: "stone" },
  liquid: { words: "liquid", struck: "liquid" },
  cellular: { words: "porous", struck: "soft" },
};

/** Species the server names by formula. */
const FORMULAS: Record<string, string> = {
  Ag: "silver", Al: "aluminium", Au: "gold", C6H12O6: "sugar", Cu: "copper", Fe: "iron", H2O: "water", Ni: "nickel", Pb: "lead",
  Sn: "tin", Ti: "titanium", Zn: "zinc",
};

/** Texture deep enough to feel, and deep enough to call rough, in metres. */
export const FELT_RELIEF = 1e-5;
const ROUGH_RELIEF = 1e-4;

function touched(name: string, surface: MaterialSurface | undefined, family?: string, response?: unknown): Touched {
  const struck = FAMILIES[family ?? ""] ??
    (response === "metal" ? "metal" : response === "glass" && surface?.kind !== "liquid" ? "glass" :
      surface ? SURFACES[surface.kind].struck : "unknown");
  const words = [FORMULAS[name] ?? name.replaceAll("_", " "), surface && SURFACES[surface.kind].words,
    surface && surface.relief_m >= ROUGH_RELIEF && surface.kind !== "liquid" && "rough"].filter(Boolean).join(", ");
  return { struck, surface, words };
}

/** What a tap on a thing meets: the part its `outline` (thingOutlines) belongs to, else what most of it is. */
export function thingTouched(thing: LayoutThing, outline?: number): Touched | undefined {
  const part = outline === undefined ? undefined : partFootprints(thing)[outline]?.part;
  const made = part && partMaterial(part);
  if (part && made) return touched(made.species, materialSurface(part.material), made.family, made.look?.response);
  const main = mainComponent(thing);
  return main && touched(main.species, materialSurface(main), undefined, main.response);
}

export function wallTouched(layout: RoomLayout): Touched | undefined {
  const finish = roomFinish(layout, "wall");
  return finish && touched(finish.name, finishSurface(layout, "wall"), undefined, finish.response);
}
