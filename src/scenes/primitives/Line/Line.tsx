import { Palette } from '@/scenes/constants';

export interface LineProps {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  color?: string;
  width?: number;
  opacity?: number;
  dash?: readonly [number, number];
}

export function Line({
  x1,
  y1,
  x2,
  y2,
  color = Palette.paper,
  width = 1,
  opacity = 1,
  dash,
}: LineProps) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.sqrt(dx * dx + dy * dy);
  const angle = (Math.atan2(dy, dx) * 180) / Math.PI;
  const dashImg = dash
    ? `repeating-linear-gradient(90deg, ${color} 0 ${dash[0]}px, transparent ${dash[0]}px ${dash[0] + dash[1]}px)`
    : undefined;

  return (
    <div
      style={{
        position: 'absolute',
        left: x1,
        top: y1 - width / 2,
        width: len,
        height: width,
        background: dash ? undefined : color,
        backgroundImage: dashImg,
        transformOrigin: '0 50%',
        transform: `rotate(${angle}deg)`,
        opacity,
      }}
    />
  );
}
