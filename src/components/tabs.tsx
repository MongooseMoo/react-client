import React, { useLayoutEffect, useRef, useState } from 'react';
import { useFocusRecovery } from '../hooks/useFocusRecovery';
import './tabs.css';

export interface TabProps {
  id: string;
  label: string;
  icon?: React.ReactNode;
  content: JSX.Element;
  condition?: boolean;
  mountOnSelect?: boolean;
  shortcut?: string;
}

export interface TabsProps {
  tabs: TabProps[];
  trailingElement?: React.ReactNode;
  ariaLabel?: string;
}

/**
 * Where focus lands after selecting a tab: its tab button, the panel's first control, the element
 * of the panel with this id (the first control when the panel has no such element), or nowhere.
 */
export type TabFocusTarget = 'tab' | 'panel' | { elementId: string } | HTMLElement | false;

export interface TabsRef {
  /** Select a known destination and optionally move focus to it, including reselection. */
  selectTab: (id: string, focus?: TabFocusTarget) => boolean;
}

/**
 * Whether the panel holding this content is showing. An unselected tab's panel stays mounted but
 * hidden, as does everything in a collapsed or hidden sidebar, so content that costs something to
 * keep drawn (the room's 3D view) reads this and waits. Whatever hides a panel sets it false for
 * what it holds: the app for a hidden sidebar, the sidebar when collapsed, the tabs for an
 * unselected panel. True where nothing says otherwise.
 */
export const TabShownContext = React.createContext(true);

const CONTROL_SELECTOR = 'button:not([disabled]), input:not([disabled]):not([type="hidden"]), textarea:not([disabled]), select:not([disabled]), a[href], [tabindex]';

/** Controls in a panel that Tab can reach, in document order. */
function tabbableControls(panel: HTMLElement): HTMLElement[] {
  return Array.from(panel.querySelectorAll<HTMLElement>(CONTROL_SELECTOR)).filter((element) => {
    if (element.tabIndex < 0) return false;
    for (let ancestor: HTMLElement | null = element; ancestor && ancestor !== panel; ancestor = ancestor.parentElement) {
      if (ancestor.hidden || ancestor.hasAttribute('inert')) return false;
    }
    return true;
  });
}

const Tabs = React.forwardRef<TabsRef, TabsProps>(({ tabs, trailingElement, ariaLabel }, ref) => {
  const [selectedId, setSelectedId] = useState<string | null>(() => tabs[0]?.id ?? null);
  const [visitedTabs, setVisitedTabs] = useState<Set<string>>(() => new Set());
  const [focusRequest, setFocusRequest] = useState<{ id: string; target: Exclude<TabFocusTarget, false> } | null>(null);
  const previousIndex = useRef(0);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttons = useRef(new Map<string, HTMLButtonElement>());
  const panels = useRef(new Map<string, HTMLDivElement>());
  const retainedIndex = tabs.findIndex((tab) => tab.id === selectedId);
  const selectedIndex = retainedIndex >= 0 ? retainedIndex : Math.min(previousIndex.current, tabs.length - 1);
  const resolvedId = tabs[selectedIndex]?.id ?? null;
  useFocusRecovery(rootRef, resolvedId ?? undefined);

  useLayoutEffect(() => {
    if (selectedId !== resolvedId) setSelectedId(resolvedId);
    if (selectedIndex >= 0) previousIndex.current = selectedIndex;
    if (resolvedId) setVisitedTabs((previous) => previous.has(resolvedId) ? previous : new Set([...previous, resolvedId]));
  }, [selectedId, resolvedId, selectedIndex]);

  const selectTab = (id: string, focus: TabFocusTarget = 'tab') => {
    if (!tabs.some((tab) => tab.id === id)) return false;
    setSelectedId(id);
    if (focus) setFocusRequest({ id, target: focus });
    return true;
  };
  React.useImperativeHandle(ref, () => ({ selectTab }), [tabs]);
  useLayoutEffect(() => {
    if (!focusRequest || focusRequest.id !== resolvedId) return;
    const button = buttons.current.get(resolvedId);
    if (focusRequest.target === 'tab') {
      button?.focus();
      return;
    }
    const panel = panels.current.get(resolvedId);
    if (focusRequest.target !== 'panel') {
      const named = focusRequest.target instanceof HTMLElement
        ? focusRequest.target : document.getElementById(focusRequest.target.elementId);
      if (named && panel?.contains(named)) {
        named.focus();
        return;
      }
    }
    const control = panel && tabbableControls(panel)[0];
    if (control) {
      control.focus();
      return;
    }
    if (!panel || panel.tabIndex < 0) {
      button?.focus();
      return;
    }
    // A panel with no reachable control yet takes focus itself. Lazy content
    // arrives after this, so move on to its first control if focus is still here.
    panel.focus();
    const stop = () => {
      observer.disconnect();
      panel.removeEventListener('focusout', stop);
    };
    const observer = new MutationObserver(() => {
      const arrived = tabbableControls(panel)[0];
      if (!arrived) return;
      stop();
      arrived.focus();
    });
    observer.observe(panel, { childList: true, subtree: true, attributes: true });
    panel.addEventListener('focusout', stop);
    return stop;
  }, [focusRequest, resolvedId]);

  const handleKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>) => {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    let index: number;
    switch (event.key) {
      case 'ArrowLeft': index = (selectedIndex - 1 + tabs.length) % tabs.length; break;
      case 'ArrowRight': index = (selectedIndex + 1) % tabs.length; break;
      case 'Home': index = 0; break;
      case 'End': index = tabs.length - 1; break;
      default: return;
    }
    event.preventDefault();
    const tab = tabs[index];
    if (tab) selectTab(tab.id);
  };

  return (
    <div className="tabs-container" ref={rootRef}>
      <div className="tab-bar-row">
        <div role="tablist" aria-label={ariaLabel}>
          {tabs.map((tab) => (
            <button key={tab.id} type="button" role="tab" id={tab.id}
              ref={(element) => { if (element) buttons.current.set(tab.id, element); else buttons.current.delete(tab.id); }}
              aria-selected={resolvedId === tab.id} aria-controls={`${tab.id}-panel`}
              aria-keyshortcuts={tab.shortcut}
              onClick={() => selectTab(tab.id)} onKeyDown={handleKeyDown}
              tabIndex={resolvedId === tab.id ? 0 : -1} title={tab.shortcut ? `${tab.label} (${tab.shortcut.replace('Control', 'Ctrl')})` : tab.icon ? tab.label : undefined}>
              {tab.icon && <span className="tab-icon" aria-hidden="true">{tab.icon}</span>}
              <span className={tab.icon ? 'tab-label' : undefined}>{tab.label}</span>
            </button>
          ))}
        </div>
        {trailingElement}
      </div>
      {tabs.map((tab) => (
        <TabPanel key={tab.id} tab={tab} selected={resolvedId === tab.id}
          onElement={(element) => { if (element) panels.current.set(tab.id, element); else panels.current.delete(tab.id); }}>
          {(!tab.mountOnSelect || resolvedId === tab.id || visitedTabs.has(tab.id)) && tab.content}
        </TabPanel>
      ))}
    </div>
  );
});

function TabPanel({ tab, selected, onElement, children }: {
  tab: TabProps;
  selected: boolean;
  onElement: (element: HTMLDivElement | null) => void;
  children: React.ReactNode;
}) {
  const panelRef = useRef<HTMLDivElement | null>(null);
  // Showing only if selected and what holds the tabs (the sidebar) is itself showing.
  const shown = React.useContext(TabShownContext) && selected;
  const [hasControls, setHasControls] = useState(true);
  useLayoutEffect(() => {
    const panel = panelRef.current;
    if (!panel) return;
    const update = () => setHasControls(tabbableControls(panel).length > 0);
    update();
    const observer = new MutationObserver(update);
    observer.observe(panel, { childList: true, subtree: true, attributes: true, attributeFilter: ['disabled', 'tabindex', 'hidden', 'inert', 'href'] });
    return () => observer.disconnect();
  }, []);
  return <div ref={(element) => { panelRef.current = element; onElement(element); }} role="tabpanel" id={`${tab.id}-panel`} aria-labelledby={tab.id}
    hidden={!selected} tabIndex={hasControls ? undefined : 0}>
    <div className="sidebar-tab-content"><TabShownContext.Provider value={shown}>{children}</TabShownContext.Provider></div>
  </div>;
}

export default Tabs;
