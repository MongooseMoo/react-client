import type { GMCPClientFileTransfer } from '../gmcp/Client/FileTransfer';

/** How long to wait for the server before connecting without a relay. */
const ANSWER_MS = 5000;

const PUBLIC_STUN: RTCIceServer = { urls: 'stun:stun.l.google.com:19302' };

function configuration(servers: RTCIceServer[]): RTCConfiguration {
  return {
    iceServers: [...servers, PUBLIC_STUN],
    iceTransportPolicy: 'all',
    bundlePolicy: 'max-bundle',
    rtcpMuxPolicy: 'require',
  };
}

interface RelayAnswer {
  servers: RTCIceServer[];
  ttl: number;
}

/**
 * Asks the server which STUN and TURN servers to use, and with what login, over
 * `Client.FileTransfer.Relay`. The client names no relay of its own, so the relay can
 * move without a client release.
 *
 * An answer is used again for the first half of its login's life. When none comes, the
 * connection is made without a relay, and the server is asked again for the next one.
 */
export function createIceConfiguration(gmcp: GMCPClientFileTransfer): () => Promise<RTCConfiguration> {
  let answer: { servers: RTCIceServer[]; useUntil: number } | undefined;
  let asking: Promise<RTCConfiguration> | undefined;

  const ask = async (): Promise<RTCConfiguration> => {
    try {
      const { servers, ttl } = await requestRelay(gmcp);
      answer = { servers, useUntil: Date.now() + (ttl * 1000) / 2 };
      return configuration(servers);
    } catch (error) {
      console.warn('[fileTransfer] Connecting without a relay:', error);
      return configuration([]);
    } finally {
      asking = undefined;
    }
  };

  return () => {
    if (answer && Date.now() < answer.useUntil) return Promise.resolve(configuration(answer.servers));
    asking ??= ask();
    return asking;
  };
}

function requestRelay(gmcp: GMCPClientFileTransfer): Promise<RelayAnswer> {
  return new Promise((resolve, reject) => {
    const finish = (settle: () => void) => {
      clearTimeout(timer);
      stop();
      settle();
    };
    const stop = gmcp.on('relay', (payload) => {
      finish(() => {
        try {
          resolve(readRelay(payload));
        } catch (error) {
          reject(error);
        }
      });
    });
    const timer = setTimeout(
      () => finish(() => reject(new Error('the server named no relay'))),
      ANSWER_MS,
    );
    gmcp.sendRelay({});
  });
}

function readRelay(payload: unknown): RelayAnswer {
  const { iceServers, ttl } = (payload ?? {}) as Record<string, unknown>;
  if (!Array.isArray(iceServers)) throw new Error('iceServers is not a list');
  if (typeof ttl !== 'number' || !(ttl > 0)) throw new Error('ttl is not a positive number');
  return { servers: iceServers.map(readServer), ttl };
}

function readServer(value: unknown): RTCIceServer {
  const { urls, username, credential } = (value ?? {}) as Record<string, unknown>;
  if (!Array.isArray(urls) || !urls.every((url) => typeof url === 'string')) {
    throw new Error('urls is not a list of strings');
  }
  if (username === undefined && credential === undefined) return { urls };
  if (typeof username !== 'string' || typeof credential !== 'string') {
    throw new Error('a relay login is not a pair of strings');
  }
  return { urls, username, credential };
}
