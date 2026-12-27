import { expect, test } from '@playwright/test';
import { resolve } from 'node:path';
import { build } from 'esbuild';

test('native room semantics survive physical updates without acoustic membership or focus changes', async ({ context }) => {
  // The Room tab imports stylesheets, so the bundle needs an output folder to name them in; nothing is written.
  const compiled = await build({ bundle: true, write: false, format: 'esm', platform: 'browser', outdir: 'room-semantics-bundle',
    stdin: { resolveDir: resolve('.'), loader: 'tsx', contents: `
      import { createElement } from 'react';
      import { createRoot } from 'react-dom/client';
      import RoomInfoDisplay from './src/components/RoomInfoDisplay';
      import { GMCPRoom } from './src/gmcp/Room';
      import { GMCPClientSpatial } from './src/gmcp/Client/Spatial';
      import { livingRoomLayout } from './src/map/roomLayout.fixture';
      const client = { gmcp: { send() {}, handlers: {} }, media: { sceneChanged() {} }, sendCommand() {} };
      const room = new GMCPRoom(client);
      const spatial = new GMCPClientSpatial(client);
      const layout = livingRoomLayout();
      layout.room_lifetime = 'room-fixture';
      layout.finishes = { floor: { name: 'oak' }, wall: { name: 'drywall' } };
      layout.things = layout.things.map(t => ({ ...t, lifetime: 'body-fixture' }));
      const seat = layout.things.find(t => t.id === '#2');
      seat.relation = { kind: 'on', target: '#1', text: 'on coffee table' };
      seat.state = { opened: false, mode: 'offline' };
      room.receive('Layout', layout);
      createRoot(document.getElementById('root')).render(createElement(RoomInfoDisplay, { client }));
      globalThis.fixture = { room, spatial, seat, layout };
    ` } });
  await context.route('**/room-semantics', route => route.fulfill({ contentType: 'text/html',
    body: '<!doctype html><button id="focus">Keep focus</button><div id="root"></div><script type="module" src="/room-semantics.js"></script>' }));
  const script = compiled.outputFiles.find(file => file.path.endsWith('.js'));
  await context.route('**/room-semantics.js', route => route.fulfill({ contentType: 'text/javascript', body: script!.text }));
  const page = await context.newPage();
  await page.goto(`${process.env.PLAYWRIGHT_BASE_URL || 'http://localhost:5173'}/room-semantics`);
  const things = page.getByRole('listbox', { name: 'Things' });
  await expect(things).toContainText('on coffee table, faces south, closed, offline');
  await expect(page.getByText('oak', { exact: true })).toBeVisible();
  await page.locator('#focus').focus();
  await page.evaluate(() => {
    const { room, spatial, seat, layout } = globalThis.fixture;
    spatial.receive('EntityEnter', { entity: { id: '#unseen', position: [0, 0, 0], name: 'Hidden newcomer' } });
    spatial.receive('EntityLeave', { entityId: seat.id });
    const moved = { id: seat.id, lifetime: seat.lifetime,
      pose: { ...seat.pose, centre_m: [0, 0, 0.45], body_quaternion: [0, 0, 0, 1] },
      shapes: [{ box: [[-1, 1], [-0.45, 0.45], [0, 0.9]] }],
      front: { axis: [0, -1, 0], yaw: Math.PI, direction: 'north' } };
    room.receive('LayoutUpdate', { num: layout.num, room_lifetime: layout.room_lifetime, bodies: [moved] });
    room.receive('LayoutUpdate', { num: layout.num, room_lifetime: 'retired-room', bodies: [{ ...moved, front: { ...moved.front, direction: 'west' } }] });
  });
  await expect(things).toContainText('faces north, closed, offline');
  await expect(things).not.toContainText('on coffee table');
  await expect(things).not.toContainText('Hidden newcomer');
  await expect(page.locator('#focus')).toBeFocused();
  await expect(page.locator('[aria-live]')).toHaveCount(0);
});

async function startInteractFixture(page: import('@playwright/test').Page, items: { id: string; name: string; verbs?: string[][] }[]) {
  await page.routeWebSocket(/.*/, () => {});
  await page.goto(process.env.PLAYWRIGHT_BASE_URL ?? 'http://localhost:5173');
  await page.waitForFunction(() => !!window.mudClient);
  await page.evaluate(items => {
    const client = window.mudClient;
    client.gmcp.handlers.Char.receiveRegisteredMessage('Name', { uuid: 'explorer', name: '#101', fullname: 'Explorer' });
    client.gmcp.handlers['Char.Items'].handleList({ location: 'inv', items });
    client.autosay = true;
    window.sent = [];
    client.send = (line: string) => window.sent.push(line);
  }, items);
}

test('Room views without WebGL 2 explain the missing 3D views and keep Plan usable', async ({ page }) => {
  await page.addInitScript(() => {
    HTMLCanvasElement.prototype.getContext = new Proxy(HTMLCanvasElement.prototype.getContext, {
      apply(getContext, canvas, args) {
        return args[0] === 'webgl2' ? null : Reflect.apply(getContext, canvas, args);
      },
    });
  });
  const errors: string[] = [];
  page.on('pageerror', error => errors.push(error.message));
  await startInteractFixture(page, []);
  await page.evaluate(() => {
    const room = window.mudClient.gmcp.handlers.Room;
    room.handleInfo({ num: 1, name: 'Study', area: 'Home', exits: {} });
    room.receiveRegisteredMessage('Layout', { num: 1, size: [6, 6, 3], exits: [], things: [] });
  });
  await page.locator('#room-tab').click();
  for (const name of ['Dollhouse', 'Your eyes']) {
    await page.getByRole('radio', { name, exact: true }).check();
    await expect(page.locator('.room-layout [role=status]')).toContainText('WebGL 2');
  }
  await page.getByRole('radio', { name: 'Plan', exact: true }).check();
  await expect(page.locator('.room-layout-svg')).toBeVisible();
  expect(errors).toEqual([]);
});

test('Interact explores a desk, acts on a key and returns to the selected draft', async ({ page }) => {
  await startInteractFixture(page, [{ id: '#3', name: 'lamp' }]);
  await page.evaluate(() => {
    window.mudClient.gmcp.handlers.Room.handleInfo({ num: 1, name: 'Study', area: 'Home', exits: { west: 2 } });
  });
  const drawer = (opened: boolean) => page.evaluate(opened => {
    const box = { shape: 'box', center: [0, 0, 0], size: [1, 1, 1] };
    window.mudClient.gmcp.handlers.Room.receiveRegisteredMessage('Layout', {
      num: 1, size: [6, 6, 3], exits: [], things: [{
        id: '#15', lifetime: 'desk-life', name: 'desk', kind: 'object', fixed: true, mounted: false,
        shapes: [{ box: [[-0.5, 0.5], [2, 3], [0, 1]] }],
        form_parts: [
          { ...box, role: 'top', label: 'writing surface' },
          { ...box, fitting: { id: '#16', name: 'top drawer', lifetime: 'drawer-life', opened,
            command: opened ? 'close #16' : 'open #16',
            contents: opened ? [{ id: '#17', lifetime: 'key-life', name: 'brass key', command: 'get #17 from #16' }] : [],
          } },
        ],
      }],
    });
  }, opened);
  await drawer(false);
  await page.locator('#room-tab').click();
  const input = page.getByRole('textbox', { name: 'Command', exact: true });
  await input.fill('give half');
  await input.evaluate((el: HTMLTextAreaElement) => el.setSelectionRange(2, 6, 'backward'));
  const press = async (key: string, expected: RegExp) => {
    await page.keyboard.press(key);
    await expect(page.locator('.interact-message')).toContainText(expected);
    const announcements = page.getByRole('log').and(page.locator('[aria-live="assertive"]'));
    await expect(announcements).toContainText(expected);
    expect(await announcements.ariaSnapshot()).toMatch(expected);
    await expect(input).toBeFocused();
  };
  await press('Alt+Backquote', /Interact mode on/);
  await press('d', /desk/);
  await expect(page.getByRole('option', { name: /^desk/, selected: true })).toBeVisible();
  await expect(page.locator('.rl-selected[data-id="#15"]')).toHaveCount(1);
  await press('Space', /north wall/);
  await press('ArrowRight', /writing surface/);
  await page.keyboard.press('Enter');
  await press('Tab', /top drawer, closed/);
  await page.keyboard.press('Enter');
  await drawer(true);
  await expect(page.locator('.interact-message')).toContainText('top drawer, open');
  await press('ArrowRight', /brass key/);
  await page.keyboard.press('Enter');
  await drawer(false);
  await expect(page.locator('.interact-message')).toContainText('top drawer closed');
  await page.keyboard.press('Enter');
  await press('ArrowLeft', /desk/);
  await page.keyboard.press('Escape');
  await expect(input).toBeFocused();
  await expect(input).toHaveValue('give half');
  expect(await input.evaluate((el: HTMLTextAreaElement) =>
    [el.selectionStart, el.selectionEnd, el.selectionDirection])).toEqual([2, 6, 'backward']);
  expect(await page.evaluate(() => window.sent)).toEqual(['look top on #15\r\n', 'open #16\r\n', 'get #17 from #16\r\n']);
});

test('Interact edits an inventory action separately from the original command', async ({ page }) => {
  await startInteractFixture(page, [{ id: '#7', name: 'lamp', verbs: [['give', '#7', 'to', '<anything>']] }]);
  const input = page.locator('#command-input');
  await input.fill('original draft');
  await input.evaluate((el: HTMLTextAreaElement) => el.setSelectionRange(1, 5, 'backward'));
  await page.keyboard.press('Alt+Backquote');
  const edit = async () => {
    await page.keyboard.press('ArrowDown');
    await expect(page.locator('.interact-message')).toContainText('Give lamp to');
    await page.keyboard.press('Enter');
    await expect(input).toHaveValue('give #7 to ');
    await input.pressSequentially('Pat');
  };
  await edit();
  await page.keyboard.press('Escape');
  await expect(input).toHaveValue('original draft');
  await edit();
  await page.keyboard.press('Enter');
  await page.keyboard.press('Escape');
  await expect(input).toHaveValue('original draft');
  await expect(input).toBeFocused();
  await expect.poll(() => input.evaluate((el: HTMLTextAreaElement) =>
    [el.selectionStart, el.selectionEnd, el.selectionDirection])).toEqual([1, 5, 'backward']);
  expect(await page.evaluate(() => window.sent)).toEqual(['give #7 to Pat\r\n']);
});
