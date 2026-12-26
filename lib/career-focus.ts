export type CareerFocusId = "balanced" | "backend" | "flutter" | "sqa";

export type FocusHighlight = { meta: string; title: string; body: string; href: string };

export type CareerFocus = {
  id: CareerFocusId;
  label: string;
  shortLabel: string;
  summary: string;
  highlights: readonly FocusHighlight[];
  skillOrder: readonly string[];
  projectOrder: readonly string[];
};

// One portfolio, three directions. Copy describes early-career capability and
// points to verified project evidence; it invents no years, clients or titles.
export const careerFocuses: readonly CareerFocus[] = [
  {
    id: "balanced",
    label: "Balanced software engineering",
    shortLabel: "Balanced",
    summary: "Software Engineering student building across Flutter apps, backend services and automated testing. Start with the four flagship studies, then follow whichever direction fits the role.",
    highlights: [
      { meta: "Four flagship studies", title: "SportLynk, FitPilot, Sukoon and EduVerse", body: "Product context, architecture, decisions and honest status for each project.", href: "#work" },
      { meta: "Engineering workbook", title: "Mobile, data, architecture and applied AI", body: "Follow a question into the code paths and trade-offs behind the interfaces.", href: "#engineering" },
      { meta: "Quality engineering", title: "Tests that state what they actually check", body: "Cypress, Selenium, pytest, Jest and Supertest evidence with real assertions.", href: "#quality" },
    ],
    skillOrder: ["mobile", "languages", "connections", "data", "backend", "quality", "tools", "ai"],
    projectOrder: ["smart-campus", "careschedule", "devinterview", "weather-forecast-pk", "flashcard-quiz", "cypress-automation", "selenium-savvy-admin-tests"],
  },
  {
    id: "backend",
    label: "Backend development",
    shortLabel: "Backend",
    summary: "Backend-focused work: Express REST APIs, JWT authentication, role-based authorization, MongoDB and PostgreSQL persistence, explicit state transitions and Supertest checks.",
    highlights: [
      { meta: "REST API and authorization", title: "Smart Campus Service Request API", body: "Express and Mongoose, JWT roles, a strict request lifecycle and Supertest checks.", href: "#project-smart-campus" },
      { meta: "Appointment API and React client", title: "CareSchedule", body: "Controller-based appointment flows with role-gated admin access.", href: "#project-careschedule" },
      { meta: "Service boundary", title: "DevInterview backend", body: "Node, Express and PostgreSQL routes for question banks, mock sessions and scoring.", href: "#project-devinterview" },
    ],
    skillOrder: ["backend", "connections", "data", "quality", "languages", "tools", "mobile", "ai"],
    projectOrder: ["smart-campus", "careschedule", "devinterview", "weather-forecast-pk", "flashcard-quiz", "cypress-automation", "selenium-savvy-admin-tests"],
  },
  {
    id: "flutter",
    label: "Flutter and full-stack development",
    shortLabel: "Flutter / Full-stack",
    summary: "Flutter and full-stack work: Riverpod and Provider state, offline persistence, native Android integration and connected Firebase, Supabase and REST services.",
    highlights: [
      { meta: "Flagship apps", title: "FitPilot and Sukoon", body: "Flutter interfaces with offline records, sync queues and native Kotlin scheduling.", href: "/work/fitpilot" },
      { meta: "Flutter plus API client", title: "Weather Forecast PK", body: "Dio and OpenWeatherMap with saved cities, sharing and real app screenshots.", href: "#project-weather-forecast-pk" },
      { meta: "Internship task", title: "Flashcard Quiz App", body: "Provider state, SharedPreferences persistence and a study-mode flip interaction.", href: "#project-flashcard-quiz" },
    ],
    skillOrder: ["mobile", "languages", "data", "connections", "tools", "quality", "backend", "ai"],
    projectOrder: ["devinterview", "weather-forecast-pk", "flashcard-quiz", "smart-campus", "careschedule", "cypress-automation", "selenium-savvy-admin-tests"],
  },
  {
    id: "sqa",
    label: "Software quality assurance",
    shortLabel: "SQA",
    summary: "Quality engineering practice: test planning, positive and negative scenarios, explicit waits, fixtures, browser automation, API interception and mocking, assertions and regression scope.",
    highlights: [
      { meta: "Testing practice", title: "Testing and quality engineering", body: "Scenarios, fixtures and assertions across browser, API and Flutter tests.", href: "#quality" },
      { meta: "Browser and network", title: "Cypress Automation", body: "Inline intercept mocks, spies and API assertions over search, cart and auth flows.", href: "#project-cypress-automation" },
      { meta: "pytest and WebDriver", title: "Selenium Savvy Admin Tests", body: "Explicit waits and fixtures for login, students, classes and fee workflows.", href: "#project-selenium-savvy-admin-tests" },
    ],
    skillOrder: ["quality", "tools", "backend", "data", "connections", "languages", "mobile", "ai"],
    projectOrder: ["cypress-automation", "selenium-savvy-admin-tests", "smart-campus", "careschedule", "devinterview", "weather-forecast-pk", "flashcard-quiz"],
  },
];
