import { useTime } from '@/animation';
import { Palette, StageDimensions, Typography } from '@/scenes/constants';

export function Hud() {
  const t = useTime();
  const blink = Math.floor(t * 2) % 2 === 0;
  const tickCount = String(Math.floor(t * 1000)).padStart(6, '0');
  const { width: W, height: H } = StageDimensions;

  return (
    <>
      <div
        style={{
          position: 'absolute',
          inset: 22,
          border: `1px solid ${Palette.dim}`,
          pointerEvents: 'none',
        }}
      />
      {[
        [22, 22],
        [W - 22, 22],
        [22, H - 22],
        [W - 22, H - 22],
      ].map(([cx, cy], i) => (
        <div
          key={i}
          style={{
            position: 'absolute',
            left: cx - 6,
            top: cy - 6,
            width: 12,
            height: 12,
            borderTop: i < 2 ? `2px solid ${Palette.red}` : 'none',
            borderBottom: i >= 2 ? `2px solid ${Palette.red}` : 'none',
            borderLeft: i % 2 === 0 ? `2px solid ${Palette.red}` : 'none',
            borderRight: i % 2 === 1 ? `2px solid ${Palette.red}` : 'none',
          }}
        />
      ))}
      <div
        style={{
          position: 'absolute',
          top: 40,
          left: 44,
          right: 44,
          display: 'flex',
          justifyContent: 'space-between',
          fontFamily: Typography.mono,
          fontSize: 11,
          color: Palette.paper,
          letterSpacing: '0.18em',
          textTransform: 'uppercase',
        }}
      >
        <div style={{ display: 'flex', gap: 18 }}>
          <span style={{ color: Palette.red }}>● TRANSMISSION</span>
          <span style={{ opacity: 0.55 }}>2026.05.18 / 14:22:07 UTC</span>
        </div>
        <div style={{ display: 'flex', gap: 18, alignItems: 'center' }}>
          <span style={{ opacity: 0.55 }}>FRAME {tickCount}</span>
          <span
            style={{
              display: 'inline-block',
              width: 8,
              height: 8,
              borderRadius: '50%',
              background: blink ? Palette.red : 'transparent',
              border: `1px solid ${Palette.red}`,
            }}
          />
          <span style={{ color: Palette.red, fontWeight: 700 }}>REC</span>
        </div>
      </div>
      <div
        style={{
          position: 'absolute',
          bottom: 40,
          left: 44,
          right: 44,
          display: 'flex',
          justifyContent: 'space-between',
          fontFamily: Typography.mono,
          fontSize: 11,
          color: Palette.paper,
          letterSpacing: '0.18em',
          textTransform: 'uppercase',
          opacity: 0.55,
        }}
      >
        <span>LAT 55°45′N LON 37°37′E</span>
        <span>CH-01 / SIGNAL +24dB</span>
        <span>v.2026.05</span>
      </div>
      <div
        style={{
          position: 'absolute',
          left: 40,
          top: '50%',
          transform: 'translate(-50%, -50%) rotate(-90deg)',
          fontFamily: Typography.mono,
          fontSize: 10,
          color: Palette.dim,
          letterSpacing: '0.5em',
          textTransform: 'uppercase',
          whiteSpace: 'nowrap',
        }}
      >
        engineer · инженер · portfolio
      </div>
    </>
  );
}
