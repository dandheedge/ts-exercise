import { createContext, useContext, useState, useCallback, type ReactNode } from 'react';
import type { LessonMeta } from '../lib/types';

interface ProgressState {
  visited: Set<string>;
  completed: Set<string>;
  markVisited: (slug: string) => void;
  markCompleted: (slug: string) => void;
  isVisited: (slug: string) => boolean;
  isCompleted: (slug: string) => boolean;
}

const ProgressContext = createContext<ProgressState | null>(null);

export function ProgressProvider({ children }: { children: ReactNode }) {
  const [visited, setVisited] = useState<Set<string>>(new Set());
  const [completed, setCompleted] = useState<Set<string>>(new Set());

  const markVisited = useCallback((slug: string) => {
    setVisited(prev => {
      if (prev.has(slug)) return prev;
      const next = new Set(prev);
      next.add(slug);
      return next;
    });
  }, []);

  const markCompleted = useCallback((slug: string) => {
    setCompleted(prev => {
      if (prev.has(slug)) return prev;
      const next = new Set(prev);
      next.add(slug);
      return next;
    });
  }, []);

  const isVisited = useCallback((slug: string) => visited.has(slug), [visited]);
  const isCompleted = useCallback((slug: string) => completed.has(slug), [completed]);

  return (
    <ProgressContext.Provider value={{ visited, completed, markVisited, markCompleted, isVisited, isCompleted }}>
      {children}
    </ProgressContext.Provider>
  );
}

export function useProgress() {
  const ctx = useContext(ProgressContext);
  if (!ctx) throw new Error('useProgress must be used within ProgressProvider');
  return ctx;
}
