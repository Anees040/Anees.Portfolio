import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { profile, projects } from "@/lib/portfolio-content";
import { profileContent } from "@/lib/profile-content";
import { caseStudies } from "@/lib/case-studies";
import { Certificates } from "./certificates";
import styles from "./professional-profile.module.css";

export function Evidence() {
  return <section id="evidence" tabIndex={-1} className="evidence-section section-space" aria-labelledby="evidence-heading"><div className={`site-shell ${styles.evidenceShell}`}><div className="section-heading-row"><h2 id="evidence-heading">Education, experience<br /><em>and credentials.</em></h2><p>A concise record of the study, internship task and project roles behind the portfolio. Status describes the project evidence, not production adoption.</p></div>
    <div className={styles.record}>
      <div><span className={styles.recordLabel}>Education</span><p><strong>{profileContent.education.description}</strong> at {profileContent.education.institution}.</p></div>
      <div><span className={styles.recordLabel}>Internship task</span><p><strong>Flutter App Development Intern (virtual, task-based)</strong>, CodeAlpha, July - August 2026. The Flashcard Quiz App above is one of the tasks.</p></div>
      <div><span className={styles.recordLabel}>Project roles</span><p>Team Final Year Project member for SportLynk; project owner for the remaining flagship studies, API work and test suites.</p></div>
    </div>
    <div className={styles.proof}>{caseStudies.map(study => {
      const project = projects.find(project => project.slug === study.slug);
      return <article className={styles.proofRow} key={study.slug} data-professional-project={study.slug}>
        <div><h3><Link href={`/work/${study.slug}`}>{study.name}<ArrowUpRight size={20} aria-hidden="true" /></Link></h3><p className={styles.proofStatus}>{study.status}<br />{study.statusDetail}</p></div>
        <p className={styles.proofRole}>{study.role}</p>
        <div className={styles.proofLinks}><Link href={`/work/${study.slug}`} aria-label={`Read the study: ${study.name}`}>Read the study<ArrowUpRight size={16} aria-hidden="true" /></Link>{project && <a href={project.repository} aria-label={`View source: ${project.name} on GitHub`}>View source<ArrowUpRight size={16} aria-hidden="true" /></a>}</div>
      </article>;
    })}</div>
    <div className={styles.proofProfile}><a className="text-link" href={profile.github}><span>Explore my GitHub profile</span><ArrowUpRight size={18} aria-hidden="true" /></a><p>Public repositories and genuine application screens accompany the studies. SportLynk is a team project in development; its public study presents the conceptual product direction.</p></div>
    <p className="evidence-date">Flagship repository source reviewed 16 November 2026. Additional public repositories reviewed 25 December 2026. Status describes the project evidence, not production adoption.</p>
    <Certificates />
  </div></section>;
}
