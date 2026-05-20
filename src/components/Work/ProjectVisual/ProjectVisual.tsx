import type { CSSProperties } from 'react';
import type { AccentKind, VisualKind } from '@/types';
import styles from './ProjectVisual.module.scss';

export interface ProjectVisualProps {
  kind: VisualKind;
  accent: AccentKind;
}

const RED = 'var(--red)';
const PAPER = 'var(--paper)';
const BLACK = 'var(--black)';

function Circle(style: CSSProperties) {
  return <div className={styles.circle} style={style} />;
}

export function ProjectVisual({ kind, accent }: ProjectVisualProps) {
  const ring = accent === 'red' ? RED : PAPER;
  const fill = accent === 'red' ? RED : PAPER;

  const composition = (() => {
    switch (kind) {
      case 'orbit':
        return (
          <>
            <Circle
              width="62%"
              height="62%"
              left="30%"
              top="24%"
              border={`1.5px solid ${ring}`}
              opacity={0.5}
            />
            <Circle
              width="90%"
              height="30%"
              left="5%"
              top="40%"
              border={`1px dashed ${ring}`}
              opacity={0.4}
            />
            <Circle
              width="36%"
              height="36%"
              left="20%"
              top="30%"
              background={fill}
            />
            <Circle
              width="10%"
              height="10%"
              left="78%"
              top="56%"
              background={fill}
            />
          </>
        );
      case 'eclipse':
        return (
          <>
            <Circle width="80%" height="80%" left="10%" top="10%" background={RED} />
            <Circle
              width="70%"
              height="70%"
              left="28%"
              top="15%"
              background={BLACK}
              border={`1px solid ${RED}`}
            />
            <Circle width="6%" height="6%" left="20%" top="72%" background={PAPER} />
          </>
        );
      case 'planet':
        return (
          <>
            <Circle width="68%" height="68%" left="16%" top="16%" background={fill} />
            <Circle
              width="68%"
              height="68%"
              left="16%"
              top="16%"
              background={`linear-gradient(180deg, transparent 38%, ${BLACK} 38% 52%, transparent 52% 70%, ${BLACK} 70% 78%, transparent 78%)`}
              mixBlendMode="multiply"
            />
            <Circle
              width="12%"
              height="12%"
              left="76%"
              top="18%"
              border={`1.5px solid ${RED}`}
            />
          </>
        );
      case 'rings':
        return (
          <>
            {[90, 70, 50, 30].map((s, i) => (
              <Circle
                key={s}
                width={`${s}%`}
                height={`${s}%`}
                left={`${(100 - s) / 2}%`}
                top={`${(100 - s) / 2}%`}
                border={`1px solid ${i === 1 ? RED : ring}`}
                opacity={1 - i * 0.15}
              />
            ))}
            <Circle width="8%" height="8%" left="46%" top="46%" background={RED} />
          </>
        );
      case 'lens':
        return (
          <>
            <Circle
              width="70%"
              height="70%"
              left="5%"
              top="15%"
              background={fill}
              opacity={0.85}
            />
            <Circle
              width="70%"
              height="70%"
              left="30%"
              top="15%"
              background={RED}
              mixBlendMode="difference"
            />
            <Circle
              width="10%"
              height="10%"
              left="45%"
              top="48%"
              background={BLACK}
            />
          </>
        );
      case 'binary':
        return (
          <>
            <Circle width="50%" height="50%" left="5%" top="25%" background={fill} />
            <Circle
              width="30%"
              height="30%"
              left="58%"
              top="35%"
              border={`1.5px solid ${RED}`}
            />
            <Circle
              width="14%"
              height="14%"
              left="70%"
              top="58%"
              background={RED}
            />
            <div
              style={{
                position: 'absolute',
                left: '30%',
                right: '30%',
                top: '49%',
                height: 1,
                background: `linear-gradient(90deg, transparent, ${ring}, transparent)`,
                opacity: 0.5,
              }}
            />
          </>
        );
    }
  })();

  return (
    <div className={styles.visual} data-kind={kind} data-accent={accent}>
      {composition}
    </div>
  );
}
