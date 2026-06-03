import { useProgress } from '../../context/ProgressContext';
import type { Track } from '../../lib/types';
import './TopNav.css';

interface TopNavProps {
  tracks: Track[];
  currentTrack: string;
  currentOrder: number;
}

export function TopNav({ tracks, currentTrack, currentOrder }: TopNavProps) {
  const { isCompleted } = useProgress();
  const totalLessons = tracks.reduce((sum, t) => sum + t.lessons.length, 0);
  const completedCount = tracks.reduce(
    (sum, t) => sum + t.lessons.filter(l => isCompleted(l.slug)).length,
    0
  );
  const progress = totalLessons > 0 ? (completedCount / totalLessons) * 100 : 0;

  const currentLesson = tracks
    .find(t => t.slug === currentTrack)
    ?.lessons.find(l => l.order === currentOrder);

  return (
    <header className="topnav">
      <div className="topnav__progress">
        <div className="topnav__progress-fill" style={{ width: `${progress}%` }} />
      </div>
      <div className="topnav__content">
        <span className="topnav__track">{currentTrack}</span>
        {currentLesson && (
          <>
            <span className="topnav__sep">/</span>
            <span className="topnav__lesson">{currentLesson.title}</span>
          </>
        )}
      </div>
    </header>
  );
}
