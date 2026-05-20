import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import { clamp } from '@/utils';
import { formatTime } from '@/helpers';
import styles from './PlaybackBar.module.scss';

export interface PlaybackBarProps {
  time: number;
  duration: number;
  playing: boolean;
  onPlayPause: () => void;
  onReset: () => void;
  onSeek: (time: number) => void;
  onHover: (time: number | null) => void;
}

export function PlaybackBar({
  time,
  duration,
  playing,
  onPlayPause,
  onReset,
  onSeek,
  onHover,
}: PlaybackBarProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [dragging, setDragging] = useState(false);

  const timeFromEvent = useCallback(
    (e: { clientX: number }) => {
      const track = trackRef.current;
      if (!track) return 0;
      const rect = track.getBoundingClientRect();
      const x = clamp((e.clientX - rect.left) / rect.width, 0, 1);
      return x * duration;
    },
    [duration],
  );

  const onTrackMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!trackRef.current) return;
    const t = timeFromEvent(e);
    if (dragging) onSeek(t);
    else onHover(t);
  };

  const onTrackLeave = () => {
    if (!dragging) onHover(null);
  };

  const onTrackDown = (e: React.MouseEvent<HTMLDivElement>) => {
    setDragging(true);
    onSeek(timeFromEvent(e));
    onHover(null);
  };

  useEffect(() => {
    if (!dragging) return;
    const onUp = () => setDragging(false);
    const onMove = (e: MouseEvent) => {
      if (!trackRef.current) return;
      onSeek(timeFromEvent(e));
    };
    window.addEventListener('mouseup', onUp);
    window.addEventListener('mousemove', onMove);
    return () => {
      window.removeEventListener('mouseup', onUp);
      window.removeEventListener('mousemove', onMove);
    };
  }, [dragging, timeFromEvent, onSeek]);

  const pct = duration > 0 ? (time / duration) * 100 : 0;

  return (
    <div className={styles.bar}>
      <IconButton onClick={onReset} title="Return to start (0)">
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
          <path
            d="M3 2v10M12 2L5 7l7 5V2z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
            strokeLinecap="round"
          />
        </svg>
      </IconButton>

      <IconButton onClick={onPlayPause} title="Play/pause (space)">
        {playing ? (
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <rect x="3" y="2" width="3" height="10" fill="currentColor" />
            <rect x="8" y="2" width="3" height="10" fill="currentColor" />
          </svg>
        ) : (
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <path d="M3 2l9 5-9 5V2z" fill="currentColor" />
          </svg>
        )}
      </IconButton>

      <div className={`${styles.time} ${styles.right}`}>{formatTime(time)}</div>

      <div
        ref={trackRef}
        className={styles.track}
        onMouseMove={onTrackMove}
        onMouseLeave={onTrackLeave}
        onMouseDown={onTrackDown}
      >
        <div className={styles.trackBase} />
        <div className={styles.trackFill} style={{ width: `${pct}%` }} />
        <div className={styles.handle} style={{ left: `${pct}%` }} />
      </div>

      <div className={`${styles.time} ${styles.left}`}>{formatTime(duration)}</div>
    </div>
  );
}

interface IconButtonProps {
  children: ReactNode;
  onClick: () => void;
  title: string;
}

function IconButton({ children, onClick, title }: IconButtonProps) {
  return (
    <button type="button" className={styles.iconButton} onClick={onClick} title={title}>
      {children}
    </button>
  );
}
