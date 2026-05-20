import { SectionHeader } from '@/components/SectionHeader';
import { timeline } from '@/data';
import styles from './About.module.scss';

const idRows = [
  { label: 'ID', value: 'SE-04471' },
  { label: 'BASE', value: 'BERLIN · DE' },
  { label: 'RANGE', value: 'UTC ±4h' },
  { label: 'LANG', value: 'EN · RU · DE' },
] as const;

const stats = [
  { value: '47', label: 'SHIPPED' },
  { value: '9', label: 'YRS · FIELD', red: true },
  { value: '12K', label: 'COMMITS / YR' },
  { value: '38', label: 'PoPs · LIVE' },
] as const;

const ringStyles = [
  { size: 100, type: 'dashed', color: 'rgba(239,234,224,0.35)' },
  { size: 78, type: 'solid', color: 'rgba(239,234,224,0.35)' },
  { size: 56, type: 'solid', color: 'var(--red)' },
] as const;

export function About() {
  return (
    <section id="about" className={styles.section}>
      <SectionHeader
        num="03"
        ru="ОПЕРАТОР · ПРОФИЛЬ"
        en="ABOUT"
        sub="Operator file · open record"
      />
      <div className={styles.grid}>
        <div className={styles.portraitCol}>
          <div className={styles.portrait}>
            <div className={styles.portraitRings}>
              {ringStyles.map((r) => (
                <div
                  key={r.size}
                  className={styles.portraitCircle}
                  style={{
                    width: `${r.size}%`,
                    height: `${r.size}%`,
                    left: `${(100 - r.size) / 2}%`,
                    top: `${(100 - r.size) / 2}%`,
                    border: `1px ${r.type} ${r.color}`,
                  }}
                />
              ))}
              <div className={styles.portraitDisc}>
                <div className={styles.portraitDiscMask} />
              </div>
              <div className={styles.portraitTag}>
                <span>K·V</span>
                <span>·</span>
                <span>1992</span>
              </div>
            </div>
          </div>
          <div className={styles.id}>
            {idRows.map((row) => (
              <div key={row.label} className={styles.idRow}>
                <span>{row.label}</span>
                <span>{row.value}</span>
              </div>
            ))}
          </div>
        </div>

        <div className={styles.textCol}>
          <p className={styles.lede}>
            I build the load-bearing parts of software —
            <span className={styles.ledeRed}>
              {' '}
              databases, edge runtimes, developer tools.
            </span>
            <br />
            The kind of thing that has to stay up while everyone sleeps.
          </p>
          <p className={styles.body}>
            Nine years across distributed systems and front-of-house engineering. I've shipped
            geospatial query engines for fleets, observability SDKs that ride in 38 edge
            locations, and a few internal platforms whose names you'd recognize if you've ever
            worked at a hyperscaler. I like measurements. I like things you can prove with a
            graph.
          </p>
          <p className={styles.body}>
            Off-screen I draw constructivist type, restore Soviet-era radios, and run a small
            woodshop. I publish photographs once a quarter and never on a schedule.
          </p>

          <div className={styles.timeline}>
            <div className={styles.timelineLabel}>RECORD · CHRONOLOGY</div>
            {timeline.map((row) => (
              <div key={row.y} className={styles.timelineRow}>
                <div className={styles.timelineYear}>{row.y}</div>
                <div className={styles.timelineDot}>●</div>
                <div className={styles.timelineText}>{row.t}</div>
              </div>
            ))}
          </div>

          <div className={styles.stats}>
            {stats.map((s) => (
              <div
                key={s.label}
                className={`${styles.stat} ${'red' in s && s.red ? styles.statRed : ''}`}
              >
                <div className={styles.statValue}>{s.value}</div>
                <div className={styles.statLabel}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
