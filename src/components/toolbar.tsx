import React, { useCallback, useSyncExternalStore } from 'react';
import {
  FaCog,
  FaSearch,
  FaCommentDots,
  FaEraser,
  FaSave,
  FaCopy, // <-- Import FaCopy
  FaVolumeMute,
  FaVolumeUp,
  FaChevronRight,
  FaChevronLeft,
  FaHistory,
  FaPause,
  FaPlay,
} from 'react-icons/fa';
import type MudClient from '../client';
import { usePreferences } from '../stores/preferencesStore';
import { useConnectionStore } from '../stores/connectionStore';
import { useInputStore } from '../stores/inputStore';
import './toolbar.css';

export interface ToolbarProps {
  client: MudClient;
  onClearLog: () => void;
  onSaveLog: () => void;
  onCopyLog: () => void; // <-- Add onCopyLog prop
  onToggleSidebar: () => void;
  onOpenPrefs: () => void;
  onOpenPalette?: () => void;
  onOpenLogs?: () => void;
  showSidebar?: boolean;
}

const Toolbar = ({
  client,
  onClearLog,
  onSaveLog,
  onCopyLog, // <-- Destructure onCopyLog
  onToggleSidebar,
  onOpenPrefs,
  onOpenPalette,
  onOpenLogs,
  showSidebar,
}: ToolbarProps) => {
  const connected = useConnectionStore((state) => state.connected);
  const [muted, setMuted] = React.useState(client.media.muted);
  const autosay = useInputStore((state) => state.autosay);
  const [volume, setVolume] = React.useState(usePreferences.getState().sound.volume);
  const paused = useSyncExternalStore(client.media.subscribePlayback, () => client.media.paused);
  const [playbackError, setPlaybackError] = React.useState('');

  const handlePlaybackToggle = useCallback(async () => {
    setPlaybackError('');
    try {
      if (client.media.paused) await client.resumeAllSounds();
      else await client.pauseAllSounds();
    } catch {
      setPlaybackError(client.media.paused ? 'Could not resume sounds. Try again.' : 'Could not pause sounds. Try again.');
    }
  }, [client]);

  const handleMuteToggle = useCallback(() => {
    const newMutedState = !muted;
    setMuted(newMutedState);
    client.media.setGlobalMute(newMutedState);
  }, [muted, client]);

  const handleVolumeChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const newVolume = Number(e.target.value) / 100;
      setVolume(newVolume);
      client.media.setGlobalVolume(newVolume);
      usePreferences.getState().setSound({
        ...usePreferences.getState().sound,
        volume: newVolume,
      });
    },
    [client],
  );

  const handleAutosayChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      client.autosay = e.target.checked;
    },
    [client],
  );

  const handleConnectionToggle = useCallback(() => {
    if (connected) {
      client.close();
    } else {
      client.connect();
    }
  }, [connected, client]);

  return (
    <div className="toolbar">
      {/* Log buttons group */}
      <div className="toolbar-group">
        <button
          type="button"
          onClick={onSaveLog}
          accessKey="l"
          aria-label="Save Log" data-description="Download the game transcript."
          title="Save Log"
        >
          <FaSave />
          <span className="toolbar-label">Save Log</span>
        </button>
        <button
          type="button"
          onClick={onCopyLog}
          accessKey="C"
          aria-label="Copy Log" data-description="Copy the game transcript to the clipboard."
          title="Copy Log"
        >
          <FaCopy />
          <span className="toolbar-label">Copy Log</span>
        </button>
        <button
          type="button"
          onClick={onClearLog}
          accessKey="E"
          aria-label="Clear Log" data-description="Clear the game transcript and channel buffers."
          title="Clear Log"
        >
          <FaEraser />
          <span className="toolbar-label">Clear Log</span>
        </button>
        {onOpenLogs && (
          <button type="button" onClick={onOpenLogs} aria-label="Autologs" data-description="Manage automatically saved logs." title="Autologs">
            <FaHistory />
            <span className="toolbar-label">Autologs</span>
          </button>
        )}
      </div>

      <div className="toolbar-separator" />

      {/* Preferences group */}
      <div className="toolbar-group">
        {onOpenPalette && (
          <button type="button" className="palette-button" onClick={onOpenPalette}
            aria-label="Command palette" aria-keyshortcuts="Control+Shift+P" title="Command palette (Ctrl+Shift+P)"
            data-description="Find an action or setting by name.">
            <FaSearch aria-hidden="true" />
            <span className="toolbar-label">Command palette</span>
          </button>
        )}
        <button
          type="button"
          onClick={onOpenPrefs}
          accessKey="p"
          aria-label="Preferences" data-description="Open client settings."
          title="Preferences"
        >
          <FaCog />
          <span className="toolbar-label">Preferences</span>
        </button>
      </div>

      <div className="toolbar-separator" />

      {/* Mute + Volume group */}
      <div className="toolbar-group">
        <button
          type="button"
          onClick={handlePlaybackToggle}
          data-description={paused ? 'Continue playing game sounds.' : 'Pause game sounds until you resume.'}
          aria-label={paused ? 'Resume sounds' : 'Pause sounds'}
          title={paused ? 'Resume sounds' : 'Pause sounds (Escape)'}
        >
          {paused ? <FaPlay aria-hidden="true" /> : <FaPause aria-hidden="true" />}
          <span className="toolbar-label">{paused ? 'Resume sounds' : 'Pause sounds'}</span>
        </button>
        <span role="status">{playbackError}</span>
        <button
          type="button"
          onClick={handleMuteToggle}
          data-description={muted ? 'Make game sounds audible again.' : 'Silence game sounds without stopping playback.'}
          aria-label={muted ? 'Unmute' : 'Mute'}
          title={muted ? 'Unmute' : 'Mute'}
        >
          {muted ? <FaVolumeUp /> : <FaVolumeMute />}
          <span className="toolbar-label">{muted ? 'Unmute' : 'Mute'}</span>
        </button>
        <label className="toolbar-volume">
          <span className="toolbar-label">Volume</span>
          <input
            type="range"
            min="0"
            max="100"
            value={volume * 100}
            onChange={handleVolumeChange}
            aria-label="Volume" data-description="Adjust the overall game volume."
          />
        </label>
      </div>

      <div className="toolbar-separator" />

      {/* Autosay group */}
      <div className="toolbar-group">
        <label className="toolbar-toggle">
          <FaCommentDots />
          <span className="toolbar-label">Autosay</span>
          <input
            type="checkbox"
            checked={autosay}
            onChange={handleAutosayChange}
            aria-label="Toggle autosay" data-description="Choose whether plain text is spoken in the game."
          />
        </label>
      </div>

      <div className="toolbar-separator" />

      {/* Connect/Disconnect group */}
      <div className="toolbar-group toolbar-connection">
        <button
          type="button"
          className={connected ? 'btn-disconnect' : 'btn-connect'}
          onClick={handleConnectionToggle}
          data-description={connected ? 'Close your game connection.' : 'Connect to the game server.'}
          aria-label={connected ? 'Disconnect' : 'Connect'}
          title={connected ? 'Disconnect' : 'Connect'}
        >
          <span className="toolbar-label">{connected ? 'Disconnect' : 'Connect'}</span>
        </button>
      </div>

      <div className="toolbar-spacer" />

      {/* Sidebar toggle */}
      <button
        type="button"
        className="toolbar-sidebar-toggle"
        onClick={onToggleSidebar}
        data-description="Show or hide the sidebar tabs."
        accessKey="U"
        title={showSidebar ? 'Hide Sidebar (Alt+U)' : 'Show Sidebar (Alt+U)'}
        aria-label={showSidebar ? 'Hide Sidebar' : 'Show Sidebar'}
        aria-expanded={showSidebar}
      >
        {showSidebar ? <FaChevronRight /> : <FaChevronLeft />}
        <span className="toolbar-label">{showSidebar ? 'Hide' : 'Show'}</span>
      </button>
    </div>
  );
};

export default Toolbar;
