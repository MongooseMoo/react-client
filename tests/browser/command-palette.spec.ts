import { expect, test } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.routeWebSocket(/.*/, () => {});
  await page.goto(process.env.PLAYWRIGHT_BASE_URL ?? 'http://localhost:5173');
  await page.waitForFunction(() => !!window.mudClient);
  await page.evaluate(() => window.mudClient.gmcp.handlers.Char.receiveRegisteredMessage('Name', {
    uuid: 'palette-player', name: '#101', fullname: 'Palette player',
  }));
  await expect(page.locator('#command-input')).toBeFocused();
});

test('search and cancel preserve the draft, selection and playback', async ({ page }) => {
  const command = page.locator('#command-input');
  await command.fill('first\nsecond');
  await command.evaluate((el: HTMLTextAreaElement) => el.setSelectionRange(2, 7, 'backward'));
  await page.keyboard.press('Control+Shift+P');
  const search = page.getByRole('combobox', { name: 'Find an action or setting' });
  await expect(search).toBeFocused();
  await expect(page.getByRole('option', { name: /^Select buffer 1 / })).toHaveCount(1);
  await expect(page.getByRole('option', { name: /^Select buffer 2 / })).toHaveCount(0);
  await search.fill('volume');
  const selected = page.getByRole('option', { selected: true });
  await expect(selected).toContainText('Volume');
  await expect(page.locator('#preferences-speech-tab')).toBeAttached();
  await expect(page.locator('#action-count')).toHaveText(/\d+ results/);
  await search.press('ArrowDown');
  await expect(selected).toContainText('Speech');
  await expect(search).toHaveAttribute('aria-activedescendant', (await selected.getAttribute('id'))!);
  await search.fill('nothing-has-this-name');
  await expect(page.locator('#action-count')).toHaveText('No results');
  await expect(search).not.toHaveAttribute('aria-activedescendant');
  await search.press('Enter');
  await expect(search).toBeFocused();
  await search.press('Escape');
  await expect(command).toBeFocused();
  await expect(command).toHaveValue('first\nsecond');
  expect(await command.evaluate((el: HTMLTextAreaElement) =>
    [el.selectionStart, el.selectionEnd, el.selectionDirection])).toEqual([2, 7, 'backward']);
  await expect(page.getByRole('button', { name: 'Pause sounds' })).toBeVisible();

  const opener = page.getByRole('button', { name: 'Command palette' });
  await opener.click();
  await search.fill('volume');
  await search.press('Enter');
  await expect(page.getByRole('slider', { name: 'Volume', exact: true })).toBeFocused();
  await opener.click();
  await search.fill('head tracking');
  await expect(selected).toContainText(/Head tracking/);
  await search.press('Enter');
  await expect(page.getByRole('group', { name: 'Head tracking' }).locator(':focus')).toHaveCount(1);
});

test('live sidebar order and shortcuts agree with Keyboard help and unnumbered Tasks opens', async ({ page }) => {
  const search = page.locator('#action-search');
  await page.keyboard.press('Control+Shift+P');
  await search.fill('files');
  const files = page.getByRole('option', { name: /^Files/ });
  await expect(files).toContainText('Ctrl+Shift+4');
  await page.evaluate(() => {
    const handlers = window.mudClient.gmcp.handlers;
    handlers.Room.handleInfo({ num: 1, name: 'Fixture room', area: 'Fixture', exits: {} });
    handlers['Char.Items'].handleList({ location: 'inv', items: [] });
    handlers['Client.Tasks'].receiveRegisteredMessage('List', { now: 1, total: 1, groups: [
      { key: 'timer', label: 'Test timer', owner: '#101', kind: 'once', count: 1, next: 10 },
    ] });
  });
  await expect(files).toContainText('Ctrl+Shift+7');
  await search.press('Escape');
  await page.keyboard.press('Control+Shift+7');
  await expect(page.locator('#files-tab')).toHaveAttribute('aria-selected', 'true');
  await page.getByRole('button', { name: 'Preferences', exact: true }).click();
  const prefs = page.getByRole('dialog', { name: 'Preferences' });
  for (const feature of ['MIDI', 'Haptics']) {
    await prefs.getByRole('tab', { name: feature }).click();
    const checkbox = prefs.getByRole('checkbox', { name: 'Enable ' + feature });
    await checkbox.uncheck();
    await expect(page.locator('#' + feature.toLowerCase() + '-tab')).toHaveCount(0);
    await checkbox.check();
  }
  await prefs.getByRole('tab', { name: 'Keyboard' }).click();
  await prefs.getByText('Keyboard shortcuts').click();
  await expect(prefs.getByText('Files — Ctrl+Shift+7')).toBeVisible();
  await expect(prefs.getByText('Tasks — No shortcut')).toBeVisible();
  await prefs.getByRole('button', { name: 'Close', exact: true }).click();
  await expect(prefs).toBeHidden();
  await page.getByRole('button', { name: 'Collapse sidebar' }).click();
  await page.keyboard.press('Control+Shift+P');
  await search.fill('tasks');
  await expect(page.getByRole('option', { name: /^Tasks/ })).not.toContainText('Ctrl+Shift');
  await search.press('Enter');
  await expect(page.locator('#tasks-tab')).toHaveAttribute('aria-selected', 'true');
  await expect(page.locator('#tasks-tab-panel')).toBeVisible();
  await page.getByRole('button', { name: /Test timer/ }).click();
  await page.evaluate(() => window.mudClient.gmcp.handlers['Client.Tasks'].receiveRegisteredMessage('Group', {
    key: 'timer', now: 1, tasks: [{ id: 12, label: 'Timer', kind: 'once', owner: '#101', start: 10 }],
  }));
  await page.keyboard.press('Control+Shift+P');
  await search.fill('kill task 12');
  await expect(page.getByRole('option', { selected: true })).toContainText('Kill task 12');
  await search.press('Enter');
  await expect(page.getByRole('button', { name: 'Confirm: kill task 12' })).toBeVisible();
});

test('server actions follow mode, precedence, remaps and removal, and stage drafts like physical keys', async ({ page }) => {
  await page.evaluate(() => {
    const keys = window.mudClient.gmcp.handlers['Client.Keystrokes'];
    keys.handleLayer({ id: 'helm', label: 'Helm', bindings: [
      { key: 'p', modifiers: [], label: 'Plot course', command: 'plot %*', autosend: false },
      { key: 's', modifiers: ['ctrl'], label: 'Steer', command: 'steer', autosend: false },
      { key: 'w', modifiers: ['ctrl'], label: 'Warp', command: 'warp' },
    ] });
    keys.handleLayer({ id: 'radio', label: 'Radio', bindings: [
      { key: 's', modifiers: ['ctrl'], label: 'Scan', command: 'scan', autosend: false },
    ] });
  });
  const command = page.locator('#command-input');
  await command.fill('north');
  await page.keyboard.press('Control+Shift+P');
  const search = page.locator('#action-search');
  await expect(page.getByRole('option', { name: /^Scan Ctrl\+S/ })).toHaveCount(1);
  await expect(page.getByRole('option', { name: /^(Steer|Plot course|Warp)/ })).toHaveCount(0);
  await page.evaluate(() => window.mudClient.gmcp.handlers['Client.Keystrokes'].handleRemoveLayer({ id: 'radio' }));
  await expect(page.getByRole('option', { name: /^Steer Ctrl\+S/ })).toHaveCount(1);
  await search.fill('change key for steer');
  await expect(page.getByRole('option', { selected: true })).toContainText('Change key for Steer');
  await search.press('Enter');
  const change = page.getByRole('button', { name: /Change key for Steer/ });
  await expect(change).toBeFocused();
  await change.press('Enter');
  await page.keyboard.press('Control+j');
  await page.getByRole('tab', { name: 'Keyboard' }).click();
  await page.getByText('Keyboard shortcuts').click();
  await expect(page.getByText('Steer — Ctrl+J')).toBeVisible();
  await page.getByRole('button', { name: 'Close', exact: true }).click();
  await expect(page.getByRole('dialog', { name: 'Preferences' })).toBeHidden();
  await command.focus();
  await expect(command).toBeFocused();
  await page.keyboard.press('Control+j');
  await expect(command).toHaveValue('steer');
  await page.keyboard.press('Alt+Shift+h');
  await page.keyboard.press('Control+Shift+P');
  await expect(page.getByRole('option', { name: /^Steer Ctrl\+J/ })).toHaveCount(1);
  await search.fill('plot course');
  await expect(page.getByRole('option', { selected: true })).toContainText('Plot course');
  await search.press('Enter');
  await expect(command).toBeFocused();
  await expect(command).toHaveValue('plot steer');
  await page.keyboard.press('Control+Shift+P');
  await expect(page.getByRole('option', { name: /^Plot course/ })).toHaveCount(0);
});
