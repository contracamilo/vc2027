import { Typography } from '@/scenes/constants';

export interface LabelProps {
  x: number;
  y: number;
  num: string;
  name: string;
  mass: string;
  color: string;
  align?: 'left' | 'right';
}

export function Label({ x, y, num, name, mass, color, align = 'left' }: LabelProps) {
  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y,
        transform: align === 'right' ? 'translateX(-100%)' : 'none',
        textAlign: align,
        fontFamily: Typography.mono,
        color,
        letterSpacing: '0.16em',
        textTransform: 'uppercase',
      }}
    >
      <div style={{ fontSize: 11, opacity: 0.7 }}>OBJ ·{num}</div>
      <div
        style={{
          fontFamily: Typography.cond,
          fontSize: 22,
          letterSpacing: '0.06em',
          lineHeight: 1.1,
          fontWeight: 700,
          marginTop: 2,
        }}
      >
        {name}
      </div>
      <div style={{ fontSize: 10, opacity: 0.55, marginTop: 4 }}>M = {mass} kg</div>
    </div>
  );
}
