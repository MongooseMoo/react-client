import { toHalfFloat } from "three/src/extras/DataUtils.js";

// One job per worker. A replaced room can interrupt even a synchronous WASM call by terminating it.
export interface LightingInput {
  header: Float32Array;
  probes: Float32Array;
  lights: Float32Array;
  meshes: { surface: Float32Array; positions: Float32Array; indices?: Uint16Array | Uint32Array | Uint8Array }[];
}

interface Solver extends WebAssembly.Exports {
  memory: WebAssembly.Memory;
  prepare(length: number): number;
  compute(): number;
}

async function solve({ header, probes, lights, meshes }: LightingInput) {
  const response = await fetch(new URL("./room_light.wasm", import.meta.url));
  if (!response.ok) throw new Error(`Room lighting WASM returned ${response.status}`);
  const { instance } = await WebAssembly.instantiate(await response.arrayBuffer());
  const solver = instance.exports as Solver;
  const blocks = [header, probes, lights, ...meshes.flatMap(m => m.indices ? [m.surface, m.positions, m.indices] : [m.surface, m.positions])];
  const length = blocks.reduce((n, a) => n + a.length, 0);
  const input = solver.prepare(length);
  const stream = new Float32Array(solver.memory.buffer, input, length);
  let offset = 0;
  for (const block of blocks) {
    stream.set(block, offset);
    offset += block.length;
  }
  const start = performance.now();
  const output = solver.compute();
  // Both exports can grow memory. Take a fresh view and transfer only the RGB coefficients.
  const moments = new Float32Array(solver.memory.buffer, output, probes.length * 9).slice();
  // Mip-major RGB in WASM, RGBA16F in the renderer. Convert here to keep
  // the main-thread upload to a single typed-array copy.
  let pixels = 0;
  for (let w = header[8]; w >= 8; w >>= 1) pixels += 6 * w * w;
  const rgb = new Float32Array(solver.memory.buffer, output + moments.byteLength, pixels * 3);
  const cube = new Uint16Array(pixels * 4);
  for (let i = 0; i < pixels; i++) {
    for (let j = 0; j < 3; j++) cube[4 * i + j] = toHalfFloat(Math.min(65504, rgb[3 * i + j]));
    cube[4 * i + 3] = 0x3c00;
  }
  self.postMessage({ moments, cube, solveMs: performance.now() - start }, { transfer: [moments.buffer, cube.buffer] });
}

self.onmessage = (event: MessageEvent<LightingInput>) => {
  void solve(event.data).catch(error => self.postMessage({ error: String(error) }));
};
