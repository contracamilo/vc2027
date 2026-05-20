import { Sprite } from '@/animation';
import { Circle, Label, Line } from '@/scenes/primitives';
import { Palette, StageDimensions, Typography } from '@/scenes/constants';
import { Easing, clamp, lerp } from '@/utils';

const distance = (x1: number, y1: number, x2: number, y2: number) =>
  Math.round(Math.sqrt((x1 - x2) ** 2 + (y1 - y2) ** 2));

export function Act2Bodies() {
  const { width: W } = StageDimensions;

  return (
    <Sprite start={3.6} end={7.4}>
      {({ localTime: t }) => {
        const aIn = clamp(t / 1.0, 0, 1);
        const aE = Easing.easeOutCubic(aIn);
        const ax = lerp(W + 320, 920, aE);
        const ay = 280;
        const ar = 160;

        const bDelay = 0.3;
        const bIn = clamp((t - bDelay) / 1.0, 0, 1);
        const bE = Easing.easeOutCubic(bIn);
        const bx = lerp(-200, 360, bE);
        const by = lerp(-200, 420, bE);
        const br = 84;

        const cDelay = 0.6;
        const cIn = clamp((t - cDelay) / 0.9, 0, 1);
        const cE = Easing.easeOutCubic(cIn);
        const cx = 640;
        const cy = lerp(-100, 200, cE);
        const cr = 34;

        const exitT = clamp((t - 3.0) / 0.8, 0, 1);
        const exitDx = exitT * -60;
        const exitDy = exitT * -40;
        const exitScale = 1 - exitT * 0.1;

        const showLines = clamp((t - 1.6) / 0.6, 0, 1);

        const dAB = distance(ax, ay, bx, by);
        const dBC = distance(bx, by, cx, cy);
        const dAC = distance(ax, ay, cx, cy);

        const markers = [
          { x: (ax + bx) / 2, y: (ay + by) / 2, v: dAB, c: Palette.red },
          { x: (bx + cx) / 2, y: (by + cy) / 2, v: dBC, c: Palette.paper },
          { x: (ax + cx) / 2, y: (ay + cy) / 2, v: dAC, c: Palette.paper },
        ];

        return (
          <div
            style={{
              position: 'absolute',
              inset: 0,
              transform: `translate(${exitDx}px, ${exitDy}px) scale(${exitScale})`,
              opacity: 1 - clamp((t - 3.4) / 0.4, 0, 1),
            }}
          >
            <div style={{ opacity: showLines }}>
              <Line x1={ax} y1={ay} x2={bx} y2={by} color={Palette.dimRed} width={1} dash={[6, 6]} />
              <Line x1={bx} y1={by} x2={cx} y2={cy} color={Palette.dim} width={1} dash={[6, 6]} />
              <Line x1={ax} y1={ay} x2={cx} y2={cy} color={Palette.dim} width={1} dash={[4, 8]} />
              {markers.map((m, i) => (
                <div
                  key={i}
                  style={{
                    position: 'absolute',
                    left: m.x,
                    top: m.y,
                    transform: 'translate(-50%, -50%)',
                    background: Palette.black,
                    padding: '3px 6px',
                    fontFamily: Typography.mono,
                    fontSize: 10,
                    color: m.c,
                    letterSpacing: '0.15em',
                    border: `1px solid ${m.c}`,
                  }}
                >
                  Δ {String(m.v).padStart(4, '0')}
                </div>
              ))}
            </div>

            <Circle x={ax} y={ay} r={ar} fill={Palette.red} opacity={aIn} />
            <Circle
              x={ax}
              y={ay}
              r={ar + 14}
              stroke={Palette.red}
              strokeWidth={1}
              opacity={aIn * 0.4}
            />
            <Label
              x={ax + ar + 22}
              y={ay - ar + 6}
              num="01"
              name="STELLA-A"
              mass="2.4×10²⁹"
              color={Palette.red}
            />

            <Circle x={bx} y={by} r={br} stroke={Palette.paper} strokeWidth={2} opacity={bIn} />
            <Circle x={bx} y={by} r={5} fill={Palette.paper} opacity={bIn} />
            <Label
              x={bx - br - 160}
              y={by - br + 6}
              num="02"
              name="ORBITER-B"
              mass="4.1×10²⁵"
              color={Palette.paper}
              align="right"
            />

            <Circle x={cx} y={cy} r={cr} fill={Palette.paper} opacity={cIn} />
            <Label
              x={cx + cr + 18}
              y={cy - cr + 2}
              num="03"
              name="FRAGMENT-C"
              mass="7.3×10²²"
              color={Palette.paper}
            />
          </div>
        );
      }}
    </Sprite>
  );
}
