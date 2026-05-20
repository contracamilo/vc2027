import { Sprite } from '@/animation';
import { Circle } from '@/scenes/primitives';
import { Palette, StageDimensions, Typography } from '@/scenes/constants';
import { Easing, clamp, lerp } from '@/utils';

export function Act3Eclipse() {
  const { width: W, height: H } = StageDimensions;

  return (
    <Sprite start={7.2} end={11.6}>
      {({ localTime: t }) => {
        const sunIn = clamp(t / 0.8, 0, 1);
        const sunR = lerp(300, 220, Easing.easeInOutCubic(sunIn));
        const sunX = lerp(W / 2 + 200, W / 2, Easing.easeInOutCubic(sunIn));
        const sunY = H / 2;

        const moonStart = 0.7;
        const moonT = clamp((t - moonStart) / 1.4, 0, 1);
        const moonE = Easing.easeInOutCubic(moonT);
        const moonX = lerp(-200, W / 2, moonE);
        const moonR = 220;

        const coverage = clamp(1 - Math.abs(moonX - sunX) / sunR, 0, 1);
        const coronaIntensity = coverage;

        const nameT = clamp((t - 1.8) / 0.7, 0, 1);
        const nameE = Easing.easeOutCubic(nameT);
        const nameOut = clamp((t - 3.8) / 0.5, 0, 1);
        const nameOp = nameE * (1 - nameOut);

        const barT = clamp((t - 1.6) / 0.6, 0, 1);

        return (
          <>
            <Circle x={sunX} y={sunY} r={sunR} fill={Palette.red} opacity={sunIn} />

            <div
              style={{
                position: 'absolute',
                left: sunX - sunR - 30,
                top: sunY - sunR - 30,
                width: (sunR + 30) * 2,
                height: (sunR + 30) * 2,
                borderRadius: '50%',
                border: `3px solid ${Palette.red}`,
                opacity: coronaIntensity * 0.85,
                boxShadow: `0 0 ${60 * coronaIntensity}px ${Palette.red}, inset 0 0 ${30 * coronaIntensity}px ${Palette.red}`,
                transform: `scale(${1 + coronaIntensity * 0.05})`,
              }}
            />
            <div
              style={{
                position: 'absolute',
                left: sunX - sunR - 70,
                top: sunY - sunR - 70,
                width: (sunR + 70) * 2,
                height: (sunR + 70) * 2,
                borderRadius: '50%',
                border: `1px solid ${Palette.red}`,
                opacity: coronaIntensity * 0.4,
              }}
            />

            <Circle x={moonX} y={sunY} r={moonR} fill={Palette.black} />
            <Circle
              x={moonX}
              y={sunY}
              r={moonR}
              stroke={Palette.red}
              strokeWidth={1}
              opacity={coronaIntensity * 0.8}
            />

            <div
              style={{
                position: 'absolute',
                left: 0,
                top: 110,
                width: lerp(0, W, Easing.easeOutQuart(barT)),
                height: 6,
                background: Palette.red,
                opacity: 1 - nameOut,
              }}
            />
            <div
              style={{
                position: 'absolute',
                right: 0,
                bottom: 110,
                width: lerp(0, W, Easing.easeOutQuart(barT)),
                height: 6,
                background: Palette.red,
                opacity: 1 - nameOut,
              }}
            />

            <div
              style={{
                position: 'absolute',
                left: '50%',
                top: '50%',
                transform: `translate(-50%, calc(-50% + ${(1 - nameE) * 16}px))`,
                opacity: nameOp,
                textAlign: 'center',
              }}
            >
              <div
                style={{
                  fontFamily: Typography.mono,
                  fontSize: 12,
                  color: Palette.red,
                  letterSpacing: '0.5em',
                  marginBottom: 18,
                }}
              >
                — TRANSMISSION RESOLVED —
              </div>
              <div
                style={{
                  fontFamily: Typography.display,
                  fontSize: 96,
                  color: Palette.paper,
                  letterSpacing: '0.08em',
                  lineHeight: 0.95,
                  textTransform: 'uppercase',
                }}
              >
                K · VOLKOV
              </div>
              <div
                style={{
                  fontFamily: Typography.cond,
                  fontSize: 22,
                  color: Palette.paper,
                  letterSpacing: '0.45em',
                  marginTop: 22,
                  fontWeight: 400,
                  textTransform: 'uppercase',
                }}
              >
                Systems&nbsp;·&nbsp;Engineer&nbsp;·&nbsp;2026
              </div>
            </div>
          </>
        );
      }}
    </Sprite>
  );
}
