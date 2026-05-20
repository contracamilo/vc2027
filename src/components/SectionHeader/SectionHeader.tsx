import styles from './SectionHeader.module.scss';

export interface SectionHeaderProps {
  num: string;
  ru: string;
  en: string;
  sub?: string;
}

export function SectionHeader({ num, ru, en, sub }: SectionHeaderProps) {
  return (
    <header className={styles.head}>
      <div className={styles.num}>{num}</div>
      <div className={styles.titles}>
        <div className={styles.ru}>{ru}</div>
        <h2 className={styles.en}>{en}</h2>
        {sub && <div className={styles.sub}>{sub}</div>}
      </div>
      <div className={styles.bar} />
    </header>
  );
}
