import { Sprite } from '@/animation';
import { Circle, StatBlock } from '@/scenes/primitives';
import { Palette, StageDimensions, Typography } from '@/scenes/constants';
import { Easing, clamp, lerp } from '@/utils';
import { skills } from '@/data';

export function Act4Orbit() {
  const { width: W, height: H } = StageDimensions;

  return (
    <Sprite start={11.4} end={15.4}>
      {({ localTime: t }) => {
        const inT = clamp(t / 0.9, 0, 1);
        const outT = clamp((t - 3.4) / 0.6, 0, 1);
        const op = inT * (1 - outT);

        const cx = W / 2;
        const cy = H / 2;
        const coreR = 90;

        const rotate = t * 22;

        const orbit1R = 200;
        const orbit2R = 280;

        const angA = t * 1.4;
        const oax = cx + Math.cos(angA) * orbit1R;
        const oay = cy + Math.sin(angA) * orbit1R * 0.42;
        const angB = -t * 0.9 + 1.7;
        const obx = cx + Math.cos(angB) * orbit2R;
        const oby = cy + Math.sin(angB) * orbit2R * 0.48;

        const projects = Math.floor(
          lerp(0, 47, Easing.easeOutCubic(clamp(t / 2.2, 0, 1))),
        );
        const commits = Math.floor(
          lerp(0, 12482, Easing.easeOutCubic(clamp(t / 2.4, 0, 1))),
        );
        const years = Math.floor(
          lerp(0, 9, Easing.easeOutCubic(clamp(t / 2.0, 0, 1))),
        );

        return (
          <div style={{ position: 'absolute', inset: 0, opacity: op }}>
            <div
              style={{
                position: 'absolute',
                left: cx - orbit1R,
                top: cy - orbit1R * 0.42,
                width: orbit1R * 2,
                height: orbit1R * 0.42 * 2,
                border: `1px dashed ${Palette.dim}`,
                borderRadius: '50%',
                transform: `rotate(${rotate * 0.1}deg)`,
              }}
            />
            <div
              style={{
                position: 'absolute',
                left: cx - orbit2R,
                top: cy - orbit2R * 0.48,
                width: orbit2R * 2,
                height: orbit2R * 0.48 * 2,
                border: `1px solid ${Palette.dimRed}`,
                borderRadius: '50%',
              }}
            />

            <Circle x={cx} y={cy} r={coreR} fill={Palette.red} />
            <Circle
              x={cx}
              y={cy}
              r={coreR + 12}
              stroke={Palette.red}
              strokeWidth={1}
              opacity={0.45}
            />
            <div
              style={{
                position: 'absolute',
                left: cx,
                top: cy,
                transform: 'translate(-50%, -50%)',
                fontFamily: Typography.display,
                fontSize: 38,
                color: Palette.black,
                letterSpacing: '0.06em',
              }}
            >
              K·V
            </div>

            <Circle x={oax} y={oay} r={14} fill={Palette.paper} />
            <Circle x={obx} y={oby} r={22} stroke={Palette.paper} strokeWidth={2} />
            <Circle x={obx} y={oby} r={4} fill={Palette.paper} />

            {skills.map((s, i) => {
              const a = -t * 0.45 + (i / skills.length) * Math.PI * 2;
              const r = orbit2R + 70;
              const sx = cx + Math.cos(a) * r;
              const sy = cy + Math.sin(a) * r * 0.55;
              const appear = clamp((t - 0.4 - i * 0.08) / 0.4, 0, 1);
              return (
                <div
                  key={s}
                  style={{
                    position: 'absolute',
                    left: sx,
                    top: sy,
                    transform: 'translate(-50%, -50%)',
                    fontFamily: Typography.cond,
                    fontSize: 22,
                    color: i % 3 === 0 ? Palette.red : Palette.paper,
                    letterSpacing: '0.22em',
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    opacity: appear,
                    whiteSpace: 'nowrap',
                  }}
                >
                  {s}
                </div>
              );
            })}

            <StatBlock x={70} y={150} label="PROJECTS" value={String(projects).padStart(2, '0')} />
            <StatBlock x={70} y={290} label="COMMITS / YR" value={String(commits)} />
            <StatBlock x={70} y={430} label="YEARS / FIELD" value={String(years).padStart(2, '0')} />

            <div
              style={{
                position: 'absolute',
                right: 90,
                top: 170,
                textAlign: 'right',
                fontFamily: Typography.display,
                fontSize: 44,
                color: Palette.paper,
                letterSpacing: '0.04em',
                lineHeight: 1.0,
                textTransform: 'uppercase',
              }}
            >
              STACK <span style={{ color: Palette.red }}>/</span>
              <br />
              SURFACE <span style={{ color: Palette.red }}>/</span>
              <br />
              SYSTEMS
            </div>
            <div
              style={{
                position: 'absolute',
                right: 90,
                top: 380,
                textAlign: 'right',
                fontFamily: Typography.mono,
                fontSize: 11,
                color: Palette.dim,
                letterSpacing: '0.3em',
                textTransform: 'uppercase',
                maxWidth: 280,
              }}
            >
              — operator of distributed
              <br />
              machines, builder of
              <br />
              durable interfaces.
            </div>
          </div>
        );
      }}
    </Sprite>
  );
}
