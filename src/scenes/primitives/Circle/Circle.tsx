import type { CSSProperties } from 'react';

export interface CircleProps {
  x: number;
  y: number;
  r: number;
  fill?: string;
  stroke?: string;
  strokeWidth?: number;
  opacity?: number;
  blur?: number;
  style?: CSSProperties;
}

export function Circle({
  x,
  y,
  r,
  fill,
  stroke,
  strokeWidth = 0,
  opacity = 1,
  blur = 0,
  style,
}: CircleProps) {
  const size = r * 2;
  return (
    <div
      style={{
        position: 'absolute',
        left: x - r,
        top: y - r,
        width: size,
        height: size,
        borderRadius: '50%',
        background: fill || 'transparent',
        border: stroke ? `${strokeWidth}px solid ${stroke}` : 'none',
        boxSizing: 'border-box',
        opacity,
        filter: blur ? `blur(${blur}px)` : undefined,
        ...style,
      }}
    />
  );
}
