import { useTime } from '@/animation';
import { Palette, Typography } from '@/scenes/constants';

interface Act {
  s: number;
  e: number;
  label: string;
}

const acts: readonly Act[] = [
  { s: 0, e: 3.8, label: '01 · TRANSMISSION' },
  { s: 3.6, e: 7.4, label: '02 · CELESTIAL · BODIES' },
  { s: 7.2, e: 11.6, label: '03 · ECLIPSE' },
  { s: 11.4, e: 15.4, label: '04 · ORBIT · STACK' },
  { s: 15.2, e: 18, label: '05 · OPEN · CHANNEL' },
];

export function ActIndex() {
  const t = useTime();
  const current = acts.find((a) => t >= a.s && t <= a.e) ?? acts[acts.length - 1];
  return (
    <div
      style={{
        position: 'absolute',
        right: 44,
        top: 70,
        fontFamily: Typography.mono,
        fontSize: 10,
        color: Palette.red,
        letterSpacing: '0.3em',
        textTransform: 'uppercase',
      }}
    >
      {current.label}
    </div>
  );
}

export const __testing = { acts };
