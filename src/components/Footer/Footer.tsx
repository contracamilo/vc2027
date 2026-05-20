import styles from './Footer.module.scss';

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.row}>
        <div className={styles.block}>
          <div className={styles.label}>© 2026 · K. VOLKOV</div>
          <div className={styles.text}>SET IN RUSSO ONE · ANTONIO · JETBRAINS MONO</div>
        </div>
        <div className={styles.mark}>● ● ●</div>
        <div className={`${styles.block} ${styles.blockRight}`}>
          <div className={styles.label}>END · TRANSMISSION</div>
          <div className={styles.text}>BUILT FOR THE LONG NOW</div>
        </div>
      </div>
      <div className={styles.bigmark}>VOLKOV</div>
    </footer>
  );
}
