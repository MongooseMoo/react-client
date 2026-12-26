// Draws a Room.Layout, or one thing's form parts, with the client's own 3D scene code and saves a picture from each
// fixed view: front, three-quarter, side, back and top. Headless: no window is ever shown.
//
//   node scripts/preview-layout.mjs <in.json> <outdir> [--close floor,<thing id>,...] [--time] [--gpu] [--plain]
//
// --close also writes a close look at each target (close-floor.png, close-<id>.png): the floor from 0.9 m, or one
// thing from about twice its size, to see surface detail. --time prints the mean milliseconds per frame of the
// three-quarter view and the close floor, with the surface detail and then without it. --gpu draws on this machine's graphics card
// (ANGLE on Direct3D 11) instead of the software renderer, still headless. --plain draws every picture
// without the surface detail, to compare.
//
// <in.json> is a Room.Layout as the game sends it, or one thing: {"size": [w, d, h], "form_parts": [...], ...}, its
// box in metres and any other keys of a Room.Layout thing (name, material, a person's kind and appearance). Writes
// <outdir>/<view>.png and prints, per thing, how many parts were sent and, when the client would not draw them, which
// part the decoder rejects and why (one such part drops the thing's whole list), and why any worn or held thing on a
// person or stand is not drawn, and how long the room's bounce light took to bake. Exits 1 then, or on any error; 2 on
// a wrong command line. See docs/room-layout.md, "Previewing forms".
import { mkdir, readFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from '@playwright/test';
import { createServer } from 'vite';

const args = process.argv.slice(2);
const flag = (name) => {
  const at = args.indexOf(name);
  if (at < 0) return undefined;
  const [, value] = args.splice(at, 2);
  return value;
};
const has = (name) => {
  const at = args.indexOf(name);
  if (at >= 0) args.splice(at, 1);
  return at >= 0;
};
const close = flag('--close')?.split(',').filter(Boolean) ?? [];
const time = has('--time');
const gpu = has('--gpu');
const plainFirst = has('--plain');
const [input, outdir] = args;
if (!input || !outdir || args.length > 2) {
  console.error('Usage: node scripts/preview-layout.mjs <in.json> <outdir> [--close floor,<thing id>,...] [--time] [--gpu] [--plain]');
  process.exit(2);
}
const VIEWS = ['front', 'three-quarter', 'side', 'back', 'top'];
const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
let layout;
try {
  layout = JSON.parse(await readFile(resolve(input), 'utf8'));
} catch (error) {
  console.error(`Could not read ${resolve(input)} as JSON: ${error.message}`);
  process.exit(1);
}
await mkdir(resolve(outdir), { recursive: true });

// Port 0: the system picks a free one (a fixed port may be in a range Windows reserves); vite reports the real one.
const server = await createServer({ root, logLevel: 'error', server: { host: '127.0.0.1', port: 0, hmr: false } });
await server.listen();
const browser = await chromium.launch({
  headless: true,
  args: gpu ? ['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist'] : ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'],
});
const problems = [];
try {
  const page = await (await browser.newContext({ viewport: { width: 960, height: 720 }, deviceScaleFactor: 1 })).newPage();
  page.on('pageerror', (error) => problems.push(`page error: ${error.message}`));
  page.on('console', (message) => { if (message.type() === 'error') problems.push(`console: ${message.text()}`); });
  await page.goto(`${server.resolvedUrls.local[0]}src/preview/layoutPreview.html`);
  await page.waitForFunction(() => window.preview !== undefined, undefined, { timeout: 60000 });
  const { things, bounce } = await page.evaluate((data) => window.preview.load(data), layout);
  for (const thing of things) {
    if (thing.problem) {
      console.log(`${thing.id} ${thing.name}: ${thing.parts} parts, NOT DRAWN: ${thing.problem}`);
      problems.push(`${thing.id} ${thing.name}: its parts are not drawn (${thing.problem})`);
    } else console.log(`${thing.id} ${thing.name}: ${thing.parts ? `${thing.parts} parts, ` : ''}drawn`);
    if (thing.geometry && !thing.problem) console.log(`  ${thing.geometry}`);
    for (const worn of thing.worn) {
      console.log(`${thing.id} ${thing.name}: ${worn}`);
      problems.push(`${thing.id} ${thing.name}: ${worn}`);
    }
  }
  console.log(`bounce light: ${bounce.probes} probes (${bounce.counts.join(' x ')}), ${bounce.passes} passes, baked in ${Math.round(bounce.elapsedMs)} ms (main thread ${Math.round(bounce.busyMs)} ms, longest callback ${Math.round(bounce.longestMs)} ms, worker compute ${Math.round(bounce.solveMs)} ms)`);
  if (plainFirst) await page.evaluate(() => window.preview.plain());
  const canvas = page.locator('canvas');
  for (const view of VIEWS) {
    await page.evaluate((name) => window.preview.view(name), view);
    const path = resolve(outdir, `${view}.png`);
    await canvas.screenshot({ path });
    console.log(path);
  }
  for (const target of close) {
    await page.evaluate((name) => window.preview.close(name), target);
    const path = resolve(outdir, `close-${target.replace(/[^A-Za-z0-9_-]/g, '')}.png`);
    await canvas.screenshot({ path });
    console.log(path);
  }
  if (time) {
    console.log(`renderer: ${await page.evaluate(() => {
      const gl = document.querySelector('canvas').getContext('webgl2');
      const info = gl.getExtension('WEBGL_debug_renderer_info');
      return info ? gl.getParameter(info.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER);
    })}`);
    // The whole room, and the floor filling the picture (every pixel drawn with detail).
    const views = [['three-quarter view', () => window.preview.view('three-quarter')], ['close floor', () => window.preview.close('floor')]];
    const timed = async () => {
      const ms = [];
      for (const [, show] of views) {
        await page.evaluate(show);
        ms.push(await page.evaluate(() => window.preview.time(60)));
      }
      return ms;
    };
    const detailed = await timed();
    const plain = await page.evaluate(() => window.preview.plain());
    const without = await timed();
    views.forEach(([name], i) => console.log(`frame time, ${name}: ${detailed[i].toFixed(2)} ms with surface detail, ${without[i].toFixed(2)} ms without (${plain} materials)`));
  }
} catch (error) {
  // The page's own message (a wrong input says what it needs), without the browser's call log.
  problems.push(String(error.message ?? error).split('\n')[0].replace(/^page\.evaluate: (Error: )?/, ''));
} finally {
  await browser.close();
  await server.close();
}
for (const problem of problems) console.error(problem);
process.exit(problems.length ? 1 : 0);
