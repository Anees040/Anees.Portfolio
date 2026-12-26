import { careerFocuses } from "@/lib/career-focus";
import styles from "./career-focus.module.css";

export function CareerFocus() {
  return <section id="career-focus" className={styles.focus} aria-labelledby="career-focus-heading" tabIndex={-1}>
    <div className={styles.head}>
      <div>
        <p className={styles.eyebrow}>Career focus</p>
        <h3 id="career-focus-heading">One portfolio. <em>Three directions.</em></h3>
      </div>
      <p id="career-focus-note" className={styles.note}>I am early in my career and building depth across backend engineering, Flutter and full-stack development, and software quality assurance. Pick a direction to reorder skills and projects; every project stays available.</p>
    </div>
    <fieldset className={styles.controls}>
      <legend className="visually-hidden">Choose a career focus</legend>
      {careerFocuses.map((focus, index) => <label key={focus.id}>
        <input type="radio" name="career-focus" id={`career-${focus.id}`} value={focus.id} defaultChecked={index === 0} aria-describedby="career-focus-note" />
        <span className={styles.optionLabel}>{focus.label}</span>
        <span className={styles.optionHint}>{focus.shortLabel}</span>
      </label>)}
    </fieldset>
    <div className={styles.panels}>
      {careerFocuses.map(focus => <div key={focus.id} className={styles.panel} data-focus-panel={focus.id}>
        <p className={styles.summary}>{focus.summary}</p>
        <ul className={styles.highlights}>
          {focus.highlights.map(item => <li key={item.title}>
            <a href={item.href}>
              <span className={styles.highlightMeta}>{item.meta}</span>
              <strong>{item.title}</strong>
              <span className={styles.highlightBody}>{item.body}</span>
            </a>
          </li>)}
        </ul>
      </div>)}
    </div>
  </section>;
}
