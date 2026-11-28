import { expect, test } from '@playwright/test';
import { resolve } from 'node:path';
import { build } from 'esbuild';

// Software WebGL, as the layout preview uses: headless Chromium has no GPU.
test.use({ launchOptions: { args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'] } });

test('the live Living Room is stored within half-float range, its bare-bulb ceiling fitting drawn white', async ({ context }) => {
  // The room as Room.Layout sent it (MOO object 25828), with its ceiling fitting (MOO object 47253): 600 lm, radius 0,
  // so it glows at about 152,000 cd/m^2, past the 65504 the views' half-float picture holds (roomPost.ts). Drawn into a
  // float target from below the fitting, the stored values must stay inside half-float range (pre-exposure).
  const compiled = await build({ bundle: true, write: false, format: 'esm', platform: 'browser', outdir: 'room-exposure-bundle',
    stdin: { resolveDir: resolve('.'), loader: 'ts', contents: `
      import * as THREE from 'three';
      import { drawableLayout } from './src/gmcp/Room';
      import { placeThings } from './src/map/roomLayout';
      import { roomRenderer } from './src/map/roomRenderer';
      import { buildRoomScene } from './src/map/roomScene';
      import living from './src/map/roomLayout.measured-25828.sample.json';
      const { renderer } = roomRenderer();
      renderer.setPixelRatio(1);
      const layout = drawableLayout(living);
      const room = buildRoomScene({ layout, placed: placeThings(layout), youId: '#2784' });
      const scene = new THREE.Scene();
      scene.add(room.root);
      renderer.shadowMap.needsUpdate = true;
      const size = 64;
      const camera = new THREE.PerspectiveCamera(70, 1, 0.05, 50);
      camera.position.set(0, -1.5, 1.6);
      camera.up.set(0, 0, 1);
      camera.lookAt(0.15, 0.15, 2.34);
      const target = new THREE.WebGLRenderTarget(size, size, { type: THREE.FloatType });
      renderer.setRenderTarget(target);
      renderer.render(scene, camera);
      const pixels = new Float32Array(size * size * 4);
      renderer.readRenderTargetPixels(target, 0, 0, size, size, pixels);
      let max = 0, finite = true, brightest = 0, at = 0;
      for (let i = 0; i < pixels.length; i += 4) {
        for (let c = 0; c < 3; c++) {
          finite &&= Number.isFinite(pixels[i + c]);
          max = Math.max(max, pixels[i + c]);
        }
        const y = 0.212639 * pixels[i] + 0.7151687 * pixels[i + 1] + 0.0721923 * pixels[i + 2];
        if (y > brightest) { brightest = y; at = i; }
      }
      globalThis.result = { max, finite, brightest, rgb: [pixels[at], pixels[at + 1], pixels[at + 2]], exposure: room.exposure };
    ` } });
  await context.route('**/room-exposure', route => route.fulfill({ contentType: 'text/html',
    body: '<!doctype html><script type="module" src="/room-exposure.js"></script>' }));
  const script = compiled.outputFiles.find(file => file.path.endsWith('.js'));
  await context.route('**/room-exposure.js', route => route.fulfill({ contentType: 'text/javascript', body: script!.text }));
  const page = await context.newPage();
  const errors: string[] = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto(`${process.env.PLAYWRIGHT_BASE_URL || 'http://localhost:5173'}/room-exposure`);
  await page.waitForFunction(() => (globalThis as { result?: unknown }).result !== undefined, undefined, { timeout: 60000 });
  const result = await page.evaluate(() => (globalThis as unknown as { result: { max: number; finite: boolean; brightest: number; rgb: number[]; exposure: number } }).result);
  expect(errors).toEqual([]);
  expect(result.finite).toBe(true);
  expect(result.max).toBeLessThanOrEqual(65504);
  // The brightest pixel is the fitting at its real luminance (a 1 cm ball of 600 lm: 600 / (4 pi 0.01^2 pi) cd/m^2)
  // times the room's exposure, every channel far past display white (1), so tone mapping draws it white.
  const bulb = 600 / (4 * Math.PI * 0.01 * 0.01 * Math.PI);
  expect(result.brightest / result.exposure / bulb).toBeCloseTo(1, 2);
  expect(Math.min(...result.rgb)).toBeGreaterThan(16);
});

test('a sunlit metal hatch stores its sun highlight within half-float range', async ({ context }) => {
  // A 1.26 m durasteel hatch (response metal, MOO material record) in a room the sun reaches (60,000 lux). Seen from
  // above, the sun's highlight on it is about 190,000 cd/m^2; stored unexposed it overflowed the half-float picture and
  // the frame drew black. Pre-exposed it stays in range.
  const compiled = await build({ bundle: true, write: false, format: 'esm', platform: 'browser', outdir: 'room-exposure-bundle',
    stdin: { resolveDir: resolve('.'), loader: 'ts', contents: `
      import * as THREE from 'three';
      import { drawableLayout } from './src/gmcp/Room';
      import { placeThings } from './src/map/roomLayout';
      import { roomRenderer } from './src/map/roomRenderer';
      import { buildRoomScene } from './src/map/roomScene';
      import hatch from './src/map/roomLayout.sunlit-hatch.sample.json';
      const { renderer } = roomRenderer();
      renderer.setPixelRatio(1);
      const layout = drawableLayout(hatch);
      const room = buildRoomScene({ layout, placed: placeThings(layout), youId: '' });
      const scene = new THREE.Scene();
      scene.add(room.root);
      for (const wall of Object.values(room.walls)) wall.visible = false;
      room.ceiling.visible = false;
      renderer.shadowMap.needsUpdate = true;
      const size = 128;
      const camera = new THREE.PerspectiveCamera(35, 1, 0.01, 100);
      camera.position.set(0, 0, 4.5);
      camera.up.set(0, 1, 0);
      camera.lookAt(0, 0, 0.7);
      const target = new THREE.WebGLRenderTarget(size, size, { type: THREE.FloatType });
      renderer.setRenderTarget(target);
      renderer.render(scene, camera);
      const pixels = new Float32Array(size * size * 4);
      renderer.readRenderTargetPixels(target, 0, 0, size, size, pixels);
      let max = 0, finite = true;
      for (let i = 0; i < pixels.length; i += 4) for (let c = 0; c < 3; c++) {
        finite &&= Number.isFinite(pixels[i + c]);
        max = Math.max(max, pixels[i + c]);
      }
      globalThis.result = { max, finite, exposure: room.exposure };
    ` } });
  await context.route('**/sunlit-hatch', route => route.fulfill({ contentType: 'text/html',
    body: '<!doctype html><script type="module" src="/sunlit-hatch.js"></script>' }));
  const script = compiled.outputFiles.find(file => file.path.endsWith('.js'));
  await context.route('**/sunlit-hatch.js', route => route.fulfill({ contentType: 'text/javascript', body: script!.text }));
  const page = await context.newPage();
  const errors: string[] = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto(`${process.env.PLAYWRIGHT_BASE_URL || 'http://localhost:5173'}/sunlit-hatch`);
  await page.waitForFunction(() => (globalThis as { result?: unknown }).result !== undefined, undefined, { timeout: 60000 });
  const result = await page.evaluate(() => (globalThis as unknown as { result: { max: number; finite: boolean; exposure: number } }).result);
  expect(errors).toEqual([]);
  expect(result.finite).toBe(true);
  expect(result.max).toBeLessThanOrEqual(65504);
  // The highlight is there and bright, far past display white: about 190,000 cd/m^2 times the exposure.
  expect(result.max / result.exposure).toBeGreaterThan(65504);
});
