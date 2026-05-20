import { SectionHeader } from '@/components/SectionHeader';
import { projects } from '@/data';
import { ProjectCard } from './ProjectCard';
import styles from './Work.module.scss';

export function Work() {
  return (
    <section id="work" className={styles.section}>
      <SectionHeader
        num="02"
        ru="ИЗБРАННЫЕ · РАБОТЫ"
        en="SELECTED WORK"
        sub="Six artifacts · 2022 — 2025"
      />
      <div className={styles.grid}>
        {projects.map((p) => (
          <ProjectCard key={p.n} project={p} />
        ))}
      </div>
    </section>
  );
}
