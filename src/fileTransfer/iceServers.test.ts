import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import type { GMCPClientFileTransfer } from '../gmcp/Client/FileTransfer';
import { createIceConfiguration } from './iceServers';

const STUN = { urls: ['stun:relay.example:3478'] };
const TURN = { urls: ['turn:relay.example:3478'], username: '9:5', credential: 'secret' };
const GOOGLE = { urls: 'stun:stun.l.google.com:19302' };

function fakeGmcp() {
  const listeners = new Set<(payload: unknown) => void>();
  return {
    listeners,
    answer: (payload: unknown) => { for (const listener of [...listeners]) listener(payload); },
    sendRelay: vi.fn(),
    on: vi.fn((_event: string, listener: (payload: unknown) => void) => {
      listeners.add(listener);
      return () => listeners.delete(listener);
    }),
  };
}

function setup() {
  const gmcp = fakeGmcp();
  return { gmcp, configuration: createIceConfiguration(gmcp as unknown as GMCPClientFileTransfer) };
}

describe('createIceConfiguration', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.spyOn(console, 'warn').mockImplementation(() => undefined);
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.restoreAllMocks();
  });

  it('uses the servers and login the server answers with', async () => {
    const { gmcp, configuration } = setup();

    const asked = configuration();
    gmcp.answer({ iceServers: [STUN, TURN], ttl: 600 });

    expect((await asked).iceServers).toEqual([STUN, TURN, GOOGLE]);
    expect(gmcp.sendRelay.mock.calls).toEqual([[{}]]);
    expect(gmcp.listeners.size).toBe(0);
  });

  it('asks once for links that start together', async () => {
    const { gmcp, configuration } = setup();

    const asked = [configuration(), configuration()];
    gmcp.answer({ iceServers: [TURN], ttl: 600 });
    await Promise.all(asked);

    expect(gmcp.sendRelay).toHaveBeenCalledTimes(1);
  });

  it('keeps a login for half its life and then asks again', async () => {
    const { gmcp, configuration } = setup();
    const asked = configuration();
    gmcp.answer({ iceServers: [TURN], ttl: 600 });
    await asked;

    vi.advanceTimersByTime(299_000);
    expect((await configuration()).iceServers).toEqual([TURN, GOOGLE]);
    expect(gmcp.sendRelay).toHaveBeenCalledTimes(1);

    vi.advanceTimersByTime(2_000);
    void configuration();
    expect(gmcp.sendRelay).toHaveBeenCalledTimes(2);
  });

  it('connects without a relay when no answer comes, and asks again next time', async () => {
    const { gmcp, configuration } = setup();

    const asked = configuration();
    vi.advanceTimersByTime(5_000);

    expect((await asked).iceServers).toEqual([GOOGLE]);
    expect(gmcp.listeners.size).toBe(0);
    void configuration();
    expect(gmcp.sendRelay).toHaveBeenCalledTimes(2);
  });

  it.each([
    ['nothing', null],
    ['no server list', { ttl: 600 }],
    ['no lifetime', { iceServers: [TURN] }],
    ['urls that are not strings', { iceServers: [{ urls: [5] }], ttl: 600 }],
    ['half a login', { iceServers: [{ urls: TURN.urls, username: '9:5' }], ttl: 600 }],
  ])('connects without a relay when the answer holds %s', async (_what, answer) => {
    const { gmcp, configuration } = setup();

    const asked = configuration();
    gmcp.answer(answer);

    expect((await asked).iceServers).toEqual([GOOGLE]);
  });
});
