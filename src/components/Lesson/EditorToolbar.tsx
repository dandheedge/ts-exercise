import { useState } from 'react';
import './EditorToolbar.css';

interface EditorToolbarProps {
  onReset: () => void;
  onShowSolution: () => void;
  showingSolution: boolean;
}

export function EditorToolbar({ onReset, onShowSolution, showingSolution }: EditorToolbarProps) {
  const [showing, setShowing] = useState(false);

  const handleSolution = () => {
    const next = !showing;
    setShowing(next);
    onShowSolution();
  };

  return (
    <div className="editor-toolbar">
      <button className="editor-toolbar__btn" onClick={onReset} title="Reset to starter code">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
          <path d="M3 3v5h5" />
        </svg>
        Reset
      </button>
      <button
        className={`editor-toolbar__btn editor-toolbar__btn--solution ${showing ? 'editor-toolbar__btn--active' : ''}`}
        onClick={handleSolution}
        title={showing ? 'Hide solution' : 'Show solution'}
      >
        {showing ? 'Hide solution' : 'Show solution'}
      </button>
    </div>
  );
}
