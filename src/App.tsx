import { useState, useCallback, useEffect, useRef } from 'react';
import { loadLessons, buildTracks } from './lib/contentLoader';
import { SplitPane } from './components/Layout/SplitPane';
import { Sidebar } from './components/Layout/Sidebar';
import { TopNav } from './components/Layout/TopNav';
import { MonacoEditor } from './components/Editor/MonacoEditor';
import { ErrorPanel } from './components/Editor/ErrorPanel';
import { LessonContent } from './components/Lesson/LessonContent';
import { EditorToolbar } from './components/Lesson/EditorToolbar';
import { SuccessToast } from './components/Lesson/SuccessToast';
import { useProgress } from './context/ProgressContext';
import type { editor } from 'monaco-editor';
import './App.css';

const lessons = loadLessons();
const tracks = buildTracks(lessons);

export default function App() {
  const [currentSlug, setCurrentSlug] = useState(lessons[0]?.slug ?? '');
  const { markVisited, markCompleted, isCompleted } = useProgress();
  const [editorValue, setEditorValue] = useState('');
  const [showingSolution, setShowingSolution] = useState(false);
  const [errors, setErrors] = useState<editor.IMarker[]>([]);
  const [panelCollapsed, setPanelCollapsed] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const prevSlugRef = useRef(currentSlug);
  const solvedSlugs = useRef<Set<string>>(new Set());

  const currentLesson = lessons.find(l => l.slug === currentSlug);

  // Seed editor when lesson changes
  useEffect(() => {
    if (currentLesson && prevSlugRef.current !== currentSlug) {
      setEditorValue(currentLesson.starter);
      setShowingSolution(false);
      prevSlugRef.current = currentSlug;
    }
  }, [currentLesson, currentSlug]);

  // Initial seed
  useEffect(() => {
    if (currentLesson && editorValue === '') {
      setEditorValue(currentLesson.starter);
      markVisited(currentLesson.slug);
    }
  }, []);

  const handleSelectLesson = useCallback((slug: string) => {
    setCurrentSlug(slug);
    const lesson = lessons.find(l => l.slug === slug);
    if (lesson) {
      markVisited(slug);
      setEditorValue(lesson.starter);
      setShowingSolution(false);
      prevSlugRef.current = slug;
    }
  }, [markVisited]);

  const handleReset = useCallback(() => {
    if (currentLesson) {
      setEditorValue(currentLesson.starter);
      setShowingSolution(false);
    }
  }, [currentLesson]);

  const handleShowSolution = useCallback(() => {
    if (!currentLesson) return;
    if (showingSolution) {
      setEditorValue(currentLesson.starter);
      setShowingSolution(false);
    } else {
      setEditorValue(currentLesson.solution);
      setShowingSolution(true);
      markCompleted(currentLesson.slug);
    }
  }, [currentLesson, showingSolution, markCompleted]);

  const handleErrorCheck = useCallback((value: string) => {
    const monaco = (window as any).monaco;
    if (!monaco) return;

    const model = monaco.editor.getModels()[0];
    if (!model) return;

    const markers = monaco.editor.getModelMarkers({ resource: model.uri });
    setErrors(markers);

    // Show success toast if no errors and value differs from starter
    if (currentLesson && markers.length === 0 && value !== currentLesson.starter && value.trim().length > 0) {
      markCompleted(currentLesson.slug);
      if (!solvedSlugs.current.has(currentLesson.slug)) {
        solvedSlugs.current.add(currentLesson.slug);
        setShowSuccess(true);
      }
    } else {
      setShowSuccess(false);
    }
  }, [currentLesson, markCompleted]);

  const handleChange = useCallback((value: string | undefined) => {
    const v = value ?? '';
    setEditorValue(v);
    // Delay error check slightly for Monaco to process
    setTimeout(() => handleErrorCheck(v), 300);
  }, [handleErrorCheck]);

  const handleNextLesson = useCallback(() => {
    const idx = lessons.findIndex(l => l.slug === currentSlug);
    if (idx < lessons.length - 1) {
      handleSelectLesson(lessons[idx + 1].slug);
    }
    setShowSuccess(false);
  }, [currentSlug, handleSelectLesson]);

  if (!currentLesson) {
    return <div className="app-empty">No lessons found</div>;
  }

  return (
    <div className="app">
      <div className={`app__sidebar ${sidebarCollapsed ? 'app__sidebar--collapsed' : ''}`}>
        <Sidebar
          tracks={tracks}
          currentSlug={currentSlug}
          onSelect={handleSelectLesson}
          collapsed={sidebarCollapsed}
          onToggleCollapse={() => setSidebarCollapsed(c => !c)}
        />
      </div>
      <div className="app__main">
        <TopNav
          tracks={tracks}
          currentTrack={currentLesson.track}
          currentOrder={currentLesson.order}
        />
        <SplitPane
          left={
            <div className="app__lesson">
              <LessonContent body={currentLesson.body} />
            </div>
          }
          right={
            <div className="app__editor-area">
              <SuccessToast
                show={showSuccess}
                onNext={handleNextLesson}
                onDismiss={() => setShowSuccess(false)}
              />
              <MonacoEditor
                value={editorValue}
                onChange={handleChange}
                errors={errors}
              />
              <EditorToolbar
                onReset={handleReset}
                onShowSolution={handleShowSolution}
                showingSolution={showingSolution}
              />
              <ErrorPanel
                errors={errors}
                collapsed={panelCollapsed}
                onToggle={() => setPanelCollapsed(p => !p)}
              />
            </div>
          }
        />
      </div>
    </div>
  );
}
