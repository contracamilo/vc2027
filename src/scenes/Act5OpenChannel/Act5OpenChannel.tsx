import { Sprite } from '@/animation';
import { Circle } from '@/scenes/primitives';
import { Palette, StageDimensions, Typography } from '@/scenes/constants';
import { Easing, clamp, lerp } from '@/utils';

export function Act5OpenChannel() {
  const { width: W } = StageDimensions;

  return (
    <Sprite start={15.2} end={18}>
      {({ localTime: t }) => {
        const sweepT = clamp(t / 0.7, 0, 1);
        const sweepE = Easing.easeOutQuart(sweepT);
        const sweepX = lerp(W, W * 0.42, sweepE);

        const headIn = clamp((t - 0.5) / 0.6, 0, 1);
        const headE = Easing.easeOutCubic(headIn);
        const leftIn = clamp((t - 0.7) / 0.6, 0, 1);

        const moonR = lerp(0, 130, Easing.easeOutBack(clamp((t - 0.3) / 0.8, 0, 1)));
        const moonX = W * 0.78;
        const moonY = 230;

        return (
          <>
            <div
              style={{
                position: 'absolute',
                left: sweepX,
                top: 0,
                bottom: 0,
                right: 0,
                background: Palette.red,
              }}
            />
            <div
              style={{
                position: 'absolute',
                left: 0,
                top: 220,
                width: lerp(0, W * 0.42, sweepE),
                height: 4,
                background: Palette.red,
              }}
            />

            <Circle x={moonX} y={moonY} r={moonR} fill={Palette.black} />
            <Circle
              x={moonX}
              y={moonY}
              r={moonR + 8}
              stroke={Palette.black}
              strokeWidth={1}
              opacity={0.7}
            />

            <div
              style={{
                position: 'absolute',
                right: 90,
                bottom: 110,
                opacity: headE,
                transform: `translateY(${(1 - headE) * 20}px)`,
                textAlign: 'right',
              }}
            >
              <div
                style={{
                  fontFamily: Typography.mono,
                  fontSize: 12,
                  color: Palette.paper,
                  letterSpacing: '0.4em',
                  marginBottom: 14,
                  opacity: 0.85,
                }}
              >
                STATUS · 2026.Q3
              </div>
              <div
                style={{
                  fontFamily: Typography.display,
                  fontSize: 96,
                  color: Palette.paper,
                  letterSpacing: '0.02em',
                  lineHeight: 0.88,
                  textTransform: 'uppercase',
                }}
              >
                OPEN
                <br />
                TO WORK
              </div>
            </div>

            <div
              style={{
                position: 'absolute',
                left: 90,
                bottom: 110,
                opacity: leftIn,
                transform: `translateY(${(1 - leftIn) * 20}px)`,
                maxWidth: 480,
              }}
            >
              <div
                style={{
                  fontFamily: Typography.mono,
                  fontSize: 11,
                  color: Palette.red,
                  letterSpacing: '0.4em',
                  marginBottom: 14,
                }}
              >
                // CHANNEL · OPEN
              </div>
              <div
                style={{
                  fontFamily: Typography.cond,
                  fontSize: 30,
                  color: Palette.paper,
                  letterSpacing: '0.08em',
                  lineHeight: 1.5,
                  fontWeight: 700,
                  textTransform: 'uppercase',
                }}
              >
                K@VOLKOV.DEV
                <br />
                GITHUB.COM/KVOLKOV
                <br />
                <span style={{ color: Palette.red }}>→</span> VOLKOV.DEV
              </div>
            </div>

            <div style={{ position: 'absolute', left: 90, top: 170, opacity: leftIn }}>
              <div
                style={{
                  fontFamily: Typography.display,
                  fontSize: 240,
                  color: Palette.paper,
                  letterSpacing: '-0.02em',
                  lineHeight: 0.85,
                  opacity: 0.9,
                }}
              >
                05
              </div>
              <div
                style={{
                  fontFamily: Typography.mono,
                  fontSize: 11,
                  color: Palette.paper,
                  letterSpacing: '0.4em',
                  marginTop: -8,
                  opacity: 0.55,
                }}
              >
                FINAL · END OF TRANSMISSION
              </div>
            </div>
          </>
        );
      }}
    </Sprite>
  );
}
