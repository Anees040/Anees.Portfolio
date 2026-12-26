import { ArrowUpRight } from "lucide-react";
import styles from "./quality-engineering.module.css";

export function QualityEngineering() {
  return <section id="quality" className={styles.quality} aria-labelledby="quality-heading" tabIndex={-1} data-quality-engineering>
    <header className={styles.heading}>
      <p className={styles.eyebrow}>Testing and quality engineering</p>
      <h3 id="quality-heading">Checks that say <em>what they prove.</em></h3>
      <p className={styles.intro}>Quality engineering is a real direction in my practice, not a row of badges. These are the scenarios, tools and assertions that exist in my repositories today. No pass rates or coverage percentages are claimed.</p>
    </header>
    <div className={styles.grid}>
      <article className={styles.card}>
        <span className={styles.index}>01</span>
        <h4>Plan positive and negative paths</h4>
        <p>Before automating, I name what should pass, what must be rejected and who is allowed to act.</p>
        <ul>
          <li>Valid login, invalid password and empty credentials in Selenium and pytest.</li>
          <li>A request without a token returns 401; an invalid lifecycle jump is rejected by the workflow guard.</li>
          <li>Unpaid and paid student enrollment, class creation and fee-status filters in WebDriver flows.</li>
        </ul>
      </article>
      <article className={styles.card}>
        <span className={styles.index}>02</span>
        <h4>Browser automation with explicit waits</h4>
        <p>WebDriver suites use fixtures, expected conditions and WebDriverWait instead of fixed sleeps.</p>
        <ul>
          <li>Selenium Savvy Admin Tests: 8 pytest functions, including a cleanup logout.</li>
          <li>AST LabMid Automation: 15 tests covering alerts, windows, uploads and dynamic loading.</li>
          <li>Selenium LabTask: five e-commerce cases implemented in Puppeteer and Java with Selenium.</li>
        </ul>
      </article>
      <article className={styles.card}>
        <span className={styles.index}>03</span>
        <h4>Intercept, mock and assert APIs</h4>
        <p>Cypress cy.intercept mocks and spies check status, counts and bodies; Supertest exercises real routes against an in-memory database.</p>
        <pre className={styles.code} tabIndex={0} aria-label="Cypress interception excerpt from the Cypress Automation repository"><code>{`cy.intercept('GET', '**/catalog/**', { statusCode: 200, body: mock }).as('searchAPI');
cy.wait('@searchAPI').then(({ response }) => {
  expect(response.statusCode).to.equal(200);
  expect(response.body.items).to.have.length(2);
});`}</code></pre>
        <p className={styles.source}>Adapted from apiMocking.cy.js in Cypress Automation. Credentials and full mock bodies are omitted.</p>
      </article>
      <article className={styles.card}>
        <span className={styles.index}>04</span>
        <h4>Test data, fixtures and regression scope</h4>
        <p>Fixtures keep setup repeatable, and each suite states its boundary.</p>
        <ul>
          <li>Jest smoke suite with mongodb-memory-server: health 200, register, login, create request (201, Submitted) and 401 without a token.</li>
          <li>Five Flutter engine test files in DevInterview: fluency, gym streak, mock logic, readiness and SM-2 scheduling.</li>
          <li>Savvy Admin Panel: 7 Cypress specs including visual-regression snapshots.</li>
        </ul>
        <p className={styles.security}><strong>Scope note.</strong> These suites were written for coursework and live demo sites. Test data, accounts and selectors are isolated to those environments, and no credentials are reproduced here.</p>
      </article>
    </div>
    <div className={styles.footer}>
      <p className={styles.scope}>Source-verified scopes, not pass rates. Suites target live demo sites or local in-memory databases and are not a production quality guarantee.</p>
      <div className={styles.links}>
        <a href="https://github.com/Anees040/Cypress_Automation">Cypress Automation <ArrowUpRight size={15} aria-hidden="true" /></a>
        <a href="https://github.com/Anees040/selenium-savvy-admin-tests">Selenium Savvy Admin Tests <ArrowUpRight size={15} aria-hidden="true" /></a>
        <a href="https://github.com/Anees040/smart-campus-api-SP23-BSE-030">Smart Campus API tests <ArrowUpRight size={15} aria-hidden="true" /></a>
      </div>
    </div>
  </section>;
}
