import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { additionalProjects, additionalProjectOrder, supportingProjects, type ProjectShot } from "@/lib/additional-projects";
import styles from "./additional-projects.module.css";

function Shots({ images }: { images: readonly ProjectShot[] }) {
  return <div className={styles.shots}>{images.map(image => <figure key={image.src}>
    <Image src={image.src} width={image.width} height={image.height} alt={image.alt} sizes="(max-width: 599px) 42vw, (max-width: 1023px) 24vw, 150px" loading="lazy" />
    <figcaption>{image.caption}</figcaption>
  </figure>)}</div>;
}

export function AdditionalProjects() {
  return <div className={styles.more} data-additional-projects>
    <header className={`site-shell ${styles.heading}`}>
      <div>
        <p className={styles.eyebrow}>Beyond the flagships</p>
        <h3 id="more-projects-heading">More projects, <em>mapped to direction.</em></h3>
      </div>
      <p className={styles.intro}>Curated from my public GitHub: backend APIs, Flutter applications and test automation. Every card states what is implemented, what the repository evidences and what remains unverified. Choosing a career focus above reorders these cards; every project stays available.</p>
    </header>
    <ol className={`site-shell ${styles.grid}`} aria-labelledby="more-projects-heading" data-project-count={additionalProjectOrder.length}>
      {additionalProjects.map(project => <li key={project.id} id={`project-${project.id}`} className={styles.card} data-project-id={project.id} data-track={project.track} tabIndex={-1}>
        <div className={styles.cardTop}>
          <span className={styles.track}>{project.trackLabel}</span>
          <span className={styles.status}>{project.status}</span>
        </div>
        <h4>{project.name}</h4>
        <p className={styles.context}>{project.context}</p>
        <p className={styles.summary}>{project.summary}</p>
        {project.images && <Shots images={project.images} />}
        <ul className={styles.points}>{project.highlights.map(point => <li key={point}>{point}</li>)}</ul>
        <p className={styles.evidence}><strong>Evidence</strong> {project.evidenceNote}</p>
        <p className={styles.technologies}>{project.technologies.join(" / ")}</p>
        <a className={styles.repoLink} href={project.repository}><span>Inspect {project.name} on GitHub</span><ArrowUpRight size={16} aria-hidden="true" /></a>
      </li>)}
    </ol>
    <section className={`site-shell ${styles.supporting}`} aria-labelledby="supporting-heading">
      <details>
        <summary>
          <span><span className={styles.eyebrow}>Supporting coursework &amp; lab work</span><strong id="supporting-heading">A full-stack target, lab suites and CI/CD</strong></span>
          <span className={styles.count}>{supportingProjects.length} projects</span>
        </summary>
        <ul className={styles.supportList}>
          {supportingProjects.map(project => <li key={project.id} id={`project-${project.id}`} tabIndex={-1} data-supporting-project={project.id}>
            <h4>{project.name}</h4>
            <p className={styles.context}>{project.context}</p>
            <p className={styles.summary}>{project.summary}</p>
            {project.images && <Shots images={project.images} />}
            <p className={styles.evidence}><strong>Evidence</strong> {project.evidenceNote}</p>
            <p className={styles.technologies}>{project.technologies.join(" / ")}</p>
            <a className={styles.repoLink} href={project.repository}><span>Inspect {project.name} on GitHub</span><ArrowUpRight size={16} aria-hidden="true" /></a>
          </li>)}
        </ul>
      </details>
    </section>
  </div>;
}
