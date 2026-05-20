import { Sprite } from '@/animation';
import { Palette, Typography } from '@/scenes/constants';
import { Easing, clamp, interpolate } from '@/utils';

export function Act1Transmission() {
  return (
    <Sprite start={0} end={3.8}>
      {({ localTime, progress }) => {
        const ringStarts = [0.2, 0.9, 1.6, 2.3, 3.0];
        const rings = ringStarts.map((start, i) => {
          if (localTime < start) return null;
          const t = Math.min((localTime - start) / 1.5, 1);
          const size = 40 + t * 760;
          const op = (1 - t) * 0.55;
          return (
            <div
              key={i}
              style={{
                position: 'absolute',
                left: '50%',
                top: '50%',
                width: size,
                height: size,
                marginLeft: -size / 2,
                marginTop: -size / 2,
                border: `1.5px solid ${Palette.red}`,
                borderRadius: '50%',
                opacity: op,
              }}
            />
          );
        });

        const dotScale = interpolate([0, 0.35, 0.9], [0, 1.4, 1], Easing.easeOutBack)(
          progress,
        );
        const wordIn = clamp((localTime - 0.5) / 0.6, 0, 1);
        const wordOut = clamp((localTime - 3.0) / 0.6, 0, 1);
        const wordOpacity = wordIn * (1 - wordOut);

        return (
          <>
            {rings}
            <div
              style={{
                position: 'absolute',
                left: '50%',
                top: '50%',
                width: 18,
                height: 18,
                marginLeft: -9,
                marginTop: -9,
                background: Palette.red,
                borderRadius: '50%',
                transform: `scale(${dotScale})`,
                boxShadow: `0 0 40px ${Palette.red}, 0 0 80px rgba(214,36,43,0.4)`,
              }}
            />
            <div
              style={{
                position: 'absolute',
                left: '50%',
                top: '50%',
                width: 200,
                height: 1,
                marginLeft: -100,
                background: `linear-gradient(90deg, transparent, ${Palette.dimRed} 20%, ${Palette.dimRed} 80%, transparent)`,
                opacity: wordIn,
              }}
            />
            <div
              style={{
                position: 'absolute',
                left: '50%',
                top: '50%',
                width: 1,
                height: 200,
                marginTop: -100,
                background: `linear-gradient(180deg, transparent, ${Palette.dimRed} 20%, ${Palette.dimRed} 80%, transparent)`,
                opacity: wordIn,
              }}
            />
            <div
              style={{
                position: 'absolute',
                left: '50%',
                top: 'calc(50% + 130px)',
                transform: `translate(-50%, ${(1 - wordIn) * 20}px)`,
                opacity: wordOpacity,
                fontFamily: Typography.display,
                fontSize: 78,
                letterSpacing: '0.32em',
                color: Palette.paper,
                textTransform: 'uppercase',
              }}
            >
              SIGNAL
            </div>
            <div
              style={{
                position: 'absolute',
                left: '50%',
                top: 'calc(50% + 215px)',
                transform: `translate(-50%, ${(1 - wordIn) * 10}px)`,
                opacity: wordOpacity * 0.8,
                fontFamily: Typography.mono,
                fontSize: 12,
                letterSpacing: '0.4em',
                color: Palette.paper,
                textTransform: 'uppercase',
              }}
            >
              ACQUIRED · 03 OBJECTS INBOUND
            </div>
            <div
              style={{
                position: 'absolute',
                left: '50%',
                top: 100,
                transform: 'translateX(-50%)',
                display: 'flex',
                gap: 6,
                alignItems: 'center',
                opacity: wordIn,
              }}
            >
              {[8, 8, 24, 8, 24, 24, 8, 24, 8, 8, 24].map((w, i) => (
                <div
                  key={i}
                  style={{
                    width: w,
                    height: 4,
                    background: i % 3 === 0 ? Palette.red : Palette.paper,
                    opacity: localTime > 0.5 + i * 0.08 ? 1 : 0,
                    transition: 'opacity 120ms',
                  }}
                />
              ))}
            </div>
          </>
        );
      }}
    </Sprite>
  );
}
