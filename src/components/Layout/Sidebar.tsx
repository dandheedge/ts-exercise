import type { Track, LessonMeta } from '../../lib/types';
import { useProgress } from '../../context/ProgressContext';
import './Sidebar.css';

interface SidebarProps {
  tracks: Track[];
  currentSlug: string;
  onSelect: (slug: string) => void;
  collapsed?: boolean;
  onToggleCollapse?: () => void;
}

export function Sidebar({ tracks, currentSlug, onSelect, collapsed, onToggleCollapse }: SidebarProps) {
  const { isVisited, isCompleted } = useProgress();
  const totalLessons = tracks.reduce((sum, t) => sum + t.lessons.length, 0);
  const completedCount = tracks.reduce(
    (sum, t) => sum + t.lessons.filter(l => isCompleted(l.slug)).length,
    0
  );
  const progress = totalLessons > 0 ? (completedCount / totalLessons) * 100 : 0;

  return (
    <aside className={`sidebar ${collapsed ? 'sidebar--collapsed' : ''}`}>
      <div className="sidebar__header">
        <div className="sidebar__header-row">
          {!collapsed && <h1 className="sidebar__title">ts can do what</h1>}
          {onToggleCollapse && (
            <button className="sidebar-toggle" onClick={onToggleCollapse} title={collapsed ? 'Expand' : 'Collapse'}>
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                {collapsed ? (
                  <path d="M5 2L10 7L5 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                ) : (
                  <path d="M9 2L4 7L9 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                )}
              </svg>
            </button>
          )}
        </div>
        {!collapsed && (
          <>
            <div className="sidebar__progress-bar">
              <div className="sidebar__progress-fill" style={{ width: `${progress}%` }} />
            </div>
            <span className="sidebar__progress-text">{completedCount}/{totalLessons} completed</span>
          </>
        )}
      </div>

      {!collapsed && (
      <nav className="sidebar__tracks">
        {tracks.map(track => (
          <TrackSection
            key={track.slug}
            track={track}
            currentSlug={currentSlug}
            onSelect={onSelect}
            isVisited={isVisited}
            isCompleted={isCompleted}
          />
        ))}
      </nav>
      )}
    </aside>
  );
}

function TrackSection({
  track,
  currentSlug,
  onSelect,
  isVisited,
  isCompleted,
}: {
  track: Track;
  currentSlug: string;
  onSelect: (slug: string) => void;
  isVisited: (s: string) => boolean;
  isCompleted: (s: string) => boolean;
}) {
  const allDone = track.lessons.every(l => isCompleted(l.slug));
  const hasActive = track.lessons.some(l => l.slug === currentSlug);

  return (
    <div className={`track ${hasActive ? 'track--active' : ''}`}>
      <div className="track__header">
        <span className="track__name">{track.name}</span>
        {allDone && <span className="track__badge">Done</span>}
      </div>
      <ul className="track__lessons">
        {track.lessons.map(lesson => (
          <LessonItem
            key={lesson.slug}
            lesson={lesson}
            isActive={lesson.slug === currentSlug}
            isVisited={isVisited(lesson.slug)}
            isCompleted={isCompleted(lesson.slug)}
            onSelect={onSelect}
          />
        ))}
      </ul>
    </div>
  );
}

function LessonItem({
  lesson,
  isActive,
  isVisited,
  isCompleted,
  onSelect,
}: {
  lesson: LessonMeta;
  isActive: boolean;
  isVisited: boolean;
  isCompleted: boolean;
  onSelect: (slug: string) => void;
}) {
  return (
    <li>
      <button
        className={`lesson-item ${isActive ? 'lesson-item--active' : ''} ${isVisited ? 'lesson-item--visited' : ''}`}
        onClick={() => onSelect(lesson.slug)}
      >
        <span className="lesson-item__indicator" />
        <span className="lesson-item__title">{lesson.title}</span>
        {isCompleted && <span className="lesson-item__check">&#10003;</span>}
      </button>
    </li>
  );
}
