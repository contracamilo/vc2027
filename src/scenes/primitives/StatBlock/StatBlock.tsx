import { Palette, Typography } from '@/scenes/constants';

export interface StatBlockProps {
  x: number;
  y: number;
  label: string;
  value: string;
}

export function StatBlock({ x, y, label, value }: StatBlockProps) {
  return (
    <div style={{ position: 'absolute', left: x, top: y }}>
      <div
        style={{
          fontFamily: Typography.mono,
          fontSize: 10,
          color: Palette.paper,
          letterSpacing: '0.3em',
          opacity: 0.5,
          textTransform: 'uppercase',
          marginBottom: 4,
        }}
      >
        {label}
      </div>
      <div
        style={{
          fontFamily: Typography.display,
          fontSize: 42,
          color: Palette.paper,
          letterSpacing: '0.04em',
          lineHeight: 1,
          fontVariantNumeric: 'tabular-nums',
        }}
      >
        {value}
      </div>
      <div style={{ width: 60, height: 3, background: Palette.red, marginTop: 8 }} />
    </div>
  );
}
