import { useLayoutEffect, useRef, useState } from 'react';
import { type ActionTargets, type ClientAction, useClientActions } from './clientActions';
import './CommandPalette.css';

export default function CommandPalette({ close, ...targets }: ActionTargets & { close: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const restoreFocus = useRef<() => void>();
  const [query, setQuery] = useState('');
  const [selected, select] = useState<string>();
  const actions = useClientActions(targets);
  const terms = query.toLowerCase().trim().split(/\s+/);
  const identifiers = new Map(actions.map((action, i) => [action, `palette-action-${i}`] as const));
  const matches = actions.filter(action => {
    const text = [action.name, action.shortcut, action.description].join(' ').toLowerCase();
    return terms.every(term => text.includes(term));
  });
  const startsWithQuery = (action: ClientAction) => action.name.toLowerCase().startsWith(query.trim().toLowerCase());
  const results = matches.sort((a, b) => Number(startsWithQuery(b)) - Number(startsWithQuery(a)));
  // Keep selection on the same action when a layer arrives or a tab moves.
  // If it disappeared, require a new selection before Enter can run anything.
  const identity = (action: ClientAction) => JSON.stringify([action.name, action.description, action.shortcut]);
  const index = selected ? results.findIndex(action => identity(action) === selected) : results.length ? 0 : -1;
  const optionId = (action: ClientAction) => identifiers.get(action);
  const activeId = index >= 0 ? optionId(results[index]) : undefined;

  useLayoutEffect(() => {
    const modal = dialog.current;
    if (!modal) return;
    const previous = document.activeElement;
    const command = document.querySelector<HTMLTextAreaElement>('#command-input');
    const selection = command && [command.selectionStart, command.selectionEnd, command.selectionDirection] as const;
    modal.showModal();
    input.current?.focus();
    const restore = () => {
      if (previous instanceof HTMLElement && previous.isConnected) previous.focus();
      if (command && selection) command.setSelectionRange(...selection);
    };
    restoreFocus.current = restore;
    return () => {
      if (modal.open) {
        modal.close();
        restore();
      }
    };
  }, []);

  function finish(action?: ClientAction) {
    dialog.current?.close();
    restoreFocus.current?.();
    close();
    action?.run();
  }

  // Capture before document-level game keys, including Escape and Ctrl.
  // Native editing and Tab still run their browser defaults.
  useLayoutEffect(() => {
    function handle(event: KeyboardEvent) {
      if (!dialog.current?.open) return;
      event.stopPropagation();
      if (event.isComposing) return;
      if (event.key === 'Escape') {
        event.preventDefault();
        finish();
      } else if (event.target === input.current) {
        if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
          event.preventDefault();
          if (results.length) {
            const next = event.key === 'ArrowDown' ? index + 1 : (index < 0 ? results.length : index) - 1;
            select(identity(results[(next + results.length) % results.length]));
          }
        } else if (event.key === 'Enter') {
          event.preventDefault();
          if (!event.repeat && results[index]) finish(results[index]);
        }
      }
    }
    window.addEventListener('keydown', handle, true);
    return () => window.removeEventListener('keydown', handle, true);
  });

  useLayoutEffect(() => {
    if (activeId) document.getElementById(activeId)?.scrollIntoView?.({ block: 'nearest' });
  }, [activeId]);

  return (
    <dialog className="command-palette" ref={dialog} aria-labelledby="palette-title"
      onCancel={event => { event.preventDefault(); finish(); }}>
      <h2 id="palette-title">Command palette</h2>
      <label htmlFor="action-search">Find an action or setting</label>
      <input ref={input} type="text" role="combobox" id="action-search" autoComplete="off"
        aria-expanded="true" aria-autocomplete="list" aria-controls="action-results"
        aria-activedescendant={activeId} aria-describedby="action-count action-hint"
        value={query} onChange={event => { setQuery(event.currentTarget.value); select(undefined); }} />
      <div id="action-count" role="status" aria-atomic="true">
        {results.length ? `${results.length} result${results.length === 1 ? '' : 's'}` : 'No results'}
      </div>
      <div id="action-results" role="listbox" aria-label="Actions">
        {results.map((action, i) => (
          <div key={optionId(action)} id={optionId(action)} role="option" aria-selected={i === index}
            onMouseDown={event => event.preventDefault()} onClick={() => finish(action)}>
            <strong>{action.name}</strong>
            {action.shortcut && <> <kbd>{action.shortcut}</kbd></>}
            <span>{action.description}</span>
          </div>
        ))}
      </div>
      <p id="action-hint">Up and Down to review. Enter to choose. Escape to return.</p>
      <button type="button" onClick={() => finish()}>Cancel</button>
    </dialog>
  );
}
