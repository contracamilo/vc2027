import type { Project } from '@/types';
import { ProjectVisual } from '@/components/Work/ProjectVisual';
import styles from './ProjectCard.module.scss';

export interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  const cornerClass =
    project.accent === 'red' ? styles.cornerRed : styles.cornerWhite;

  return (
    <article className={styles.card}>
      <ProjectVisual kind={project.visual} accent={project.accent} />
      <div className={styles.meta}>
        <div className={styles.top}>
          <span className={styles.n}>PROJ ·{project.n}</span>
          <span>{project.year}</span>
        </div>
        <h3 className={styles.name}>{project.name}</h3>
        <div className={styles.sub}>{project.sub}</div>
        <p className={styles.desc}>{project.desc}</p>
        <div className={styles.foot}>
          <div className={styles.stack}>
            {project.stack.map((s) => (
              <span key={s}>{s}</span>
            ))}
          </div>
          <div className={styles.role}>{project.role}</div>
        </div>
      </div>
      <div className={`${styles.corner} ${cornerClass}`} />
    </article>
  );
}
