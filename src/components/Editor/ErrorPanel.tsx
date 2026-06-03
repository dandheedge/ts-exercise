import type { editor } from 'monaco-editor';
import './ErrorPanel.css';

interface ErrorPanelProps {
  errors: editor.IMarker[];
  collapsed: boolean;
  onToggle: () => void;
}

export function ErrorPanel({ errors, collapsed, onToggle }: ErrorPanelProps) {
  const hasErrors = errors.some(e => e.severity === 8);
  const hasWarnings = errors.some(e => e.severity === 4);

  return (
    <div className={`error-panel ${collapsed ? 'error-panel--collapsed' : ''}`}>
      <button className="error-panel__header" onClick={onToggle}>
        <span className="error-panel__status">
          {!hasErrors && !hasWarnings && <span className="error-panel__dot error-panel__dot--ok" />}
          {hasErrors && <span className="error-panel__dot error-panel__dot--error" />}
          {hasWarnings && !hasErrors && <span className="error-panel__dot error-panel__dot--warn" />}
        </span>
        <span className="error-panel__label">
          {hasErrors ? `${errors.filter(e => e.severity === 8).length} error${errors.filter(e => e.severity === 8).length > 1 ? 's' : ''}` :
           hasWarnings ? `${errors.filter(e => e.severity === 4).length} warning${errors.filter(e => e.severity === 4).length > 1 ? 's' : ''}` :
           'No issues'}
        </span>
        <span className="error-panel__toggle">{collapsed ? '▸' : '▾'}</span>
      </button>
      {!collapsed && errors.length > 0 && (
        <ul className="error-panel__list">
          {errors.map((err, i) => (
            <li key={i} className={`error-panel__item error-panel__item--${err.severity === 8 ? 'error' : 'warn'}`}>
              <span className="error-panel__line">L{err.startLineNumber}</span>
              <span className="error-panel__msg">{err.message}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
