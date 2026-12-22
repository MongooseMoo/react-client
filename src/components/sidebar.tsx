import React, { Suspense, useEffect, useRef, useState } from 'react'; // Import useState, useEffect
import {
  FaBoxOpen,
  FaCamera,
  FaClipboardList,
  FaChevronLeft,
  FaChevronRight,
  FaFolderOpen,
  FaGamepad,
  FaHeadphones,
  FaKey,
  FaMap,
  FaMapMarkerAlt,
  FaMusic,
  FaQuestionCircle,
  FaTasks,
  FaUsers,
  FaVolumeUp,
} from 'react-icons/fa';
const FileTransferUI = React.lazy(() => import('./FileTransfer'));
import AudioChatBoundary from './AudioChatBoundary';
const MidiStatus = React.lazy(() => import('./MidiStatus'));
const MapPanel = React.lazy(() => import('./MapPanel'));
const HelpPanel = React.lazy(() => import('./HelpPanel'));
const PhotoPanel = React.lazy(() => import('./PhotoPanel'));
const PropertiesPanel = React.lazy(() => import('./PropertiesPanel'));
const AppsPanel = React.lazy(() => import('./AppsPanel'));
const SoundPanel = React.lazy(() => import('./SoundPanel'));
const TasksPanel = React.lazy(() => import('./TasksPanel'));
import Tabs, { type TabProps, type TabsRef, TabShownContext } from './tabs';
import './sidebar.css';
import Userlist from './userlist';
// import AfflictionsList from "./AfflictionsList"; // Removed
// import DefencesList from "./DefencesList"; // Removed
import Inventory from './inventory'; // Changed from InventoryList to Inventory
// import SkillsDisplay from "./SkillsDisplay"; // Removed
import type MudClient from '../client';
import RoomInfoDisplay from './RoomInfoDisplay'; // Import new component
const HapticsStatus = React.lazy(() => import('./HapticsStatus'));
import { usePreferences } from '../stores/preferencesStore';
import { useRoomStore } from '../stores/roomStore';
import { useItemsStore } from '../stores/itemsStore';
import { useUserlistStore } from '../stores/userlistStore';
import { useTasksStore } from '../stores/tasksStore';
import { useConnectionStore } from '../stores/connectionStore';
import { hapticsService } from '../HapticsService';

/** Tabs are addressed by their visible position, the number Ctrl+Shift+number names. */
export type SidebarRef = {
  /** Shows the tab and focuses its panel's first control, or the element of the panel with `elementId` when given. */
  switchToTab: (index: number, elementId?: string) => boolean;
  hasTab: (index: number) => boolean;
  /** The visible position of the tab with this id, for switchToTab; -1 when it is not shown. */
  indexOfTab: (id: string) => number;
};

export const MIN_SIDEBAR_WIDTH = 180;
const KEYBOARD_RESIZE_STEP = 24;

function maxSidebarWidth(): number {
  return Math.max(MIN_SIDEBAR_WIDTH, Math.round(window.innerWidth * 0.6));
}

/** Ctrl+Shift+1 to 9, then 0, for the first ten tabs; later tabs have none. */
function shortcutForTab(index: number): string | undefined {
  return index < 10 ? `Control+Shift+${(index + 1) % 10}` : undefined;
}

export function clampSidebarWidth(width: number): number {
  return Math.min(Math.max(Math.round(width), MIN_SIDEBAR_WIDTH), maxSidebarWidth());
}

interface SidebarProps {
  client: MudClient;
  collapsed: boolean;
  onToggleCollapse: () => void;
  /** Custom width in px (null = default CSS width). */
  width?: number | null;
  /** Called with the new width as the user drags or arrow-keys the resize handle. */
  onWidthChange?: (width: number) => void;
}

// Wrap component with forwardRef
const Sidebar = React.forwardRef<SidebarRef, SidebarProps>(
  ({ client, collapsed, onToggleCollapse, width = null, onWidthChange }, ref) => {
    const users = useUserlistStore((state) => state.players);
    const shown = React.useContext(TabShownContext);
    const containerRef = useRef<HTMLDivElement | null>(null);
    const tabsRef = useRef<TabsRef>(null);
    const [isResizing, setIsResizing] = useState(false);
    const [measuredWidth, setMeasuredWidth] = useState<number | null>(null);
    const midiPreferences = usePreferences((state) => state.midi);
    const hapticsPreferences = usePreferences((state) => state.haptics);
    const [fileTransferExpanded, setFileTransferExpanded] = useState(true);

    // State to track if data has been received for optional tabs
    // const [hasAfflictionsData, setHasAfflictionsData] = useState(false); // Removed
    // const [hasDefencesData, setHasDefencesData] = useState(false); // Removed
    const hasInventoryData = useItemsStore((state) => state.hasReceivedList);
    // const [hasSkillsData, setHasSkillsData] = useState(false); // Removed
    // Show the Room tab once room info has arrived (from the room store).
    const hasRoomData = useRoomStore((state) => state.roomInfo !== null);
    // Show the Tasks tab once the player has had a queued task this session.
    const hasTasks = useTasksStore((state) => state.everHadTasks);
    const sessionReady = useConnectionStore((state) => state.sessionReady);

    // Ask once per session whether the player has any queued tasks, so the Tasks tab can appear.
    useEffect(() => {
      if (sessionReady) client.gmcp.handlers?.['Client.Tasks']?.sendList({});
    }, [sessionReady, client]);

    // Handle MIDI support advertisement based on preferences
    useEffect(() => {
      const midiPackage = client.gmcp.handlers['Client.Midi'];
      if (!midiPackage) return;

      // Only handle runtime preference changes - initial advertisement handled by Core.Supports
      if (client.connected) {
        if (midiPreferences.enabled) {
          midiPackage.advertiseMidiSupport();
        } else {
          midiPackage.unadvertiseMidiSupport();
        }
      }
    }, [midiPreferences.enabled, client]);

    // Handle Haptics support advertisement based on preferences
    useEffect(() => {
      const hapticsPackage = client.gmcp.handlers['Client.Haptics'];
      if (!hapticsPackage) return;
      if (client.connected) {
        if (hapticsPreferences.enabled) {
          hapticsPackage.advertiseHapticsSupport();
        } else {
          hapticsPackage.unadvertiseHapticsSupport();
        }
      }
    }, [hapticsPreferences.enabled, client]);

    // Wire haptics preferences to the service
    useEffect(() => {
      hapticsService.intensityCap = hapticsPreferences.intensityCap;
      hapticsService.autoStopTimeoutSecs = hapticsPreferences.autoStopTimeout;
    }, [hapticsPreferences.intensityCap, hapticsPreferences.autoStopTimeout]);

    // Resize handle behavior: pointer drag plus arrow keys (ARIA window
    // splitter). The sidebar sits on the right, so ArrowLeft grows it.
    const currentWidth = width ?? measuredWidth;

    useEffect(() => {
      if (collapsed) return;
      setMeasuredWidth(containerRef.current?.offsetWidth ?? null);
    }, [collapsed, width]);

    const handleResizePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
      if (!onWidthChange) return;
      event.preventDefault();
      event.currentTarget.setPointerCapture(event.pointerId);
      setIsResizing(true);
    };

    const handleResizePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
      if (!isResizing || !onWidthChange) return;
      const right = containerRef.current?.getBoundingClientRect().right;
      if (right === undefined) return;
      onWidthChange(clampSidebarWidth(right - event.clientX));
    };

    const handleResizePointerEnd = (event: React.PointerEvent<HTMLDivElement>) => {
      if (event.currentTarget.hasPointerCapture(event.pointerId)) {
        event.currentTarget.releasePointerCapture(event.pointerId);
      }
      setIsResizing(false);
    };

    const handleResizeKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
      if (!onWidthChange || currentWidth === null) return;
      let next: number | null = null;
      switch (event.key) {
        case 'ArrowLeft':
          next = currentWidth + KEYBOARD_RESIZE_STEP;
          break;
        case 'ArrowRight':
          next = currentWidth - KEYBOARD_RESIZE_STEP;
          break;
        case 'Home':
          next = MIN_SIDEBAR_WIDTH;
          break;
        case 'End':
          next = maxSidebarWidth();
          break;
        default:
          return;
      }
      event.preventDefault();
      onWidthChange(clampSidebarWidth(next));
    };

    // In the order a player reaches for them: where am I, what do I carry, who is here,
    // how do I do things, then devices.
    const allTabs: TabProps[] = [
      {
        id: 'room-tab',
        label: 'Room',
        icon: <FaMapMarkerAlt />,
        content: <RoomInfoDisplay client={client} />,
        condition: hasRoomData,
      },
      {
        id: 'map-tab',
        label: 'Map',
        icon: <FaMap />,
        content: (
          <Suspense fallback={<p role="status">Loading map…</p>}>
            <MapPanel client={client} />
          </Suspense>
        ),
        mountOnSelect: true,
        condition: hasRoomData,
      },
      {
        id: 'inventory-tab',
        label: 'Inventory',
        icon: <FaBoxOpen />,
        content: <Inventory client={client} />,
        condition: hasInventoryData,
      },
      {
        id: 'users-tab',
        label: 'Players',
        icon: <FaUsers />,
        content: <Userlist client={client} />,
        condition: true,
      },
      {
        id: 'help-tab',
        label: 'Help',
        icon: <FaQuestionCircle />,
        content: (
          <Suspense fallback={<p role="status">Loading help…</p>}>
            <HelpPanel client={client} />
          </Suspense>
        ),
        mountOnSelect: true,
        condition: true,
      },
      {
        id: 'audio-tab',
        label: 'Voice chat',
        icon: <FaHeadphones />,
        content: <AudioChatBoundary client={client} />,
        condition: true,
      },
      {
        id: 'files-tab',
        label: 'Files',
        icon: <FaFolderOpen />,
        content: <Suspense fallback={<p role="status">Loading file transfers…</p>}><FileTransferUI client={client} expanded={fileTransferExpanded} users={users} /></Suspense>,
        mountOnSelect: true,
        condition: true,
      },
      {
        id: 'midi-tab',
        label: 'MIDI',
        icon: <FaMusic />,
        content: (
          <Suspense fallback={null}>
            <MidiStatus client={client} />
          </Suspense>
        ),
        mountOnSelect: true,
        condition: midiPreferences.enabled,
      },
      {
        id: 'haptics-tab',
        label: 'Haptics',
        icon: <FaGamepad />,
        content: <Suspense fallback={<p role="status">Loading haptics…</p>}><HapticsStatus client={client} /></Suspense>,
        mountOnSelect: true,
        condition: hapticsPreferences.enabled,
      },
      {
        id: 'photos-tab',
        label: 'Photos',
        icon: <FaCamera />,
        content: <Suspense fallback={<p role="status">Loading photos…</p>}><PhotoPanel client={client} /></Suspense>,
        mountOnSelect: true,
        condition: true,
      },
      {
        id: 'properties-tab',
        label: 'Properties',
        icon: <FaClipboardList />,
        content: <Suspense fallback={<p role="status">Loading properties…</p>}><PropertiesPanel client={client} /></Suspense>,
        mountOnSelect: true,
        condition: true,
      },
      {
        id: 'apps-tab',
        label: 'Apps',
        icon: <FaKey />,
        content: <Suspense fallback={<p role="status">Loading apps…</p>}><AppsPanel client={client} /></Suspense>,
        mountOnSelect: true,
        condition: true,
      },
      {
        id: 'tasks-tab',
        label: 'Tasks',
        icon: <FaTasks />,
        content: <Suspense fallback={<p role="status">Loading tasks…</p>}><TasksPanel client={client} /></Suspense>,
        mountOnSelect: true,
        condition: hasTasks,
      },
      {
        id: 'sounds-tab',
        label: 'Sounds',
        icon: <FaVolumeUp />,
        content: <Suspense fallback={<p role="status">Loading sounds…</p>}><SoundPanel client={client} /></Suspense>,
        mountOnSelect: true,
        condition: true,
      },
    ];

    // A tab's number is its place on screen, so the numbers have no gaps.
    const visibleTabs = allTabs.filter((tab) => tab.condition ?? true)
      .map((tab, index) => ({ ...tab, shortcut: shortcutForTab(index) }));

    React.useImperativeHandle(
      ref,
      () => ({
        hasTab: (index) => index >= 0 && index < visibleTabs.length,
        indexOfTab: (id) => visibleTabs.findIndex((tab) => tab.id === id),
        switchToTab: (index, elementId) => {
          const tab = visibleTabs[index];
          return Boolean(tab && tabsRef.current?.selectTab(tab.id, elementId ? { elementId } : 'panel'));
        },
      }),
      [visibleTabs],
    );

    // A newly offered file expands the file transfer panel.
    useEffect(() => client.onFileTransferOffer(() => setFileTransferExpanded(true)), [client]);

    const collapseButton = (
      <button
        type="button"
        className="sidebar-collapse-btn"
        onClick={onToggleCollapse}
        title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
      >
        {collapsed ? <FaChevronLeft /> : <FaChevronRight />}
        {collapsed && <span>Expand</span>}
      </button>
    );

    return (
      <div
        ref={containerRef}
        className={`sidebar ${collapsed ? 'collapsed' : ''}`}
        data-resizing={isResizing || undefined}
      >
        {!collapsed && onWidthChange && (
          <div
            className="sidebar-resize-handle"
            role="separator"
            aria-orientation="vertical"
            aria-label="Resize sidebar"
            aria-valuemin={MIN_SIDEBAR_WIDTH}
            aria-valuemax={maxSidebarWidth()}
            aria-valuenow={currentWidth ?? undefined}
            tabIndex={0}
            onPointerDown={handleResizePointerDown}
            onPointerMove={handleResizePointerMove}
            onPointerUp={handleResizePointerEnd}
            onPointerCancel={handleResizePointerEnd}
            onKeyDown={handleResizeKeyDown}
          />
        )}
        {collapsed && collapseButton}
        <div className="sidebar-content" hidden={collapsed}>
          {/* Collapsed, the panels are hidden: tell them so (the app says the same for a hidden sidebar). */}
          <TabShownContext.Provider value={shown && !collapsed}>
            <Tabs ref={tabsRef} tabs={visibleTabs} ariaLabel="Sidebar" trailingElement={!collapsed ? collapseButton : undefined} />
          </TabShownContext.Provider>
        </div>
      </div>
    );
  },
); // Close the forwardRef

export default Sidebar;
