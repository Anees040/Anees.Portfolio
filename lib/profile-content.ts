import type { ProjectSlug, StoryImage } from "./case-studies";

export type ProfileContent = {
  introduction: string; education: { institution: string; description: string; dates?: string };
  interests: string[]; philosophy: string; practice: string; learning: string; building: string; direction: string;
  photograph?: StoryImage; resume?: { href: string; label: string }; linkedin?: string;
};
export const profileContent: ProfileContent = {
  introduction: "I’m Muhammad Anees, a Software Engineering student at COMSATS University Islamabad. I build mobile applications and the backend systems behind them, with a strong focus on reliability, offline-first architecture and software quality.",
  education: { institution: "COMSATS University Islamabad", description: "BS Software Engineering", dates: "2023\u20132027 \u00b7 In progress" },
  interests: ["Mobile development", "Backend engineering", "Software quality assurance", "Product design"],
  philosophy: "I enjoy the part of software that has to keep working after the first demo: state that survives a lost connection, bookings that stay consistent under load, native device behaviour, and tests that tell me what actually broke.",
  practice: "My work moves between Flutter interfaces, APIs and data, native Android integration, and the test suites that keep those layers honest. I like problems where the boundary is clear enough to reason about and important enough to test.",
  learning: "I’m going deeper into offline synchronization, concurrency boundaries and AI integrations that fail honestly.",
  building: "I’m developing SportLynk with my Final Year Project team, focused on sports venue booking and competitive matchmaking.",
  direction: "Building reliable mobile products and the backend systems behind them, with software quality built into the process.",
  photograph: { src: "/assets/profile/photo.png", width: 1268, height: 1240, alt: "Photograph of Muhammad Anees.", caption: "Muhammad Anees, software developer and student." },
  resume: { href: "/files/Muhammad-Anees-CV.pdf", label: "Download Resume" },
  linkedin: "https://www.linkedin.com/in/muhammadanees511/",
};

export type ExperienceEntry = {
  id: string;
  label: string;
  title: string;
  organization?: string;
  period?: string;
  detail: string;
};

export const experienceEntries: readonly ExperienceEntry[] = [
  {
    id: "matric",
    label: "Education",
    title: "Matric",
    organization: "APS Pothwar",
    period: "2018\u20132020",
    detail: "Completed matriculation at APS Pothwar.",
  },
  {
    id: "intermediate",
    label: "Education",
    title: "Intermediate education",
    period: "2020\u20132022",
    detail: "Completed intermediate education.",
  },
  {
    id: "education",
    label: "Education",
    title: "BS Software Engineering",
    organization: "COMSATS University Islamabad",
    period: "2023\u20132027 \u00b7 In progress",
    detail: "Software engineering foundations, mobile development, backend systems and quality practices applied through solo and team projects. Expected 2027.",
  },
  {
    id: "codealpha",
    label: "Internship",
    title: "Flutter App Development Internship",
    organization: "CodeAlpha",
    period: "July–August 2026",
    detail: "Virtual, task-based internship. The Flashcard Quiz App in More Projects is one of the tasks.",
  },
];

export type JourneyStep = {
  id: string;
  number: string;
  title: string;
  body: string;
};

export const journeySteps: readonly JourneyStep[] = [
  { id: "fundamentals", number: "01", title: "Learning the fundamentals", body: "Software Engineering at COMSATS gave me the models; small applications gave them somewhere to go." },
  { id: "complete-apps", number: "02", title: "Building complete applications", body: "FitPilot, Sukoon and EduVerse moved me from screens to full products: data, native behaviour and release habits." },
  { id: "mobile-backend", number: "03", title: "Working across mobile and backend systems", body: "SportLynk pulled the layers together: Flutter, Node.js/Express, PostgreSQL, real-time events and ML services." },
  { id: "quality", number: "04", title: "Developing stronger testing and engineering practices", body: "Automated tests, CI gates and defect analysis became part of building, not an afterthought." },
];

export type EngineeringTheme = {
  id: "mobile" | "backend" | "offline" | "quality" | "ai";
  number: string;
  name: string;
  problem: string;
  project: string;
  decision: string;
  why: string;
  flow?: readonly string[];
  link: { label: string; href: string };
};

export const engineeringThemes: readonly EngineeringTheme[] = [
  {
    id: "mobile",
    number: "01",
    name: "Mobile application architecture",
    problem: "A phone closes, reboots or loses its connection. The feature still has to make sense beyond the widget tree.",
    project: "Sukoon",
    decision: "Flutter prepares a versioned schedule and hands timed behaviour to Kotlin alarms and receivers across a MethodChannel boundary.",
    why: "The routine keeps working when the Flutter screen is not open, and Android owns permission and interruption-state restoration.",
    flow: ["Flutter configuration", "Versioned schedule", "Kotlin alarms & receivers", "Restore previous state"],
    link: { label: "Read the Sukoon study", href: "/work/sukoon" },
  },
  {
    id: "backend",
    number: "02",
    name: "Backend services, APIs and data",
    problem: "A booking is not safe just because an earlier availability check said yes.",
    project: "SportLynk",
    decision: "Booking safety uses expiring holds, row locks and idempotency so concurrent requests cannot both claim the same slot.",
    why: "Correctness is enforced at the data boundary instead of being left to the client. One request wins; the other receives a conflict.",
    flow: ["Two requests", "Expiring hold", "Row lock + idempotency", "One accepted, one conflict"],
    link: { label: "Read the SportLynk study", href: "/work/sportlynk" },
  },
  {
    id: "offline",
    number: "03",
    name: "Offline-first systems and synchronization",
    problem: "People log food and workouts without a signal. Local data must not become a second, conflicting truth.",
    project: "FitPilot",
    decision: "FitPilot stores records in SQLite behind a durable sync queue, normalizes timestamps to UTC and pushes queued changes before pulling from Supabase.",
    why: "The app stays useful offline while retries, identity mapping and guest-to-account merge remain explicit responsibilities.",
    flow: ["SQLite record", "Durable queue", "Push queued changes", "Pull remote updates"],
    link: { label: "Read the FitPilot study", href: "/work/fitpilot" },
  },
  {
    id: "quality",
    number: "04",
    name: "Testing, reliability and quality engineering",
    problem: "A feature is not finished because it looked right once.",
    project: "FitPilot + the QA suites",
    decision: "FitPilot runs automated Flutter checks through GitHub Actions alongside browser, API and regression suites built for coursework and projects.",
    why: "Tests make behaviour reviewable: they catch regressions, document boundaries and turn a bug fix into a check that stays behind.",
    flow: ["Test design", "Automated checks", "CI quality gate", "Regression feedback"],
    link: { label: "See the quality practice", href: "#quality" },
  },
  {
    id: "ai",
    number: "05",
    name: "AI and third-party integrations",
    problem: "External models and APIs fail, drift or return something the user should not trust blindly.",
    project: "FitPilot + EduVerse",
    decision: "FitPilot routes Gemini recognition through a server-side Node.js/Express proxy with quotas and fallback, and keeps correction before saving. EduVerse wraps AI behind a provider-agnostic service.",
    why: "Provider keys stay server-side, failures degrade honestly and generated output stays reviewable rather than authoritative.",
    flow: ["User input", "Server-side proxy", "Quota + fallback", "User reviews before saving"],
    link: { label: "Read the EduVerse study", href: "/work/eduverse" },
  },
];

export type QualityCapability = {
  id: string;
  title: string;
  evidence: string;
  scope: string;
};

export const qualityCapabilities: readonly QualityCapability[] = [
  {
    id: "design",
    title: "Test design and boundary-value testing",
    evidence: "Valid, invalid and empty login paths; 401 without a token; invalid lifecycle jumps rejected; paid and unpaid enrollment.",
    scope: "Solo coursework and projects",
  },
  {
    id: "flutter",
    title: "Flutter automated testing",
    evidence: "FitPilot: CV documents 500+ automated tests across 65 files; the public repository contains 65 Dart test files. Sukoon: CV documents 197 automated tests; the repository contains 18 Dart test files.",
    scope: "Solo projects",
  },
  {
    id: "browser",
    title: "Selenium and Cypress browser automation",
    evidence: "Cypress Automation has six specs with cy.intercept mocks and spies; Selenium Savvy Admin Tests has eight pytest functions with explicit waits; AST LabMid has 15 tests; Savvy Admin Panel has seven Cypress specs including visual regression.",
    scope: "Academic coursework",
  },
  {
    id: "api",
    title: "API testing and mocking",
    evidence: "Smart Campus uses Jest and Supertest against mongodb-memory-server; Cypress Automation uses cy.intercept and fixtures for status codes, totals and response bodies.",
    scope: "Academic coursework",
  },
  {
    id: "regression",
    title: "Regression and exploratory testing",
    evidence: "Savvy Admin Panel includes visual-regression snapshots. EduVerse’s CV documents 89 fixed defects across web, lifecycle and scoring logic after iterative testing and review.",
    scope: "Solo project and coursework",
  },
  {
    id: "ci",
    title: "GitHub Actions quality gates",
    evidence: "FitPilot’s public workflow runs flutter analyze and flutter test. The other reviewed public repositories do not include a workflow, so no CI claim is made for them.",
    scope: "Solo project",
  },
  {
    id: "root-cause",
    title: "Root-cause analysis and defect fixes",
    evidence: "EduVerse: 89 fixed defects across web, lifecycle and scoring logic. I trace failures to the responsible layer before changing behaviour.",
    scope: "Solo project",
  },
];

export type SkillGroup = {
  id: string; name: string; technologies: readonly string[];
  practice: "Project use" | "Currently exploring";
  description: string; projects: readonly ProjectSlug[];
  evidenceLinks?: readonly { label: string; href: string }[];
};
// These describe demonstrated project use, not proficiency inferred from a manifest.
export const skillGroups: readonly SkillGroup[] = [
  { id: "mobile", name: "Mobile development", technologies: ["Flutter", "Riverpod", "Android"], practice: "Project use", description: "I build Flutter interfaces and application state, with offline routines and device behavior shaping the experience.", projects: ["fitpilot", "sukoon", "eduverse"] },
  { id: "languages", name: "Programming languages", technologies: ["Dart", "Kotlin"], practice: "Project use", description: "Dart carries the application logic. In Sukoon, Kotlin handles the Android scheduling and interruption-state boundary.", projects: ["fitpilot", "sukoon"] },
  { id: "connections", name: "Backend connections & APIs", technologies: ["Supabase", "Firebase Auth", "MethodChannel"], practice: "Project use", description: "My projects connect application state to remote services and native APIs, with explicit responsibilities on each side of the connection.", projects: ["fitpilot", "eduverse", "sukoon"] },
  { id: "data", name: "Databases & data", technologies: ["SQLite", "Supabase", "Firebase Realtime Database"], practice: "Project use", description: "I work with local records, queued synchronization and connected course data. Retries and partial writes are part of the problem.", projects: ["fitpilot", "eduverse"] },
  { id: "backend", name: "Backend & APIs", technologies: ["Node.js", "Express", "MongoDB", "Mongoose", "PostgreSQL", "JWT", "REST"], practice: "Project use", description: "Express REST services with Mongoose or PostgreSQL: JWT authentication, role and ownership checks, explicit lifecycle transitions and validation. Smart Campus and CareSchedule are the clearest endpoints; DevInterview carries a PostgreSQL service boundary.", projects: [], evidenceLinks: [{ label: "Smart Campus API", href: "https://github.com/Anees040/smart-campus-api-SP23-BSE-030" }, { label: "CareSchedule", href: "https://github.com/Anees040/CareSchedule" }, { label: "DevInterview", href: "https://github.com/Anees040/DevInterview" }] },
  { id: "quality", name: "Testing & quality engineering", technologies: ["Cypress", "Selenium WebDriver", "pytest", "Puppeteer", "Jest", "Supertest", "Postman"], practice: "Project use", description: "Automated checks at two layers: browser flows with Cypress, Selenium and Puppeteer, and API tests with Jest, Supertest and cy.intercept mocks. The quality section below shows the scenarios and assertions.", projects: [], evidenceLinks: [{ label: "Testing & quality engineering", href: "#quality" }, { label: "Cypress Automation", href: "https://github.com/Anees040/Cypress_Automation" }, { label: "Selenium Savvy Admin Tests", href: "https://github.com/Anees040/selenium-savvy-admin-tests" }] },
  { id: "tools", name: "Development tools", technologies: ["GitHub"], practice: "Project use", description: "I keep public project source, README context and implementation paths available for inspection alongside these studies.", projects: ["fitpilot", "sukoon", "eduverse"] },
  { id: "ai", name: "AI & automation", technologies: ["AI capture integrations", "AI study tools"], practice: "Currently exploring", description: "I’m learning through the capture and study-tool integrations in FitPilot and EduVerse, including correction steps and the limits of their outputs.", projects: ["fitpilot", "eduverse"] },
];

export type Credential = {
  id: string; approved: boolean; title: string; issuer: string;
  issueDate: string; expirationDate?: string; credentialId?: string;
  verificationUrl: string; description?: string;
  asset: { kind: "image"; src: string; width: number; height: number; alt: string }
    | { kind: "document"; href: string; label: string };
};
// Add only owner-approved records and their real public assets. No sample cards ship.
export const credentials: readonly Credential[] = [];
export const engineeringAreas = [
  { id: "mobile", name: "Mobile engineering", question: "What happens after the screen closes?", body: "A useful mobile feature has a life beyond its widget tree. Sukoon connects Flutter configuration to Kotlin alarms and receivers; FitPilot keeps local records for disconnected use.", flow: ["Interface", "Device state", "Daily routine"], projects: [{ name: "Sukoon", slug: "sukoon" }, { name: "FitPilot", slug: "fitpilot" }] },
  { id: "data", name: "Backend & data", question: "What happens when copies disagree?", body: "FitPilot’s SQLite-to-Supabase sync path makes retries, identity mapping and UTC timestamps explicit. EduVerse connects course records across roles. These are concrete examples of connected application work.", flow: ["Local change", "Sync contract", "Remote record"], projects: [{ name: "FitPilot", slug: "fitpilot" }, { name: "EduVerse", slug: "eduverse" }] },
  { id: "product", name: "Product thinking", question: "What should an empty day mean?", body: "FitPilot treats a day without a log as neutral. Sukoon keeps the core prayer experience offline. Product decisions like these change the data model as much as the interface.", flow: ["Everyday need", "Product rule", "Useful behavior"], projects: [{ name: "FitPilot", slug: "fitpilot" }, { name: "Sukoon", slug: "sukoon" }] },
  { id: "architecture", name: "Application architecture", question: "Where should this responsibility live?", body: "Pure Dart engines in FitPilot handle calculations. Sukoon gives timed system behavior to Android. Different problems need different boundaries; one framework does not own every layer.", flow: ["Clear input", "Focused logic", "Explicit boundary"], projects: [{ name: "FitPilot", slug: "fitpilot" }, { name: "Sukoon", slug: "sukoon" }] },
  { id: "problem", name: "Problem solving", question: "What if both requests arrive together?", body: "The Concurrency Lab below isolates a general booking race. It is an original educational demonstration of shared state, separate from SportLynk’s private backend.", flow: ["Assumption", "Counterexample", "Better model"], projects: [{ name: "SportLynk", slug: "sportlynk" }] },
  { id: "ai", name: "Applied AI & automation", question: "What can the integration actually support?", body: "FitPilot and EduVerse contain AI-related capture, coaching or study-tool integrations. This is an area of learning and exploration. Repository integration does not establish model quality or production reliability.", flow: ["User input", "Model integration", "User review"], projects: [{ name: "FitPilot", slug: "fitpilot" }, { name: "EduVerse", slug: "eduverse" }] },
] as const;
export type JourneyChapter = {
  id: string;
  title: string;
  label: string;
  body: string;
  artifact: string;
  href: string;
  link: string;
  period?: string;
  projects?: ProjectSlug[];
};

export const journeyChapters: JourneyChapter[] = [
  { id: "foundation", title: "Build the foundation.", label: "Software Engineering", body: "Studying Software Engineering at COMSATS University Islamabad. Turning academic learning into applications gives the theory somewhere to go.", artifact: "Ideas → models → code", href: "#about", link: "Meet the person behind the work" },
  { id: "everyday", title: "Make the everyday useful.", label: "Personal projects", body: "FitPilot and Sukoon explore familiar routines: food, movement and daily prayer. Each brings a different kind of real-world constraint into the build.", artifact: "FitPilot + Sukoon", href: "/work/sukoon", link: "Explore Sukoon", projects: ["fitpilot", "sukoon"] },
  { id: "underneath", title: "Go beneath the interface.", label: "Mobile, backend & data", body: "Local persistence, native Android scheduling and connected course records are different threads of the same learning: understanding what the screen depends on.", artifact: "Flutter / Kotlin / Firebase / Supabase", href: "#engineering", link: "Inspect the engineering", projects: ["eduverse"] },
  { id: "current", title: "Connect the whole product.", label: "Current focus", body: "SportLynk is my flagship Final Year Project. Venue booking and competitive matchmaking bring the focus to the complete experience of organizing a game.", artifact: "SportLynk · In development", href: "/work/sportlynk", link: "Inside SportLynk" },
  { id: "next", title: "Keep going deeper.", label: "Direction", body: "Continue building practical software, exploring applied AI and automation, and understanding the decisions that make an application useful.", artifact: "Learning remains part of the work", href: "#contact", link: "Start a conversation" },
];
