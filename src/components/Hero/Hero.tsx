import { HeroAnimation } from '@/scenes/HeroAnimation';
import styles from './Hero.module.scss';

export function Hero() {
  return (
    <section id="top" className={styles.hero}>
      <div className={styles.stage}>
        <HeroAnimation />
      </div>
      <div className={styles.scroll}>
        <span>SCROLL</span>
        <span className={styles.scrollLine} />
        <span>↓ 02 · WORK</span>
      </div>
    </section>
  );
}
