import { it } from "vitest";
import * as THREE from "three";
import { framedParams } from "../map/mooFrames.fixture";
import { figureParts } from "../map/figureMesh";
it("debug", () => {
  const p = framedParams({ skin: { hex: "#292420" }, hair: { length_cm: 3, texture: "straight", hex: "#1b1612" } }, { height: 1.75, base: "#888888" });
  const headR = p.headHeight / 2, headZ = p.height - headR;
  const cap = figureParts(p).find((x) => x.name === "cap")!;
  const pos = cap.geometry.getAttribute("position") as THREE.BufferAttribute;
  const shade = cap.shade as Float32Array;
  const front = [...Array(pos.count).keys()].filter((i) => pos.getY(i) > headR * 0.55 && Math.abs(pos.getX(i)) < headR * 0.5);
  const rim = Math.min(...front.map((i) => pos.getZ(i)));
  console.log("rim", (rim - headZ) / headR, "maxz", (Math.max(...front.map((i) => pos.getZ(i))) - headZ) / headR, "n", front.length);
  console.log(front.map((i) => [((pos.getZ(i) - headZ) / headR).toFixed(2), (pos.getY(i) / headR).toFixed(2), shade[i].toFixed(2)].join(" ")).sort().join(" | "));
});
