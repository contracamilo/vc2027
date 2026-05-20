import { useEffect, useRef, useState } from 'react';
import { SectionHeader } from '@/components/SectionHeader';
import styles from './Contact.module.scss';

const channels = [
  { label: 'MAIL', value: 'k@volkov.dev', href: 'mailto:k@volkov.dev' },
  { label: 'CODE', value: 'github.com/kvolkov', href: '#' },
  { label: 'WIRE', value: 'signal · @kvolkov.42', href: '#' },
  { label: 'FEED', value: 'volkov.dev/log', href: '#' },
] as const;

export function Contact() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [msg, setMsg] = useState('');
  const [sent, setSent] = useState(false);
  const resetTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (resetTimer.current) clearTimeout(resetTimer.current);
    };
  }, []);

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSent(true);
    if (resetTimer.current) clearTimeout(resetTimer.current);
    resetTimer.current = setTimeout(() => setSent(false), 4000);
  };

  return (
    <section id="contact" className={styles.section}>
      <div className={styles.bgCircle} />
      <div className={styles.bgCircle2} />
      <div className={styles.headerWrap}>
        <SectionHeader num="04" ru="КАНАЛ · ОТКРЫТ" en="OPEN CHANNEL" sub="Available · 2026.Q3" />
      </div>

      <div className={styles.grid}>
        <div>
          <div className={styles.status}>
            <span className={styles.statusDot} />
            <span>SIGNAL · LIVE</span>
          </div>
          <h3 className={styles.headline}>
            START A
            <br />
            <span className={styles.headlineRed}>TRANSMISSION</span>
          </h3>
          <p className={styles.body}>
            For consulting, staff-augmentation, or anything that involves a measurable system
            and a hard deadline. I read every message within 24 hours.
          </p>

          <div className={styles.channels}>
            {channels.map((c) => (
              <a key={c.label} href={c.href} className={styles.channel}>
                <span className={styles.channelLabel}>{c.label}</span>
                <span className={styles.channelValue}>{c.value}</span>
                <span className={styles.channelArrow}>→</span>
              </a>
            ))}
          </div>
        </div>

        <form className={styles.form} onSubmit={onSubmit}>
          <div className={styles.formHead}>
            <span>FORM · 01-A</span>
            <span>↳ DIRECT MESSAGE</span>
          </div>

          <label className={styles.field}>
            <span>01 · NAME</span>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              placeholder="Your callsign"
            />
          </label>
          <label className={styles.field}>
            <span>02 · CHANNEL</span>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              placeholder="you@channel.dev"
            />
          </label>
          <label className={styles.field}>
            <span>03 · PAYLOAD</span>
            <textarea
              value={msg}
              onChange={(e) => setMsg(e.target.value)}
              required
              rows={6}
              placeholder="What needs building?"
            />
          </label>

          <button type="submit" className={styles.submit}>
            <span>{sent ? 'TRANSMISSION ACK' : 'TRANSMIT'}</span>
            <span className={styles.submitArrow}>{sent ? '●' : '→'}</span>
          </button>

          <div className={styles.formFoot}>
            <span>END-TO-END · NO TRACKERS</span>
            <span>v.2026.05</span>
          </div>
        </form>
      </div>
    </section>
  );
}
