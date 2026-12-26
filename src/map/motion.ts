import * as THREE from "three";
import type { ActionMotion, LayoutVector } from "../gmcp/Room";

/** A movement `t` seconds in; `ease` is how much of the way there it is from what is under it, 0 to 1. */
export interface MotionLayer { motion: ActionMotion; t: number; ease: number }

/**
 * Where a movement has a part `t` seconds in, from each key to the next and from the last to the first. It comes to
 * rest at each key, or with `flow` passes through it at the speed the keys either side of it give.
 */
export function partAt(keys: ActionMotion["parts"][number]["keys"], period: number, t: number, flow = false): LayoutVector {
  if (keys.length === 1 || period <= 0) return keys[0][1];
  const at = (t % period) / period;
  let next = keys.findIndex(([share]) => share > at);
  if (next < 0) next = keys.length;
  const [fromShare, from] = next ? keys[next - 1] : keys[keys.length - 1];
  const [toShare, to] = keys[next % keys.length];
  const span = (toShare - fromShare + 1) % 1 || 1;
  const u = ((at - fromShare + 1) % 1) / span;
  const s = THREE.MathUtils.smoothstep(u, 0, 1);
  const still = [0, 1, 2].map((i) => from[i] + (to[i] - from[i]) * s) as LayoutVector;
  if (!flow || keys.length < 3) return still;
  // A cubic Hermite curve: the resting one above, and each key's speed over the span.
  const [beforeShare, before] = keys[(next - 2 + 2 * keys.length) % keys.length];
  const [afterShare, after] = keys[(next + 1) % keys.length];
  const leave = span / (((toShare - beforeShare + 1) % 1) || 1);
  const arrive = span / (((afterShare - fromShare + 1) % 1) || 1);
  return still.map((value, i) => value + u * (1 - u) ** 2 * (to[i] - before[i]) * leave - u * u * (1 - u) * (after[i] - from[i]) * arrive) as LayoutVector;
}
