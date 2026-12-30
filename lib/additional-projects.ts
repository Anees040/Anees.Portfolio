export type ProjectTrack = "backend" | "flutter" | "sqa" | "fullstack";

export type ProjectShot = { src: string; width: number; height: number; alt: string; caption: string };

export type AdditionalProject = {
  id: string;
  name: string;
  track: ProjectTrack;
  trackLabel: string;
  status: string;
  context: string;
  summary: string;
  highlights: readonly string[];
  evidenceNote: string;
  technologies: readonly string[];
  repository: string;
  images?: readonly ProjectShot[];
  caution?: string;
};

// Source-reviewed additional projects. Claims are limited to what the public
// repositories contain; no pass rates, user numbers or production launches.
export const additionalProjects: readonly AdditionalProject[] = [
  {
    id: "smart-campus",
    name: "Smart Campus Service Request API",
    track: "backend",
    trackLabel: "Backend",
    status: "Academic lab project",
    context: "Advanced Web Technologies lab final",
    summary: "A role-based campus service-request REST API. Students submit requests; administrators assign, progress and close them through an enforced one-step lifecycle.",
    highlights: [
      "JWT registration and login with student and admin roles; ownership or admin rights are checked before edits.",
      "Strict lifecycle helpers move a request only one step at a time: Submitted, Assigned, In Progress, Resolved, Closed. Invalid jumps are rejected.",
      "Request lists support status and category filters with pagination, plus an admin-only aggregation of unresolved requests.",
    ],
    evidenceNote: "Jest and Supertest run against mongodb-memory-server: health returns 200, register then login then create returns 201 with status Submitted, and a request without a token returns 401.",
    technologies: ["Node.js", "Express", "MongoDB", "Mongoose", "JWT", "Jest", "Supertest"],
    repository: "https://github.com/Anees040/smart-campus-api-SP23-BSE-030",
  },
  {
    id: "careschedule",
    name: "CareSchedule",
    track: "backend",
    trackLabel: "Backend + Full-stack",
    status: "Public prototype",
    context: "Appointment API with a React admin client",
    summary: "A hospital appointment workflow: an Express and Mongoose API with JWT authentication, appointment create, list, update and cancel flows, and role-gated administrative access, paired with a React, React Router and Material UI client.",
    highlights: [
      "Controller-based routes keep authentication, appointment operations and admin checks in separate modules.",
      "The React single-page client covers registration, login, appointment views and administrative actions against the REST routes.",
      "MongoDB persistence through Mongoose models, configured with environment variables for the connection string and JWT secret.",
    ],
    evidenceNote: "Source-verified prototype. No automated test suite or deployment is present in the repository, so neither is claimed.",
    technologies: ["Node.js", "Express", "MongoDB", "Mongoose", "JWT", "React", "React Router", "Material UI"],
    repository: "https://github.com/Anees040/CareSchedule",
  },
  {
    id: "devinterview",
    name: "DevInterview",
    track: "flutter",
    trackLabel: "Flutter + Backend",
    status: "In development",
    context: "Voice-first interview preparation prototype",
    summary: "A voice-first interview preparation app: a Flutter client for practice drills, mock interviews and an English gym, backed by a Node, Express and PostgreSQL service for question banks, transcription and scoring boundaries.",
    highlights: [
      "Flutter and Riverpod state with sqflite and SharedPreferences for local records; record capture and upload to the service.",
      "Express routes for question bank, mock sessions, English gym, health, scoring and transcription, with SQL migrations and server-side provider keys.",
      "Pure logic engines for SM-2 review scheduling, fluency scoring, mock state and readiness statements.",
    ],
    evidenceNote: "Five Flutter unit test files cover the fluency engine, gym streak, mock logic, readiness rules and SM-2 scheduler. The project state document records that on-device voice testing and deployment were still manual; no production or model-quality claim is made here.",
    technologies: ["Flutter", "Dart", "Riverpod", "sqflite", "Node.js", "Express", "PostgreSQL", "Whisper STT", "Gemini API"],
    repository: "https://github.com/Anees040/DevInterview",
  },
  {
    id: "weather-forecast-pk",
    name: "Weather Forecast PK",
    track: "flutter",
    trackLabel: "Flutter",
    status: "Personal project",
    context: "Weather client focused on Pakistan",
    summary: "A Pakistan-focused Flutter weather client with city search, current conditions, hourly forecasts and saved settings, built on the OpenWeatherMap API.",
    highlights: [
      "Dio API client with request logging and error states; SharedPreferences for saved cities and theme.",
      "share_plus for sharing forecasts; light, dark and system appearance settings.",
      "The README mentions Provider, but pubspec.yaml does not declare it, so no Provider claim is made.",
    ],
    evidenceNote: "One widget smoke test checks the splash title. The repository includes genuine screenshots of the forecast and settings screens, reproduced here.",
    technologies: ["Flutter", "Dart", "Dio", "SharedPreferences", "OpenWeatherMap"],
    repository: "https://github.com/Anees040/weather-forecast-pk",
    images: [
      { src: "/projects/more/weather-forecast-pk.png", width: 397, height: 874, alt: "Weather Forecast PK showing Islamabad current conditions and an hourly forecast.", caption: "Current conditions and hourly forecast." },
      { src: "/projects/more/weather-settings.png", width: 389, height: 878, alt: "Weather Forecast PK settings with appearance, accent color and text size controls.", caption: "Appearance and text-size settings." },
    ],
  },
  {
    id: "flashcard-quiz",
    name: "Flashcard Quiz App",
    track: "flutter",
    trackLabel: "Flutter internship task",
    status: "Internship task",
    context: "CodeAlpha Flutter internship task, Jul - Aug 2026",
    summary: "A Material 3 flashcard app with deck and card creation, a flip study mode, progress indicators and local persistence.",
    highlights: [
      "Deck and flashcard creation and management backed by Provider state and SharedPreferences.",
      "A study mode with a card-flip animation, progress dots and navigation between cards.",
      "Delivered as a task-based virtual internship at CodeAlpha; presented as an internship task, not commercial work.",
    ],
    evidenceNote: "Two widget tests boot the app with mocked SharedPreferences and assert the deck list and seeded deck. Five genuine screenshots are in the repository; two are reproduced here.",
    technologies: ["Flutter", "Provider", "SharedPreferences"],
    repository: "https://github.com/Anees040/codealpha_FlashcardQuizApp",
    images: [
      { src: "/projects/more/flashcard-decks.png", width: 382, height: 864, alt: "Flashcard Quiz App deck list with sample decks.", caption: "Deck list." },
      { src: "/projects/more/flashcard-study.png", width: 387, height: 865, alt: "Flashcard Quiz App study mode showing a question card and flip control.", caption: "Study mode." },
    ],
  },
  {
    id: "cypress-automation",
    name: "Cypress Automation",
    track: "sqa",
    trackLabel: "Quality engineering",
    status: "Academic lab project",
    context: "Cypress end-to-end and API interception",
    summary: "Cypress automation for a live e-commerce site covering search and filters, product flows, cart, sign-in and sign-up, plus API requests and request interception.",
    highlights: [
      "Inline cy.intercept mocks and spies assert status codes, totals, item arrays and mocked POST login response bodies.",
      "cy.request API checks and fixtures support authentication and shopping flows alongside the UI specs.",
      "Browser tests cover search text, category and product filtering, cart selection and sign-up field validation.",
    ],
    evidenceNote: "Source-verified Cypress and JavaScript suite across search, filter, cart, sign-in and sign-up specs, with API interception and fixtures. Lab-course code; not a production test suite.",
    technologies: ["Cypress", "JavaScript", "cy.intercept", "API testing", "Fixtures"],
    repository: "https://github.com/Anees040/Cypress_Automation",
  },
  {
    id: "selenium-savvy-admin-tests",
    name: "Selenium Savvy Admin Tests",
    track: "sqa",
    trackLabel: "Quality engineering",
    status: "Academic lab project",
    context: "pytest and Selenium WebDriver admin suite",
    summary: "A pytest and Selenium WebDriver suite that exercises a school administration application: login validation, student enrollment, class creation, fee filtering and logout.",
    highlights: [
      "A shared WebDriver fixture with ChromeDriverManager and explicit WebDriverWait expected conditions.",
      "Positive and negative login checks, unpaid and paid student enrollment, class creation and fee-status filtering.",
      "A cleanup logout step keeps the session boundary explicit between workflow groups.",
    ],
    evidenceNote: "Eight test functions in test_savvy.py, including a cleanup logout, using a shared WebDriver fixture and explicit waits against a live lab application.",
    technologies: ["Python", "pytest", "Selenium WebDriver", "WebDriverWait"],
    repository: "https://github.com/Anees040/selenium-savvy-admin-tests",
  },
];

export type SupportingProject = {
  id: string;
  name: string;
  context: string;
  summary: string;
  evidenceNote: string;
  technologies: readonly string[];
  repository: string;
  images?: readonly ProjectShot[];
};

export const supportingProjects: readonly SupportingProject[] = [
  {
    id: "savvy-admin-panel",
    name: "Savvy Admin Panel",
    context: "Academic full-stack project - Next.js App Router and Firebase",
    summary: "A school administration portal for students, classes, fees, reports and audit logs, built with Next.js App Router, Firebase Auth and Firestore, and Tailwind CSS, and used as the target for Cypress suites.",
    evidenceNote: "Full-stack implementation plus seven Cypress specs covering authentication, dashboard, navigation, students, classes and fees, visual-regression snapshots and a recorded flow. No screenshots or student records are published here, to avoid exposing personal data.",
    technologies: ["Next.js", "React", "TypeScript", "Firebase", "Tailwind CSS", "Cypress"],
    repository: "https://github.com/Anees040/Savvy-AdminPanel",
  },
  {
    id: "ast-labmid-automation",
    name: "AST LabMid Automation",
    context: "Academic lab project - Selenium WebDriver and pytest",
    summary: "Fifteen browser automation tests against the-internet.herokuapp.com, covering login, checkboxes, dropdowns, alerts, windows, file upload, hover, drag and drop, dynamic loading and broken images.",
    evidenceNote: "Fifteen test functions with explicit waits and a shared fixture in conftest.py.",
    technologies: ["Python", "pytest", "Selenium WebDriver", "Fixtures"],
    repository: "https://github.com/Anees040/AST_LabMid_Automation",
  },
  {
    id: "selenium-labtask",
    name: "Selenium LabTask",
    context: "Academic CSE 482 lab project - Puppeteer and Java/Selenium",
    summary: "Five e-commerce automation cases: homepage load, search, filtering, product details and add to cart. The README documents the Puppeteer implementation; the repository also contains a Java and Selenium WebDriver implementation.",
    evidenceNote: "Source-verified. The repository name says Selenium, but the documented Node.js runner uses Puppeteer, so the tool is described accurately here.",
    technologies: ["Puppeteer", "Node.js", "Java", "Selenium WebDriver"],
    repository: "https://github.com/Anees040/Selenium_LabTask",
  },
  {
    id: "simple-flask-app",
    name: "simple-flask-app",
    context: "Academic DevOps lab - Docker and Jenkins",
    summary: "A small Python and Flask service packaged with Docker and wired to a Jenkins Multibranch Pipeline with Build, Push, Deploy, Test and cleanup stages.",
    evidenceNote: "The Test stage is a curl smoke check rather than an automated test suite, so it is presented as a CI/CD pipeline exercise.",
    technologies: ["Python", "Flask", "Docker", "Jenkins"],
    repository: "https://github.com/Anees040/simple-flask-app",
  },
];

export const additionalProjectOrder = additionalProjects.map(project => project.id);

export type MoreProjectEntry = {
  id: string;
  name: string;
  summary: string;
  category: string;
  repository: string;
};

export type MoreProjectGroup = {
  id: "backend" | "flutter" | "automation";
  label: string;
  note: string;
  projects: readonly MoreProjectEntry[];
};

// A compact index for secondary work. Each entry keeps one repository link and
// one line of explanation; the flagship scenes above carry the deeper story.
export const moreProjectGroups: readonly MoreProjectGroup[] = [
  {
    id: "backend",
    label: "Backend & APIs",
    note: "Services, data and API boundaries.",
    projects: [
      {
        id: "smart-campus",
        name: "Smart Campus Service Request API",
        category: "Express REST API",
        summary: "Role-based campus request API with a one-step lifecycle and Jest/Supertest checks.",
        repository: "https://github.com/Anees040/smart-campus-api-SP23-BSE-030",
      },
      {
        id: "careschedule",
        name: "CareSchedule",
        category: "Full-stack prototype",
        summary: "Hospital appointment workflow with JWT auth and a React admin client.",
        repository: "https://github.com/Anees040/CareSchedule",
      },
      {
        id: "devinterview",
        name: "DevInterview",
        category: "Flutter + backend",
        summary: "Voice-first interview preparation prototype with a Flutter client and Node/PostgreSQL service.",
        repository: "https://github.com/Anees040/DevInterview",
      },
    ],
  },
  {
    id: "flutter",
    label: "Additional Flutter apps",
    note: "Smaller apps and internship work.",
    projects: [
      {
        id: "weather-forecast-pk",
        name: "Weather Forecast PK",
        category: "Flutter app",
        summary: "Pakistan-focused weather client with saved cities and hourly forecasts.",
        repository: "https://github.com/Anees040/weather-forecast-pk",
      },
      {
        id: "flashcard-quiz",
        name: "Flashcard Quiz App",
        category: "CodeAlpha task",
        summary: "Offline flashcard decks and a flip study mode, built during the CodeAlpha internship.",
        repository: "https://github.com/Anees040/codealpha_FlashcardQuizApp",
      },
    ],
  },
  {
    id: "automation",
    label: "Test automation & coursework",
    note: "Suites, full-stack targets and lab work.",
    projects: [
      {
        id: "cypress-automation",
        name: "Cypress Automation",
        category: "Cypress + API mocking",
        summary: "E-commerce flows with cy.intercept mocks, fixtures and API assertions.",
        repository: "https://github.com/Anees040/Cypress_Automation",
      },
      {
        id: "selenium-savvy-admin-tests",
        name: "Selenium Savvy Admin Tests",
        category: "pytest + Selenium",
        summary: "Admin workflows with explicit waits, positive and negative paths, and cleanup.",
        repository: "https://github.com/Anees040/selenium-savvy-admin-tests",
      },
      {
        id: "savvy-admin-panel",
        name: "Savvy Admin Panel",
        category: "Full-stack target",
        summary: "Next.js and Firebase admin panel used as the target for Cypress suites.",
        repository: "https://github.com/Anees040/Savvy-AdminPanel",
      },
      {
        id: "ast-labmid-automation",
        name: "AST LabMid Automation",
        category: "Selenium lab",
        summary: "Fifteen Selenium exercises covering alerts, windows, uploads and dynamic loading.",
        repository: "https://github.com/Anees040/AST_LabMid_Automation",
      },
      {
        id: "selenium-labtask",
        name: "Selenium LabTask",
        category: "Puppeteer + Java",
        summary: "Five e-commerce automation cases in Puppeteer and Java/Selenium.",
        repository: "https://github.com/Anees040/Selenium_LabTask",
      },
      {
        id: "simple-flask-app",
        name: "simple-flask-app",
        category: "DevOps coursework",
        summary: "Flask service with Docker and a Jenkins multibranch pipeline.",
        repository: "https://github.com/Anees040/simple-flask-app",
      },
    ],
  },
] as const;
