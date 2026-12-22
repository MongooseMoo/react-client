import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { eventKey, matchesEvent } from "./keystrokeChords";
import { PALETTE_CHORD, PAUSE_READING_CHORD, SEARCH_HISTORY_CHORD } from "./reservedShortcuts";
import { GONE, toggleReading } from "./review";
import { announce } from "@react-aria/live-announcer";
import { useReviewStore } from "./stores/reviewStore";
import CommandPalette from "./components/CommandPalette";
import ReplayDialog from "./components/ReplayDialog";
import { ChannelBuffers } from "./components/clientActions";
import { useBeforeunload } from "react-beforeunload";
import "./App.css";
import { HOLDING_LISTS, type HoldingList } from "./boundNames";
import type MudClient from "./client";
import AutoLogDialog, {
  type AutoLogDialogRef,
} from "./components/AutoLogDialog";
import { useFileTransferNotifications } from "./components/FileTransfer/useFileTransferNotifications";
import HostPanel from "./components/HostPanel";
import CommandInput from "./components/input";
import { tellFailure } from "./failures";
import HistoryDialog from "./components/HistoryDialog";
import OutputWindow, { type OutputLine } from "./components/output";
import PreferencesDialog, {
  type PreferencesDialogRef,
} from "./components/PreferencesDialog";
import LinkPickerDialog from "./components/LinkPickerDialog";
import MenuPrompt from "./components/MenuPrompt";
import Sidebar, { clampSidebarWidth, type SidebarRef } from "./components/sidebar";
import { TabShownContext } from "./components/tabs";
import Statusbar from "./components/statusbar";
import Toolbar from "./components/toolbar";
import UpdateNotice from "./components/UpdateNotice";
import WasmGuest from "./components/WasmGuest";
import type { WasmHostState } from "./components/WasmHost";
import WasmHost from "./components/WasmHost";
import { createConfiguredClient } from "./createConfiguredClient";
import type { GMCPMessageRoomInfo } from "./gmcp/Room";
import type { HapticsRuntime } from "./haptics/runtime";
import { useChannelHistory } from "./hooks/useChannelHistory";
import { useHeadTracking } from "./hooks/useHeadTracking";
import { useStatusKeys } from "./hooks/useStatusKeys";
import {
  autoLogService,
  createAutoLogSessionDraft,
} from "./logging/AutoLogService";
import {
  loadStoredValue,
  saveStoredValue,
  type LocalStorageSchema,
} from "./persistence";
import { usePreferences } from "./stores/preferencesStore";
import { useRoomStore } from "./stores/roomStore";
import { useConnectionStore } from "./stores/connectionStore";
import { useInputStore } from "./stores/inputStore";
import { useMenuStore } from "./stores/menuStore";
import { useKeystrokesStore } from "./stores/keystrokesStore";
import { useOutputStore } from "./stores/outputStore";
import { usePersonalDataStore } from './stores/personalDataStore';
import { stripMudAnsiTags } from "./stripMudAnsiTags";
import { enrollBrowserNotifications, useBrowserNotifications } from './browserNotifications';
import BrowserSessions from './components/BrowserSessions';
import { canUseGameConnection, useBrowserPolicy } from './browserPolicy';
import { watchAppBadge } from './launch/appBadge';
import LaunchDatabaseDialog from './launch/LaunchDatabaseDialog';
import LaunchModeDialog from './launch/LaunchModeDialog';
import { startLaunchHandling } from './launch/launchHandling';
import { useLaunchStore } from './launch/launchStore';
import { noteCommandSent } from './launch/placeLaunchText';

const WINDOW_TITLE = "Mongoose Client";
const DOUBLE_PRESS_WINDOW_MS = 500;

// User-chosen sidebar width in px; absent until the user first resizes.
const sidebarWidthSchema: LocalStorageSchema<number> = {
  key: "sidebarWidth",
  version: 1,
  migrate: (data) =>
    typeof data === "number" && Number.isFinite(data) ? data : undefined,
};

function loadSidebarWidth(): number | null {
  const stored = loadStoredValue<number | null>(sidebarWidthSchema, null);
  return stored === null ? null : clampSidebarWidth(stored);
}

function setWindowSubtitle(subtitle?: string) {
  document.title = subtitle ? `${WINDOW_TITLE} - ${subtitle}` : WINDOW_TITLE;
}

function getRoomSubtitle(roomInfo: GMCPMessageRoomInfo): string | undefined {
  // Strip before composing: a field that is nothing but markup has to read as
  // empty here, or it drags an orphaned separator into the title.
  const area = roomInfo.area ? stripMudAnsiTags(roomInfo.area) : "";
  const name = roomInfo.name ? stripMudAnsiTags(roomInfo.name) : "";

  if (area && name) {
    return `${area}: ${name}`;
  }

  return name || area || undefined;
}

function getShortcutDigit(event: KeyboardEvent): number | null {
  // eventKey reads Shift+1 and unshifted AZERTY digits as their digit.
  const key = eventKey(event);
  return /^[0-9]$/.test(key) ? Number(key) : null;
}

function getOutputReviewLineNumber(event: KeyboardEvent): number | null {
  if (!event.ctrlKey || event.shiftKey || event.altKey || event.metaKey) {
    return null;
  }

  const digit = getShortcutDigit(event);
  if (digit === null) {
    return null;
  }

  return digit === 0 ? 10 : digit;
}

function getSidebarShortcutIndex(event: KeyboardEvent): number | null {
  if (!event.ctrlKey || !event.shiftKey || event.altKey || event.metaKey) {
    return null;
  }

  const digit = getShortcutDigit(event);
  if (digit === null) {
    return null;
  }

  return (digit === 0 ? 10 : digit) - 1;
}

function App() {
  const browserPolicy = useBrowserPolicy();
  usePersonalDataStore();
  const browserPaused = !canUseGameConnection();
  const [client, setClient] = useState<MudClient | null>(null);
  const [showSidebar, setShowSidebar] = useState<boolean>(false);
  const [searching, setSearching] = useState(false);
  const [replaying, setReplaying] = useState(false);
  const closeReplay = useCallback(() => setReplaying(false), []);
  const [sidebarCollapsed, setSidebarCollapsed] = useState<boolean>(false);
  /** The tab to show and focus; `elementId` names the element of its panel to focus instead of the first control. */
  const [sidebarFocusRequest, setSidebarFocusRequest] = useState<{ index: number; elementId?: string } | null>(null);
  const [sidebarWidth, setSidebarWidth] = useState<number | null>(loadSidebarWidth);

  // Persist the user-chosen sidebar width, debounced so drags don't
  // write localStorage on every pointer move
  useEffect(() => {
    if (sidebarWidth === null) return;
    const timer = window.setTimeout(
      () => saveStoredValue(sidebarWidthSchema, sidebarWidth),
      250,
    );
    return () => window.clearTimeout(timer);
  }, [sidebarWidth]);
  const [hostState, setHostState] = useState<WasmHostState>({
    roomId: null,
    guestCount: 0,
  });
  const channels = useChannelHistory();
  const { clearAllBuffers, linkPickerLinks, closeLinkPicker, bufferOrder, currentBufferIndex } = channels;
  const [searchingHistory, setSearchingHistory] = useState(false);
  const owner = usePersonalDataStore((state) => state.owner);
  // The matches on show belong to the player who opened the search.
  useEffect(() => () => setSearchingHistory(false), [owner]);
  useStatusKeys();
  const outRef = React.useRef<OutputWindow | null>(null);
  const inRef = React.useRef<HTMLTextAreaElement | null>(null);
  const prefsDialogRef = React.useRef<PreferencesDialogRef | null>(null);
  const autoLogDialogRef = React.useRef<AutoLogDialogRef | null>(null);
  useEffect(() => {
    if (!browserPaused) return;
    setSearching(false);
    setSearchingHistory(false);
    prefsDialogRef.current?.close();
    autoLogDialogRef.current?.close();
    const frame = requestAnimationFrame(() => {
      document.querySelector<HTMLElement>('.browser-sessions > summary')?.focus();
    });
    return () => cancelAnimationFrame(frame);
  }, [browserPaused]);
  const sidebarRef = React.useRef<SidebarRef | null>(null);
  const guestLoginSent = useRef(false);
  const lastOutputReviewShortcut = useRef<{
    lineNumber: number;
    time: number;
    line?: OutputLine;
  } | null>(null);

  const clientInitialized = useRef(false);
  const hapticsRuntimeRef = useRef<HapticsRuntime | null>(null);
  const hapticsEnabled = usePreferences((state) => state.haptics.enabled);
  const connected = useConnectionStore((state) => state.connected);
  useFileTransferNotifications(client);
  useHeadTracking(client?.media);

  const saveLog = () => {
    if (outRef.current) {
      outRef.current.saveLog();
    }
  };

  const clearLog = () => {
    if (outRef.current) {
      outRef.current.clearLog();
    }
    clearAllBuffers();
  };

  const copyLog = () => {
    if (outRef.current) {
      outRef.current.copyLog();
    }
  };

  const handleAppKeyDown = useCallback(
    (event: KeyboardEvent) => {
      if (!client) {
        return;
      }

      if (event.key === "Control") {
        client.cancelSpeech();
      }

      // Escape cancels the current menu or command edit without pausing sounds.
      if (event.key === "Escape" && !(event.target instanceof Element &&
        event.target.closest(".menu-prompt, .command-dialog, #command-input[data-completing]"))) {
        void client.pauseAllSounds().catch(() => {
          useOutputStore.getState().addError(new Error('Could not pause sounds. Try again.'));
        });
        hapticsRuntimeRef.current?.emergencyStop();
      }

      if (browserPaused) return;

      if (!event.isComposing && matchesEvent(PAUSE_READING_CHORD, event)) {
        event.preventDefault();
        if (!event.repeat) toggleReading(client);
        return;
      }

      const palette = matchesEvent(PALETTE_CHORD, event);
      if (!event.isComposing && (palette || matchesEvent(SEARCH_HISTORY_CHORD, event)) &&
          !document.querySelector('dialog[open], [role="dialog"][aria-modal="true"]')) {
        event.preventDefault();
        if (!event.repeat) (palette ? setSearching : setSearchingHistory)(true);
        return;
      }

      const outputReviewLineNumber = getOutputReviewLineNumber(event);
      if (outputReviewLineNumber !== null) {
        event.preventDefault();
        const now = Date.now();
        const last = lastOutputReviewShortcut.current;
        const isDoublePress = last?.lineNumber === outputReviewLineNumber && now - last.time < DOUBLE_PRESS_WINDOW_MS;
        // The second press copies the line the first one read, whatever has come since.
        const line = isDoublePress && last.line ? last.line : outRef.current?.reviewRecentOutputLine(outputReviewLineNumber);
        lastOutputReviewShortcut.current = { lineNumber: outputReviewLineNumber, time: now, line };
        if (isDoublePress && line) void outRef.current?.copyOutputLine(line);
        return;
      }

      const targetIndex = getSidebarShortcutIndex(event);
      if (targetIndex !== null && sidebarRef.current?.hasTab(targetIndex)) {
        if (!(event.target instanceof Element && event.target.closest('dialog[open], [role="dialog"][aria-modal="true"]'))) {
          event.preventDefault();
          setShowSidebar(true);
          setSidebarCollapsed(false);
          setSidebarFocusRequest({ index: targetIndex });
        }
      }
    },
    [client, browserPaused],
  );

  const bookmarkReviewed = () => {
    const { reviewed } = useReviewStore.getState();
    if (!reviewed) return;
    const marked = reviewed.kind === "line" ? outRef.current?.toggleBookmark(reviewed.id) : channels.toggleMessageBookmark(reviewed);
    announce(marked === undefined ? GONE : marked ? "Bookmarked" : "Bookmark removed", "assertive");
  };

  // Links, shares and opened files that launched or reached this window.
  useEffect(() => {
    startLaunchHandling();
    return watchAppBadge();
  }, []);

  // Shared files wait in the Files tab; bring it up for them.
  const filesRequest = useLaunchStore((state) => state.filesRequest);
  useEffect(() => {
    if (!filesRequest || !client) return;
    const index = sidebarRef.current?.indexOfTab('files-tab') ?? -1;
    if (index < 0) return;
    setShowSidebar(true);
    setSidebarCollapsed(false);
    setSidebarFocusRequest({ index });
  }, [filesRequest, client]);

  // An app's sign-in code waits in the Apps tab; bring it up for it.
  const appsRequest = useLaunchStore((state) => state.appsRequest);
  useEffect(() => {
    if (!appsRequest || !client) return;
    const index = sidebarRef.current?.indexOfTab('apps-tab') ?? -1;
    if (index < 0) return;
    setShowSidebar(true);
    setSidebarCollapsed(false);
    setSidebarFocusRequest({ index });
  }, [appsRequest, client]);

  // A bound name activated in the transcript: its thing is selected; land in the list that holds it.
  const showHoldingList = useCallback((list: HoldingList) => {
    const { tabId, listId } = HOLDING_LISTS[list];
    const index = sidebarRef.current?.indexOfTab(tabId) ?? -1;
    if (index < 0) return;
    setShowSidebar(true);
    setSidebarCollapsed(false);
    setSidebarFocusRequest({ index, elementId: listId });
  }, []);

  useLayoutEffect(() => {
    if (sidebarFocusRequest && showSidebar && !sidebarCollapsed) {
      const { index, elementId } = sidebarFocusRequest;
      if (elementId) sidebarRef.current?.switchToTab(index, elementId);
      else sidebarRef.current?.switchToTab(index);
      setSidebarFocusRequest(null);
    }
  }, [sidebarFocusRequest, showSidebar, sidebarCollapsed]);

  // are we on mobile?
  const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);

  // Determine mode from URL params (available to both effect and JSX)
  const urlModeParams = React.useMemo(() => {
    const params = new URLSearchParams(window.location.search);
    const mode = params.get("mode");
    const dbUrl = params.get("db");
    const roomParam = params.get("room");
    const isHostMode = mode === "host";
    const isJoinMode = mode === "join";
    const isLocalMode =
      mode === "local" || (dbUrl !== null && !isHostMode && !isJoinMode);
    return { mode, dbUrl, roomParam, isHostMode, isJoinMode, isLocalMode };
  }, []);

  const isWasmMode = urlModeParams.isLocalMode || urlModeParams.isHostMode;
  const isGuestMode = urlModeParams.isJoinMode;
  const isDefaultMode = !isWasmMode && !isGuestMode;

  // Callback for WASM components to deliver their client
  const handleClientReady = useCallback(
    (newClient: MudClient) => {
      setClient(newClient);
      setShowSidebar(!isMobile);
      window.mudClient = newClient;
    },
    [isMobile],
  );

  // Default telnet mode: create client and connect via WebSocket
  useEffect(() => {
    if (!isDefaultMode) return;
    if (clientInitialized.current) return;
    clientInitialized.current = true;

    const newClient = createConfiguredClient();
    newClient.connect();

    setClient(newClient);
    setShowSidebar(!isMobile);
    window.mudClient = newClient;
  }, [isDefaultMode, isMobile]);

  // Mark clientInitialized when WASM/guest components deliver a client
  useEffect(() => {
    if (client && !clientInitialized.current) {
      clientInitialized.current = true;
    }
  }, [client]);

  useEffect(() => {
    if (!client) {
      autoLogService.configureSession(null);
      return;
    }

    const configureAutologSession = () => {
      const { owner, visitor, policyReady } = usePersonalDataStore.getState();
      autoLogService.configureSession(owner && policyReady && !visitor
        ? { ...createAutoLogSessionDraft(document.title || WINDOW_TITLE), owner: { ...owner } }
        : null);
    };
    const startAutologSession = () => {
      configureAutologSession();
      autoLogService.startSession().catch((error) => {
        console.error("Failed to start autolog session:", error);
      });
    };
    const endAutologSession = () => {
      autoLogService.endSession().catch((error) => {
        console.error("Failed to end autolog session:", error);
      });
    };

    configureAutologSession();
    const unsubscribeOwner = usePersonalDataStore.subscribe(() => { startAutologSession(); });
    if (connected) {
      startAutologSession();
    } else {
      endAutologSession();
    }

    return () => {
      unsubscribeOwner();
      autoLogService.endSession().catch((error) => {
        console.error("Failed to end autolog session during cleanup:", error);
      });
      autoLogService.configureSession(null);
    };
  }, [client, connected]);

  useEffect(() => {
    if (!client?.liveServer) return;
    const auth = client.gmcp.require('Auth.Autologin');
    const enroll = () => { void enrollBrowserNotifications(client); };
    const unsubscribeToken = auth.on('sessionToken', enroll);
    const unsubscribeContext = useBrowserNotifications.subscribe((state) => client.setBrowserNotificationContext(state.context));
    const unsubscribeOwner = usePersonalDataStore.subscribe((state) => {
      const current = useBrowserNotifications.getState().context;
      if (state.visitor || !state.owner || state.owner.playerUuid !== current?.recipient.playerUuid) {
        useBrowserNotifications.setState({ context: undefined, busy: false, error: '' });
      }
    });
    const unsubscribePolicy = useBrowserPolicy.subscribe((state, previous) => {
      if (state.ready && state.policy.phase === 'owner' && previous.policy.phase !== 'owner') enroll();
    });
    enroll();
    return () => { unsubscribeToken(); unsubscribeContext(); unsubscribeOwner(); unsubscribePolicy(); client.setBrowserNotificationContext(undefined); };
  }, [client]);

  // `?guest` in the page address signs in as a guest, as typing `guest` at the
  // login prompt does. It carries no secret; the client never reads a username
  // or password from the address. Once per page load.
  useEffect(() => {
    if (!client || !connected || guestLoginSent.current) return;
    if (!new URLSearchParams(window.location.search).has("guest")) return;
    guestLoginSent.current = true;
    client.sendCommand("guest");
  }, [client, connected]);

  // Common client setup: notifications, auto-login, MIDI, haptics, focus handlers
  useEffect(() => {
    if (!client) return;

    // on focus, focus the input
    const handleFocus = () => {
      inRef.current?.focus();
    };
    document.addEventListener("focus", handleFocus);

    return () => {
      document.removeEventListener("focus", handleFocus);
    };
  }, [client]);

  useEffect(() => {
    document.addEventListener("keydown", handleAppKeyDown, true);
    return () => {
      document.removeEventListener("keydown", handleAppKeyDown, true);
    };
  }, [handleAppKeyDown]);

  // Window subtitle tracks the current room from the room store. On disconnect
  // the client resets the store, which clears roomInfo and so clears the subtitle.
  const roomInfo = useRoomStore((state) => state.roomInfo);
  useEffect(() => {
    if (browserPaused) { document.title = 'Mongoose Client – paused'; return; }
    if (!client) {
      setWindowSubtitle();
      return;
    }
    setWindowSubtitle(roomInfo ? getRoomSubtitle(roomInfo) : undefined);
    return () => {
      setWindowSubtitle();
    };
  }, [client, roomInfo, browserPaused]);

  useEffect(() => {
    if (!client || !hapticsEnabled) return;
    let cancelled = false;
    let runtime: HapticsRuntime | undefined;
    import('./haptics/runtime').then(({ createHapticsRuntime }) => {
      if (cancelled) return;
      runtime = createHapticsRuntime();
      hapticsRuntimeRef.current = runtime;
      runtime.setEnabled(true);
    }).catch((error) => {
      console.error('Failed to initialize haptics runtime:', error);
      tellFailure('Haptics could not start. Turn them off and on in Preferences to try again.');
    });
    return () => {
      cancelled = true;
      if (!runtime) return;
      if (hapticsRuntimeRef.current === runtime) hapticsRuntimeRef.current = null;
      runtime.emergencyStop();
      void runtime.dispose().catch((error) => {
        console.error('Failed to dispose haptics runtime:', error);
      });
    };
  }, [client, hapticsEnabled]);

  const handleCommand = useCallback(
    (text: string) => {
      noteCommandSent();
      if (!client) return "refused" as const;
      // An action the player finished in the command box is a command, not something to say.
      const action = useKeystrokesStore.getState().resumeOnSend || useInputStore.getState().finishing;
      return action ? client.sendCommand(text) : client.sendInput(text);
    },
    [client],
  );

  const focusInput = useCallback(() => {
    inRef.current?.focus();
  }, []);

  const menu = useMenuStore((s) => s.menu);
  const answerMenu = useCallback(
    (line: string) => {
      useMenuStore.getState().clear();
      noteCommandSent();
      client?.sendCommand(line);
    },
    [client],
  );

  // The input is hidden while a menu shows; give it focus back when the menu goes.
  const menuWasOpen = useRef(false);
  useEffect(() => {
    if (menuWasOpen.current && !menu) focusInput();
    menuWasOpen.current = !!menu;
  }, [menu, focusInput]);

  useBeforeunload((event) => {
    if (client) {
      client.shutdown();
    }
    autoLogService.flush().catch((error) => {
      console.error("Failed to flush autolog entries before unload:", error);
    });
    // Best-effort checkpoint on tab close
    const wasmWorker = (window as any).wasmWorker;
    if (wasmWorker) {
      wasmWorker.postMessage({ type: "save" });
    }
  });

  useEffect(() => {
    inRef.current?.focus();
  }, [client]);

  // --- Render ---
  // The WASM/guest components are always in the tree (when active) to avoid
  // remounting. They show their own UI (upload/join dialog) when client is not
  // yet ready, and render HostPanel (or null) once booted.

  return (
    <>
      {client && <BrowserSessions client={client} />}
      {browserPaused && <p role="status">{browserPolicy.policy.phase === 'visitor'
        ? 'This game window is paused while someone else uses this browser.'
        : 'Saved game data is paused. Use Browser sessions to resume after signing in.'}</p>}
      {/* Mode components — always mounted in stable tree position */}
      {isWasmMode && (
        <WasmHost
          key="wasm-host"
          dbUrl={urlModeParams.dbUrl}
          isHostMode={urlModeParams.isHostMode}
          onClientReady={handleClientReady}
          onHostStateChange={setHostState}
          clientReady={!!client}
        />
      )}
      {isGuestMode && !client && (
        <WasmGuest
          roomId={urlModeParams.roomParam}
          onClientReady={handleClientReady}
        />
      )}
      {/* UI shell — only renders when client is ready */}
      {client && (
        <div
          hidden={browserPaused}
          className={`App ${showSidebar ? (sidebarCollapsed ? "sidebar-collapsed" : "sidebar-shown") : ""}`}
          style={
            sidebarWidth !== null
              ? ({ "--sidebar-width": `${sidebarWidth}px` } as React.CSSProperties)
              : undefined
          }
        >
          <header style={{ gridArea: "header" }}>
            <Toolbar
              client={client}
              onSaveLog={saveLog}
              onClearLog={clearLog}
              onCopyLog={copyLog}
              onToggleSidebar={() => setShowSidebar(!showSidebar)}
              onOpenPrefs={() => prefsDialogRef.current?.open()}
              onOpenPalette={() => setSearching(true)}
              onOpenLogs={() => autoLogDialogRef.current?.open()}
              showSidebar={showSidebar}
            />
            <UpdateNotice />
          </header>
          {urlModeParams.isHostMode && (
            <HostPanel
              roomId={hostState.roomId}
              guestCount={hostState.guestCount}
            />
          )}
          <main style={{ gridArea: "main" }}>
            <OutputWindow
              client={client}
              ref={outRef}
              focusInput={focusInput}
              onShowHoldingList={showHoldingList}
            />
          </main>
          <section aria-label="Command input" style={{ gridArea: "input" }}>
            {menu && <MenuPrompt menu={menu} onAnswer={answerMenu} />}
            <div hidden={!!menu}>
              <CommandInput
                onSend={handleCommand}
                inputRef={inRef}
                client={client}
              />
            </div>
          </section>
          <aside
            aria-roledescription="Sidebar"
            hidden={!showSidebar}
            style={{ gridArea: "sidebar" }}
          >
            {/* Hidden, the sidebar stays mounted: its panels are told they are not showing. */}
            <TabShownContext.Provider value={showSidebar}>
              <Sidebar
                ref={sidebarRef}
                client={client}
                collapsed={sidebarCollapsed}
                onToggleCollapse={() => setSidebarCollapsed(!sidebarCollapsed)}
                width={sidebarWidth}
                onWidthChange={setSidebarWidth}
              />
            </TabShownContext.Provider>
          </aside>
          <footer style={{ gridArea: "status" }}>
            <Statusbar />
          </footer>
          <ChannelBuffers.Provider value={{ bufferOrder, currentBufferIndex }}>
            <PreferencesDialog ref={prefsDialogRef} media={client.media} searching={searching} />
            {searching && !browserPaused && <CommandPalette client={client} close={() => setSearching(false)}
              preferences={target => prefsDialogRef.current?.open(target)}
              replay={() => setReplaying(true)}
              review={{
                search: () => setSearchingHistory(true),
                bookmark: bookmarkReviewed,
                unreadMessage: channels.goToFirstUnread,
              }}
              sidebar={id => {
                const index = sidebarRef.current?.indexOfTab(id) ?? -1;
                if (index < 0) return;
                setShowSidebar(true);
                setSidebarCollapsed(false);
                setSidebarFocusRequest({ index });
              }} />}
          </ChannelBuffers.Provider>
          {searchingHistory && !browserPaused && <HistoryDialog output={outRef.current} channels={channels}
            close={() => setSearchingHistory(false)} />}
          {replaying && !browserPaused && <ReplayDialog client={client} close={closeReplay} />}
          <AutoLogDialog ref={autoLogDialogRef} />
        </div>
      )}
      {/* Link picker for Alt+Enter over an Alt+Arrow-reviewed message with 2+ links */}
      <LinkPickerDialog
        links={browserPaused ? null : linkPickerLinks ?? null}
        onClose={closeLinkPicker ?? (() => {})}
      />
      {/* A database the OS opened with the client, before anything boots it */}
      <LaunchDatabaseDialog />
      {/* A manifest shortcut for a mode this window is not in */}
      <LaunchModeDialog />
      {/* Default mode with no client yet — blank */}
      {isDefaultMode && !client && null}
    </>
  );
}

export default App;
