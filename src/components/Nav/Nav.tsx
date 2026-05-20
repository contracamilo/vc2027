import { useEffect, useState } from 'react';
import styles from './Nav.module.scss';

const links = [
  { href: '#work', n: '02', t: 'Work' },
  { href: '#about', n: '03', t: 'About' },
  { href: '#contact', n: '04', t: 'Contact' },
] as const;

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav className={`${styles.nav} ${scrolled ? styles.scrolled : ''}`}>
      <a href="#top" className={styles.logo} onClick={() => setOpen(false)}>
        <span className={styles.logoMark}>●</span>
        <span className={styles.logoText}>K·VOLKOV</span>
        <span className={styles.logoSub}>SYS · ENG</span>
      </a>

      <button
        type="button"
        className={styles.toggle}
        onClick={() => setOpen((o) => !o)}
        aria-label="Menu"
        aria-expanded={open}
      >
        <span />
        <span />
        <span />
      </button>

      <ul className={`${styles.links} ${open ? styles.open : ''}`}>
        {links.map((l) => (
          <li key={l.href}>
            <a href={l.href} onClick={() => setOpen(false)}>
              <span className={styles.num}>{l.n}</span>
              <span>{l.t}</span>
            </a>
          </li>
        ))}
        <li className={styles.status}>
          <span className={styles.dot} />
          <span>OPEN · 2026.Q3</span>
        </li>
      </ul>
    </nav>
  );
}
