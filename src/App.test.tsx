import { act, cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

const {
  mockClient,
  mockCreateConfiguredClient,
  mockEnsurePushSubscription,
  mockHapticsRuntimes,
  mockPreferences,
  mockCopyOutputLine,
  mockReviewRecentOutputLine,
  mockSwitchToTab,
  mockIndexOfTab,
} = vi.hoisted(() => {
  const mockClient = {
    liveServer: true,
    setBrowserNotificationContext: vi.fn(),
    cancelSpeech: vi.fn(),
    connect: vi.fn(),
    connected: false,
    gmcp: {
      require: vi.fn(() => ({ on: vi.fn(() => () => {}) })),
      handlers: {},
      sessionReady: false,
    },
    onFileTransferOffer: vi.fn(() => () => {}),
    requestNotificationPermission: vi.fn(),
    sendCommand: vi.fn(),
    sendNotification: vi.fn(),
    shutdown: vi.fn(),
    pauseAllSounds: vi.fn(async () => {}),
    stopAllSounds: vi.fn(),
  };

  return {
    mockClient,
    mockCreateConfiguredClient: vi.fn(() => mockClient),
    mockEnsurePushSubscription: vi.fn(async () => {}),
    mockHapticsRuntimes: [] as Array<{
      dispose: ReturnType<typeof vi.fn>;
      emergencyStop: ReturnType<typeof vi.fn>;
      setEnabled: ReturnType<typeof vi.fn>;
    }>,
    mockPreferences: {
      general: { appBadge: true },
      haptics: { enabled: false },
      midi: { enabled: false },
      // useStatusKeys reads the buffer scheme on every keydown.
      keyboard: { navigationKeyScheme: 'jkli' },
    },
    mockCopyOutputLine: vi.fn(),
    mockReviewRecentOutputLine: vi.fn((n: number) => ({ id: n })),
    mockSwitchToTab: vi.fn(),
    // Room, Map, Inventory, as the sidebar orders them when all three show.
    mockIndexOfTab: vi.fn((id: string) => ['room-tab', 'map-tab', 'inventory-tab'].indexOf(id)),
  };
});

const { virtualMidiLoaded } = vi.hoisted(() => ({ virtualMidiLoaded: vi.fn() }));

vi.mock('./VirtualMidiService', () => {
  virtualMidiLoaded();
  return { virtualMidiService: { setPlaybackSource: vi.fn(() => () => {}), setAudioOutput: vi.fn(async () => {}), initialize: vi.fn(async () => true) } };
});

vi.mock('react-beforeunload', () => ({
  useBeforeunload: vi.fn(),
}));

vi.mock('./createConfiguredClient', () => ({
  createConfiguredClient: mockCreateConfiguredClient,
}));

vi.mock('./haptics/runtime', () => ({
  createHapticsRuntime: vi.fn(() => {
    const runtime = {
      dispose: vi.fn(async () => {}),
      emergencyStop: vi.fn(),
      setEnabled: vi.fn(),
    };
    mockHapticsRuntimes.push(runtime);
    return runtime;
  }),
}));

vi.mock('./stores/preferencesStore', () => {
  const usePreferences = () => mockPreferences;
  usePreferences.getState = () => mockPreferences;
  usePreferences.subscribe = () => () => {};
  return { usePreferences };
});

vi.mock('./hooks/useChannelHistory', () => ({
  useChannelHistory: () => ({ clearAllBuffers: vi.fn() }),
}));

vi.mock('./browserNotifications', async () => ({
  ...await vi.importActual<typeof import('./browserNotifications')>('./browserNotifications'),
  enrollBrowserNotifications: mockEnsurePushSubscription,
}));

vi.mock('./components/input', () => ({
  default: ({ inputRef }: { inputRef: React.Ref<HTMLTextAreaElement> }) => <textarea ref={inputRef} aria-label="Command" />,
}));

vi.mock('./components/output', async () => {
  const ReactModule = await vi.importActual<typeof import('react')>('react');
  return {
    default: ReactModule.forwardRef((props: { onShowHoldingList?: (list: 'things' | 'people' | 'inventory') => void }, ref) => {
      ReactModule.useImperativeHandle(ref, () => ({
        copyOutputLine: mockCopyOutputLine,
        reviewRecentOutputLine: mockReviewRecentOutputLine,
      }));
      // Stands in for a bound name in the transcript whose thing was found in that list.
      return <div data-testid="output">
        {(['things', 'people', 'inventory'] as const).map((list) => (
          <button key={list} type="button" onClick={() => props.onShowHoldingList?.(list)}>Bound name in {list}</button>
        ))}
      </div>;
    }),
  };
});

vi.mock('./components/PreferencesDialog', async () => {
  const ReactModule = await vi.importActual<typeof import('react')>('react');
  return {
    default: ReactModule.forwardRef((_props, ref) => {
      ReactModule.useImperativeHandle(ref, () => ({ open: vi.fn() }));
      return null;
    }),
  };
});

vi.mock('./components/AutoLogDialog', async () => {
  const ReactModule = await vi.importActual<typeof import('react')>('react');
  return {
    default: ReactModule.forwardRef((_props, ref) => {
      ReactModule.useImperativeHandle(ref, () => ({ open: vi.fn() }));
      return null;
    }),
  };
});

vi.mock('./components/sidebar', async () => {
  const ReactModule = await vi.importActual<typeof import('react')>('react');
  const { TabShownContext } = await vi.importActual<typeof import('./components/tabs')>('./components/tabs');
  return {
    default: ReactModule.forwardRef((props: { collapsed: boolean; onToggleCollapse: () => void }, ref) => {
      ReactModule.useImperativeHandle(ref, () => ({ switchToTab: mockSwitchToTab, hasTab: () => true, indexOfTab: mockIndexOfTab }));
      // data-shown: what the app tells the sidebar about whether it is showing.
      return <button type="button" data-shown={String(ReactModule.useContext(TabShownContext))} onClick={props.onToggleCollapse}>{props.collapsed ? 'Expand' : 'Collapse'}</button>;
    }),
  };
});

vi.mock('./components/statusbar', () => ({
  default: () => <div data-testid="statusbar" />,
}));

vi.mock('./components/toolbar', () => ({
  default: ({ onToggleSidebar }: { onToggleSidebar: () => void }) => <button type="button" onClick={onToggleSidebar}>Toggle sidebar</button>,
}));

vi.mock('./components/WasmHost', () => ({
  default: () => null,
}));

vi.mock('./components/WasmGuest', () => ({
  default: () => null,
}));

vi.mock('./components/HostPanel', () => ({
  default: () => null,
}));

vi.mock('./logging/AutoLogService', () => ({
  autoLogService: {
    configureSession: vi.fn(),
    endSession: vi.fn(async () => {}),
    flush: vi.fn(async () => {}),
    startSession: vi.fn(async () => {}),
  },
  createAutoLogSessionDraft: vi.fn(() => ({})),
}));

import App from './App';
import { useConnectionStore } from './stores/connectionStore';

describe('App haptics backend lifecycle', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mockHapticsRuntimes.length = 0;
    mockPreferences.haptics.enabled = false;
    mockPreferences.midi.enabled = false;
    mockClient.gmcp.sessionReady = false;
    useConnectionStore.getState().reset();
    window.history.replaceState({}, '', '/');
  });

  afterEach(() => {
    vi.useRealTimers();
    cleanup();
  });

  it('does not load the MIDI synth at startup when MIDI is on', async () => {
    mockPreferences.midi.enabled = true;
    render(<App />);
    await act(async () => { await new Promise((resolve) => setTimeout(resolve, 20)); });
    expect(virtualMidiLoaded).not.toHaveBeenCalled();
  });

  it('loads haptics only after enabling and disposes its runtime on cleanup', async () => {
    const view = render(<App />);

    expect(mockHapticsRuntimes).toHaveLength(0);
    mockPreferences.haptics.enabled = true;
    view.rerender(<App />);

    await waitFor(() => {
      expect(mockHapticsRuntimes).toHaveLength(1);
    });

    const runtime = mockHapticsRuntimes[0];
    expect(runtime.setEnabled).toHaveBeenCalledWith(true);

    view.unmount();

    expect(runtime.dispose).toHaveBeenCalledOnce();
  });

  it('reenrolls on scoped token confirmation rather than a shared readiness flag', async () => {
    let confirm = () => {};
    mockClient.gmcp.require.mockReturnValue({ on: vi.fn((_type: string, listener: () => void) => { confirm = listener; return () => {}; }) });
    const view = render(<App />);

    await waitFor(() => {
      expect(mockHapticsRuntimes).toHaveLength(1);
    });
    expect(mockEnsurePushSubscription).toHaveBeenCalledTimes(1);

    act(() => {
      useConnectionStore.getState().setSessionReady(true);
    });

    expect(mockEnsurePushSubscription).toHaveBeenCalledTimes(1);
    act(() => confirm());
    expect(mockEnsurePushSubscription).toHaveBeenCalledTimes(2);
    act(() => confirm());
    expect(mockEnsurePushSubscription).toHaveBeenCalledTimes(3);
    expect(mockClient.requestNotificationPermission).not.toHaveBeenCalled();

    view.unmount();
  });

  it('handles app keyboard shortcuts from one keydown path', async () => {
    render(<App />);

    await waitFor(() => {
      expect(mockHapticsRuntimes).toHaveLength(1);
    });

    fireEvent.keyDown(document, { key: 'Control' });
    expect(mockClient.cancelSpeech).toHaveBeenCalledOnce();

    fireEvent.keyDown(document, { key: 'Escape' });
    expect(mockClient.pauseAllSounds).toHaveBeenCalledOnce();
    expect(mockClient.stopAllSounds).not.toHaveBeenCalled();
    expect(mockHapticsRuntimes[0].emergencyStop).toHaveBeenCalledOnce();

    fireEvent.keyDown(document, { ctrlKey: true, key: '1' });
    expect(mockReviewRecentOutputLine).toHaveBeenCalledWith(1);
    expect(mockSwitchToTab).not.toHaveBeenCalled();

    fireEvent.keyDown(document, { ctrlKey: true, key: '0' });
    expect(mockReviewRecentOutputLine).toHaveBeenCalledWith(10);

    fireEvent.keyDown(document, { ctrlKey: true, key: '1' });
    expect(mockCopyOutputLine).not.toHaveBeenCalled();

    fireEvent.keyDown(document, { ctrlKey: true, key: '1' });
    expect(mockCopyOutputLine).toHaveBeenCalledWith({ id: 1 });
    // The second press does not look the line up again.
    expect(mockReviewRecentOutputLine).toHaveBeenCalledTimes(3);

    fireEvent.keyDown(document, { ctrlKey: true, key: '1', shiftKey: true });
    expect(mockSwitchToTab).toHaveBeenCalledWith(0);
  });

  it('does not copy output when the repeated Ctrl+number press is too late', async () => {
    render(<App />);

    await waitFor(() => {
      expect(mockHapticsRuntimes).toHaveLength(1);
    });

    vi.useFakeTimers();
    vi.setSystemTime(new Date(0));
    fireEvent.keyDown(document, { ctrlKey: true, key: '1' });

    vi.advanceTimersByTime(501);
    fireEvent.keyDown(document, { ctrlKey: true, key: '1' });

    expect(mockCopyOutputLine).not.toHaveBeenCalled();
  });

  it('focuses Command when the client becomes ready and reveals hidden/collapsed shortcut destinations', async () => {
    render(<App />);
    await waitFor(() => expect(screen.getByRole('textbox', { name: 'Command' })).toHaveFocus());
    fireEvent.click(screen.getByRole('button', { name: 'Collapse' }));
    fireEvent.keyDown(document, { ctrlKey: true, shiftKey: true, key: '#', code: 'Digit3' });
    await waitFor(() => expect(screen.getByRole('button', { name: 'Collapse' })).toBeVisible());
    expect(mockSwitchToTab).toHaveBeenCalledWith(2);
    fireEvent.click(screen.getByRole('button', { name: 'Toggle sidebar' }));
    expect(document.querySelector('aside')).toHaveAttribute('hidden');
    fireEvent.keyDown(document, { ctrlKey: true, shiftKey: true, key: '#', code: 'Digit3' });
    await waitFor(() => expect(document.querySelector('aside')).not.toHaveAttribute('hidden'));
    expect(mockSwitchToTab).toHaveBeenLastCalledWith(2);
  });

  it('shows the sidebar and lands in the list that holds a bound name\'s thing', async () => {
    render(<App />);
    await waitFor(() => expect(screen.getByRole('textbox', { name: 'Command' })).toHaveFocus());
    const aside = document.querySelector('aside') as HTMLElement;
    // From a hidden sidebar: the Room tab's People list.
    fireEvent.click(screen.getByRole('button', { name: 'Toggle sidebar' }));
    expect(aside).toHaveAttribute('hidden');
    fireEvent.click(screen.getByRole('button', { name: 'Bound name in people' }));
    await waitFor(() => expect(aside).not.toHaveAttribute('hidden'));
    expect(mockSwitchToTab).toHaveBeenLastCalledWith(0, 'room-players-list');
    // From a collapsed sidebar: the Room tab's Things list.
    fireEvent.click(screen.getByRole('button', { name: 'Collapse' }));
    fireEvent.click(screen.getByRole('button', { name: 'Bound name in things' }));
    await waitFor(() => expect(screen.getByRole('button', { name: 'Collapse' })).toBeVisible());
    expect(mockSwitchToTab).toHaveBeenLastCalledWith(0, 'room-contents-list');
    // Something carried is in the Inventory tab's list.
    fireEvent.click(screen.getByRole('button', { name: 'Bound name in inventory' }));
    await waitFor(() => expect(mockSwitchToTab).toHaveBeenLastCalledWith(2, 'inventory-listbox'));
    expect(mockSwitchToTab).toHaveBeenCalledTimes(3);
    expect(mockClient.sendCommand).not.toHaveBeenCalled();
  });

  it('leaves the sidebar as it is when the tab holding the list is not offered', async () => {
    mockIndexOfTab.mockReturnValueOnce(-1);
    render(<App />);
    await waitFor(() => expect(screen.getByRole('textbox', { name: 'Command' })).toHaveFocus());
    fireEvent.click(screen.getByRole('button', { name: 'Toggle sidebar' }));
    fireEvent.click(screen.getByRole('button', { name: 'Bound name in things' }));
    await act(async () => { await Promise.resolve(); });
    expect(document.querySelector('aside')).toHaveAttribute('hidden');
    expect(mockSwitchToTab).not.toHaveBeenCalled();
  });

  it('never signs in from username and password in the page address', async () => {
    // The address bar, history, bookmarks and server logs would all keep the password.
    window.history.replaceState({}, '', '/?username=someone&password=secret');
    render(<App />);
    await waitFor(() => expect(screen.getByRole('textbox', { name: 'Command' })).toHaveFocus());
    vi.useFakeTimers();
    act(() => useConnectionStore.getState().setConnected(true));
    act(() => { vi.advanceTimersByTime(5000); });
    expect(mockClient.sendCommand).not.toHaveBeenCalled();
  });

  it('signs in as a guest once from ?guest in the page address', async () => {
    window.history.replaceState({}, '', '/?guest');
    render(<App />);
    await waitFor(() => expect(screen.getByRole('textbox', { name: 'Command' })).toHaveFocus());
    expect(mockClient.sendCommand).not.toHaveBeenCalled();
    act(() => useConnectionStore.getState().setConnected(true));
    expect(mockClient.sendCommand).toHaveBeenCalledOnce();
    expect(mockClient.sendCommand).toHaveBeenCalledWith('guest');
    act(() => useConnectionStore.getState().setConnected(false));
    act(() => useConnectionStore.getState().setConnected(true));
    expect(mockClient.sendCommand).toHaveBeenCalledOnce();
  });

  it('tells the sidebar it is not showing while the sidebar is hidden, so nothing in it keeps drawing', async () => {
    render(<App />);
    await waitFor(() => expect(screen.getByRole('textbox', { name: 'Command' })).toHaveFocus());
    const aside = document.querySelector('aside') as HTMLElement;
    const told = () => aside.querySelector('button')?.getAttribute('data-shown');
    await waitFor(() => expect(aside).not.toHaveAttribute('hidden'));
    expect(told()).toBe('true');
    fireEvent.click(screen.getByRole('button', { name: 'Toggle sidebar' }));
    expect(aside).toHaveAttribute('hidden');
    expect(told()).toBe('false');
    fireEvent.click(screen.getByRole('button', { name: 'Toggle sidebar' }));
    expect(told()).toBe('true');
  });
});
