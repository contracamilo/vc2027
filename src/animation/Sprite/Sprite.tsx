import { SpriteContext } from '@/animation/SpriteContext';
import { useTimeline } from '@/animation/TimelineContext';
import type { SpriteChildren, SpriteContextValue } from '@/types';
import { clamp } from '@/utils';

export interface SpriteProps {
  start?: number;
  end?: number;
  keepMounted?: boolean;
  children: SpriteChildren;
}

export function Sprite({
  start = 0,
  end = Infinity,
  keepMounted = false,
  children,
}: SpriteProps) {
  const { time } = useTimeline();
  const visible = time >= start && time <= end;

  if (!visible && !keepMounted) return null;

  const duration = end - start;
  const localTime = Math.max(0, time - start);
  const progress =
    duration > 0 && Number.isFinite(duration) ? clamp(localTime / duration, 0, 1) : 0;

  const value: SpriteContextValue = { localTime, progress, duration, visible };

  return (
    <SpriteContext.Provider value={value}>
      {typeof children === 'function' ? children(value) : children}
    </SpriteContext.Provider>
  );
}
