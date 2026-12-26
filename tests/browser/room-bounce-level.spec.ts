import { expect, test } from '@playwright/test';
import { resolve } from 'node:path';
import { build } from 'esbuild';

// Software WebGL, as the layout preview uses: headless Chromium has no GPU.
test.use({ launchOptions: { args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'] } });

test('the live Living Room floor centre gets its direct light plus the light that keeps bouncing off its walls', async ({ context }) => {
  // The room as Room.Layout sent it (MOO object 25828): a 600 lm bulb, a 218 lm television, drywall walls and ceiling of
  // reflectance 0.8136 and an oak floor of 0.3233. A 2 cm level white patch at the floor centre is drawn into a float
  // target after the probe grid's bake; its illuminance is pi x luminance / exposure. The reference is worked out
  // independently: each source's light on a level floor (`illuminanceAtCentre`) plus Sumpner's interreflection,
  // total flux x rho / (A (1 - rho)), rho the sent finishes' area-weighted reflectance and A the room's surface area.
  // Stopping the bake after two bounces drew 27.6 lux against 33.5; light that bounces more often went missing. Baked to
  // convergence (10 passes) it draws 32.4: Sumpner's figure is a room average that assumes the light spreads evenly,
  // where the grid sees the real furniture, so the two agree within a few per cent, not exactly.
  test.setTimeout(240000);
  const compiled = await build({ bundle: true, write: false, format: 'esm', platform: 'browser', outdir: 'room-bounce-bundle',
    stdin: { resolveDir: resolve('.'), loader: 'ts', contents: `
      import * as THREE from 'three';
      import { drawableLayout } from './src/gmcp/Room';
      import { placeThings } from './src/map/roomLayout';
      import { roomRenderer } from './src/map/roomRenderer';
      import { buildRoomScene } from './src/map/roomScene';
      import { lightRoom } from './src/map/roomBounce';
      import { illuminanceAtCentre, placedLights } from './src/map/lightUnits';
      import living from './src/map/roomLayout.measured-25828.sample.json';
      const { renderer } = roomRenderer();
      renderer.setPixelRatio(1);
      const layout = drawableLayout(living);
      const placed = placeThings(layout);
      const room = buildRoomScene({ layout, placed, youId: '' });
      const scene = new THREE.Scene();
      scene.add(room.root);
      const patch = new THREE.Mesh(new THREE.PlaneGeometry(0.02, 0.02), new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 1, metalness: 0 }));
      patch.position.set(0, 0, 0.002);
      room.root.add(patch);
      const light = lightRoom(room, layout);
      function readFloor() {
        const camera = new THREE.OrthographicCamera(-0.005, 0.005, 0.005, -0.005, 0.001, 0.05);
        camera.position.set(0, 0, 0.012);
        camera.up.set(0, 1, 0);
        camera.lookAt(0, 0, 0.002);
        const target = new THREE.WebGLRenderTarget(16, 16, { type: THREE.FloatType });
        renderer.shadowMap.needsUpdate = true;
        renderer.setRenderTarget(target);
        renderer.render(scene, camera);
        const px = new Float32Array(16 * 16 * 4);
        renderer.readRenderTargetPixels(target, 0, 0, 16, 16, px);
        let y = 0;
        for (let i = 0; i < 256; i++) y += 0.212639 * px[i * 4] + 0.7151687 * px[i * 4 + 1] + 0.0721923 * px[i * 4 + 2];
        const drawn = (Math.PI * y) / 256 / room.exposure;
        renderer.setRenderTarget(null);
        target.dispose();
        return drawn;
      }
      const first = readFloor();
      const programs = renderer.info.programs.length;
      renderer.info.autoReset = false;
      renderer.info.reset();
      light.bake().then(() => {
        const calls = renderer.info.render.calls;
        const drawn = readFloor();
        const addedPrograms = renderer.info.programs.length - programs;
        const glError = renderer.getContext().getError();
        const sources = placedLights(placed).filter((s) => s.light.on);
        const direct = sources.reduce((sum, s) => sum + illuminanceAtCentre(s.light, s.at), 0);
        const [w, d, h] = layout.size;
        const areas = { floor: w * d, ceiling: w * d, wall: 2 * (w + d) * h };
        let area = 0, reflected = 0;
        for (const slot of ['floor', 'ceiling', 'wall']) {
          area += areas[slot];
          reflected += areas[slot] * living.finishes[slot].reflectance;
        }
        const rho = reflected / area;
        const flux = sources.reduce((sum, s) => sum + s.light.lumens, 0);
        const bounce = (flux * rho) / (area * (1 - rho));
        globalThis.result = { first, drawn, direct, bounce, rho, calls, addedPrograms, glError };
        light.dispose();
      }, (error) => { globalThis.result = { error: String(error) }; });
    ` } });
  await context.route('**/room-bounce', route => route.fulfill({ contentType: 'text/html',
    body: '<!doctype html><script type="module" src="/room-bounce.js"></script>' }));
  const script = compiled.outputFiles.find(file => file.path.endsWith('.js'));
  await context.route('**/room-bounce.js', route => route.fulfill({ contentType: 'text/javascript', body: script!.text }));
  // This fixture uses esbuild without Vite's worker URL rewrite.
  const worker = await build({ entryPoints: ['src/map/roomLight.worker.ts'], bundle: true, write: false, format: 'esm', platform: 'browser' });
  await context.route('**/roomLight.worker.ts', route => route.fulfill({ contentType: 'text/javascript', body: worker.outputFiles[0].text }));
  await context.route('**/room_light.wasm', route => route.fulfill({ contentType: 'application/wasm', path: resolve('src/map/room_light.wasm') }));
  const page = await context.newPage();
  const errors: string[] = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto(`${process.env.PLAYWRIGHT_BASE_URL || 'http://localhost:5173'}/room-bounce`);
  await page.waitForFunction(() => (globalThis as { result?: unknown }).result !== undefined, undefined, { timeout: 220000 });
  const result = await page.evaluate(() => (globalThis as unknown as { result: { first: number; calls: number; addedPrograms: number; glError: number; drawn: number; direct: number; bounce: number; rho: number; error?: string } }).result);
  console.log('Living Room illuminance', result);
  expect(errors).toEqual([]);
  expect(result.error).toBeUndefined();
  expect(result.rho).toBeCloseTo(0.698, 2);
  expect(result.first).toBeGreaterThan(0);
  expect(result.drawn).toBeGreaterThan(result.first);
  expect(result.calls).toBe(0);
  expect(result.addedPrograms).toBe(0);
  expect(result.glError).toBe(0);
  // Within 6% of direct plus Sumpner.
  expect(Math.abs(result.drawn / (result.direct + result.bounce) - 1)).toBeLessThan(0.06);
});
