import { useRef, useEffect, useCallback } from 'react';
import Editor, { type OnMount, type OnChange } from '@monaco-editor/react';
import type { editor } from 'monaco-editor';
import './MonacoEditor.css';

interface MonacoEditorProps {
  value: string;
  onChange: OnChange;
  errors: editor.IMarker[];
}

export function MonacoEditor({ value, onChange, errors }: MonacoEditorProps) {
  const editorRef = useRef<editor.IStandaloneCodeEditor | null>(null);

  const handleMount: OnMount = useCallback((ed) => {
    editorRef.current = ed;
    ed.focus();
  }, []);

  useEffect(() => {
    if (!editorRef.current) return;
    const model = editorRef.current.getModel();
    if (!model) return;

    const markers = errors.map(e => ({
      severity: e.severity,
      message: e.message,
      startLineNumber: e.startLineNumber,
      startColumn: e.startColumn,
      endLineNumber: e.endLineNumber,
      endColumn: e.endColumn,
    }));

    const monaco = (window as any).monaco;
    if (monaco?.editor) {
      monaco.editor.setModelMarkers(model, 'typescript', markers);
    }
  }, [errors]);

  return (
    <div className="monaco-wrapper">
      <Editor
        height="100%"
        defaultLanguage="typescript"
        theme="vs-dark"
        value={value}
        onChange={onChange}
        onMount={handleMount}
        options={{
          fontSize: 13,
          fontFamily: "'JetBrains Mono', 'Fira Code', monospace",
          fontLigatures: true,
          lineHeight: 22,
          minimap: { enabled: false },
          scrollBeyondLastLine: false,
          padding: { top: 16, bottom: 16 },
          renderLineHighlight: 'none',
          overviewRulerBorder: false,
          hideCursorInOverviewRuler: true,
          scrollbar: {
            verticalScrollbarSize: 6,
            horizontalScrollbarSize: 6,
          },
          automaticLayout: true,
        }}
      />
    </div>
  );
}
