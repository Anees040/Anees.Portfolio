"use client";

import Image from "next/image";
import Link from "next/link";
import { type CSSProperties, useLayoutEffect, useRef } from "react";
import { additionalProjects } from "@/lib/additional-projects";
import { flagshipProjects } from "@/lib/flagship-projects";
import { credentials, engineeringThemes } from "@/lib/profile-content";
import styles from "./concept-story.module.css";

const STORY_DURATION = 93;
const HERO_START = -1;
const HERO_END = 6;
const HERO_SETTLED = 4.2;
const STORY_SCROLL_SPAN = STORY_DURATION - 1 - HERO_SETTLED;
const ABOUT_START = 6;
const ABOUT_END = 13;
const FITPILOT_START = 13;
const FITPILOT_END = 19;
const FITPILOT_ASPECT = 600 / 1367;
const SUKOON_START = 19;
const SUKOON_END = 25;
const SUKOON_ASPECT = 439 / 1000;
const EDUVERSE_START = 25;
const EDUVERSE_END = 31.5;
const EDUVERSE_ASPECT = 395 / 869;
const SPORTLYNK_START = 31.5;
const SPORTLYNK_END = 36;
const MORE_START = 36;
const MORE_END = 41;
const ENGINEERING_START = 41;
const ENGINEERING_END = 48;
const JOURNEY_START = 48;
const JOURNEY_END = 70;
const PROOF_START = 70;
const PROOF_END = 74;
const ASK_START = 74;
const ASK_END = 83;
const CONTACT_START = 83;
const CONTACT_END = 99;
const TWO_PI = Math.PI * 2;
const CONTACT_EMAIL = "muhammadanees0511@gmail.com";

const ABOUT_ROLES = [
  {
    title: "Flutter Developer",
    description: "I build the whole app: interface, local data and native Android where it matters.",
    tags: ["Flutter", "Dart", "Riverpod", "SQLite", "Firebase", "Kotlin"],
  },
  {
    title: "Backend Developer",
    description: "I design APIs and data that stay correct when two people act at once.",
    tags: ["Node.js", "Express", "PostgreSQL", "FastAPI", "Socket.IO", "Supabase"],
  },
  {
    title: "SQA Engineer",
    description: "I try to break it first, then automate the check so it stays fixed.",
    tags: ["Cypress", "Selenium", "Playwright", "flutter_test", "pytest", "GitHub Actions"],
  },
  {
    title: "Full-Stack Developer",
    description: "I connect Flutter clients to Node.js, PostgreSQL and Firebase, from the interface through the API to the data.",
    tags: ["Flutter", "Node.js", "Express", "PostgreSQL", "Firebase", "Supabase"],
  },
] as const;

const NAV_ITEMS = [
  { id: "home", label: "Home", at: 3, activeAt: 0 },
  { id: "about", label: "About", at: 10, activeAt: 6 },
  { id: "work", label: "Work", at: 16, activeAt: 13 },
  { id: "engineering", label: "Engineering", at: 44, activeAt: 41 },
  { id: "journey", label: "Journey", at: 55, activeAt: 48 },
  { id: "ask", label: "Ask", at: 79, activeAt: 74 },
  { id: "contact", label: "Contact", at: 87, activeAt: 83 },
] as const;

const LEGACY_ANCHORS = [
  { id: "fitpilot", at: FITPILOT_START },
  { id: "sukoon", at: SUKOON_START },
  { id: "eduverse", at: EDUVERSE_START },
  { id: "sportlynk", at: SPORTLYNK_START },
  { id: "building", at: ENGINEERING_START },
  { id: "playground", at: ENGINEERING_START },
  { id: "certificates", at: PROOF_START },
] as const;

const HERO_ORBITS = [
  { rx: 0.74, ry: 0.62, rotation: -0.16, speed: 0.12, direction: 1 },
  { rx: 0.82, ry: 0.68, rotation: 0.05, speed: 0.095, direction: -1 },
  { rx: 0.9, ry: 0.76, rotation: 0.22, speed: 0.075, direction: 1 },
] as const;

const HERO_TOOLS = [
  { name: "Flutter", icon: "/brand/flutter.svg", orbit: 2, phase: -0.55 },
  { name: "Dart", icon: "/brand/dart.svg", orbit: 1, phase: 1.15 },
  { name: "Node.js", icon: "/brand/nodejs.svg", orbit: 0, phase: 2.35 },
  { name: "PostgreSQL", icon: "/brand/postgresql.svg", orbit: 2, phase: 2.65 },
  { name: "Firebase", icon: "/brand/firebase.svg", orbit: 1, phase: 4.25 },
  { name: "GitHub", icon: "/brand/github.svg", orbit: 0, phase: 5.55 },
] as const;

const SPORTLYNK_PROJECT = flagshipProjects.find(project => project.slug === "sportlynk");
const SPORTLYNK_SCREENSHOTS = SPORTLYNK_PROJECT?.images ?? [];
const MORE_PROJECTS = additionalProjects;
const MORE_PROJECT_COUNT = MORE_PROJECTS.length;
const MORE_PROJECT_NOTES: Record<string, string> = {
  "smart-campus": "Role-based campus service-request API with a strict one-step lifecycle.",
  careschedule: "Appointment API with a React admin client and role-gated access.",
  devinterview: "Voice-first interview practice client and PostgreSQL service.",
  "weather-forecast-pk": "Flutter forecast app with city conditions and appearance settings.",
  "flashcard-quiz": "Offline flip-card study app built for the CodeAlpha internship task.",
  "cypress-automation": "Browser and API interception suite for shopping and auth flows.",
  "selenium-savvy-admin-tests": "pytest and WebDriver suite for admin enrollment and fee flows.",
};

const ENGINEERING_SHORT_LABELS = {
  mobile: "Mobile",
  backend: "Backend",
  offline: "Offline",
  quality: "Quality",
  ai: "AI",
} as const;

const ENGINEERING_TITLES = {
  mobile: "Mobile architecture",
  backend: "Correct by data",
  offline: "Offline first",
  quality: "Tested",
  ai: "AI, safely",
} as const;

const ENGINEERING_TECH: Record<string, readonly string[]> = {
  mobile: ["Flutter", "Dart", "Kotlin", "MethodChannel", "Android alarms"],
  backend: ["Node.js", "Express", "PostgreSQL", "Socket.IO", "FastAPI"],
  offline: ["Flutter", "Dart", "Riverpod", "SQLite", "Supabase"],
  quality: ["Flutter test", "Cypress", "Selenium", "pytest", "GitHub Actions"],
  ai: ["Node.js", "Express", "Gemini", "Firebase"],
};

type JourneyCategory = "education" | "internship" | "event" | "project";

const JOURNEY_CATEGORY_COLORS: Record<JourneyCategory, string> = {
  education: "#c9a27e",
  internship: "#c0603f",
  event: "#c29a55",
  project: "#d7b9a5",
};

const JOURNEY_MILESTONES: ReadonlyArray<{
  title: string;
  label: string;
  category: JourneyCategory;
  icon: "building" | "book" | "briefcase" | "calendar" | "goal";
  color?: string;
}> = [
  {
    title: "APS Pothwar",
    label: "Matric · 2018–2020",
    category: "education",
    icon: "building",
    color: "#8a5a44",
  },
  {
    title: "Intermediate education",
    label: "Intermediate · 2020–2022",
    category: "education",
    icon: "book",
  },
  {
    title: "COMSATS University Islamabad",
    label: "BS Software Engineering · 2023–2027 · In progress",
    category: "education",
    icon: "building",
    color: "#8a5a44",
  },
  {
    title: "CodeAlpha",
    label: "Flutter App Development Internship · July–August 2026",
    category: "internship",
    icon: "briefcase",
    color: "#c0603f",
  },
  {
    title: "COMSATS Career Expo Fall 2026",
    label: "Event · December 22, 2026",
    category: "event",
    icon: "calendar",
  },
  {
    title: "SportLynk",
    label: "Final-year team project · In development",
    category: "project",
    icon: "goal",
  },
];

const ASK_PREVIEWS = [
  {
    question: "How does Sukoon work offline?",
    answer: "The phone prepares the prayer schedule itself, and native Android alarms run it even when the app is closed.",
  },
  {
    question: "What happens if two people book one slot?",
    answer: "SportLynk holds the slot with an expiry and a row lock, so exactly one booking is accepted.",
  },
  {
    question: "How does FitPilot avoid losing data?",
    answer: "It writes to SQLite first, then a sync queue retries until the server has it.",
  },
] as const;

const FITPILOT_SCREENS = [
  {
    label: "Today",
    src: "/projects/fitpilot-today.jpg",
    alt: "FitPilot Today screen showing food logging, a calorie range and activity planning.",
  },
  {
    label: "Food log",
    src: "/projects/stories/fitpilot-log.webp",
    alt: "FitPilot food logging screen with catalog entries and search.",
  },
  {
    label: "Burn plan",
    src: "/projects/stories/fitpilot-plan.webp",
    alt: "FitPilot burn plan with activity options and estimated minutes.",
  },
  {
    label: "Programs",
    src: "/projects/stories/fitpilot-programs.webp",
    alt: "FitPilot workout programs screen for building a training routine.",
  },
] as const;

const SUKOON_SCREENS = [
  {
    src: "/projects/sukoon-home.jpeg",
    alt: "Sukoon home screen with the next prayer, daily prayer times and automatic silent-mode controls.",
  },
  {
    src: "/projects/stories/sukoon-tracker.webp",
    alt: "Sukoon prayer tracker with daily tracking and a calendar.",
  },
  {
    src: "/projects/stories/sukoon-qibla.webp",
    alt: "Sukoon Qibla direction screen with a compass.",
  },
  {
    src: "/projects/stories/sukoon-city.jpg",
    alt: "Sukoon prayer times city search with Pakistani cities in English and Urdu.",
  },
  {
    src: "/projects/stories/sukoon-settings.jpg",
    alt: "Sukoon auto-silent duration, jamaat delay and prayer calculation settings.",
  },
  {
    src: "/projects/stories/sukoon-permissions.webp",
    alt: "Sukoon permission screen explaining Do Not Disturb, alarms and notification access.",
  },
] as const;

const EDUVERSE_ROLES = [
  {
    label: "Student",
    front: {
      src: "/projects/stories/eduverse-course.webp",
      alt: "EduVerse student course detail showing video lessons, progress and assessments.",
    },
    back: {
      src: "/projects/stories/eduverse-assignments.jpg",
      alt: "EduVerse student assignments list with pending and graded work.",
    },
  },
  {
    label: "Teacher",
    front: {
      src: "/projects/stories/eduverse-teacher.webp",
      alt: "EduVerse teacher home screen with course and student totals and AI learning tools.",
    },
    back: {
      src: "/projects/stories/eduverse-revenue.jpg",
      alt: "EduVerse revenue dashboard showing lifetime revenue, enrollments and course performance.",
    },
  },
  {
    label: "Admin",
    front: {
      src: "/projects/stories/eduverse-analytics.jpg",
      alt: "EduVerse admin analytics screen with platform revenue and content insights.",
    },
    back: {
      src: "/projects/stories/eduverse-users.jpg",
      alt: "EduVerse admin user management screen listing students and teachers.",
    },
  },
] as const;

type Particle = {
  x: number;
  y: number;
  z: number;
  k: number;
  tx: number;
  ty: number;
  ox: number;
  oy: number;
  vx: number;
  vy: number;
  driftX: number;
  driftY: number;
  tone: number;
};

type DustCell = {
  x: number;
  y: number;
  d: number;
  u: number;
  v: number;
  color: string;
};

type HeroLayout = {
  visible: boolean;
  copyOpacity: number;
  copyOffsetY: number;
  portraitOpacity: number;
  portraitClipRight: number;
  portraitRotation: number;
  showDust: boolean;
  dissolve: number;
  k: number;
  out: number;
  cx: number;
  cy: number;
  r: number;
};

type FitScreenLayout = {
  x: number;
  y: number;
  z: number;
  ry: number;
  rz: number;
  scale: number;
  opacity: number;
  hidden: boolean;
  selected: boolean;
};

type FitLayout = {
  visible: boolean;
  copyOpacity: number;
  copyOffsetY: number;
  tiltX: number;
  tiltY: number;
  cx: number;
  cy: number;
  h: number;
  screens: FitScreenLayout[];
};

type SukoonScreenLayout = {
  x: number;
  y: number;
  z: number;
  ry: number;
  scale: number;
  opacity: number;
};

type SukoonLayout = {
  visible: boolean;
  copyOpacity: number;
  copyOffsetY: number;
  tiltX: number;
  tiltY: number;
  cx: number;
  cy: number;
  h: number;
  screens: SukoonScreenLayout[];
};

type EduverseRoleLayout = {
  x: number;
  y: number;
  z: number;
  ry: number;
  rz: number;
  opacity: number;
  front: boolean;
  labelX: number;
  labelY: number;
};

type EduverseLayout = {
  visible: boolean;
  copyOpacity: number;
  copyOffsetY: number;
  opacity: number;
  tiltX: number;
  tiltY: number;
  cx: number;
  cy: number;
  hh: number;
  roles: EduverseRoleLayout[];
};

type SportlynkLayout = {
  visible: boolean;
  opacity: number;
  copyOpacity: number;
  copyOffsetY: number;
  cx: number;
  cy: number;
  w: number;
  d: number;
  u: number;
  tiltX: number;
  tiltY: number;
  zone: {
    dashW: number;
    phoneH: number;
    dashTop: number;
    phoneTop: number;
  } | null;
};

type EngineeringLayout = {
  visible: boolean;
  opacity: number;
  copyOpacity: number;
  copyOffsetY: number;
  cx: number;
  cy: number;
  x0: number;
  w: number;
  y: number;
  titleY: number;
  tiltX: number;
  tiltY: number;
  themeIndex: number;
  themeProgress: number;
};

type JourneyLayout = {
  visible: boolean;
  opacity: number;
  enter: number;
  pos: number;
  activeIndex: number;
  moving: boolean;
  cx: number;
  cy: number;
  r: number;
  rotation: number;
  iconScale: number;
};

const clamp01 = (value: number) => Math.max(0, Math.min(1, value));
const smooth = (value: number) => {
  const x = clamp01(value);
  return x * x * (3 - 2 * x);
};
const mix = (from: number, to: number, amount: number) => from + (to - from) * amount;

function getFitTarget(index: number, selected: number) {
  const count = FITPILOT_SCREENS.length;
  let delta = index - selected;
  if (delta > count / 2) delta -= count;
  if (delta <= -count / 2) delta += count;
  const hidden = Math.abs(delta) >= count / 2;
  return {
    slot: hidden ? Math.sign(delta || 1) * 1.9 : delta,
    presence: hidden ? 0 : 1,
  };
}

function createRandom(seed = 7) {
  let state = seed;
  return () => {
    state = (state * 16807) % 2147483647;
    return state / 2147483647;
  };
}

function anchorTop(at: number) {
  const percent = clamp01((at - HERO_SETTLED) / STORY_SCROLL_SPAN) * 100;
  return `calc(${percent}% - ${percent}vh)`;
}

export function ConceptStory() {
  const rootRef = useRef<HTMLElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const heroSceneRef = useRef<HTMLElement>(null);
  const heroCopyRef = useRef<HTMLDivElement>(null);
  const heroToolsRef = useRef<HTMLUListElement>(null);
  const portraitRef = useRef<HTMLImageElement>(null);
  const fitSceneRef = useRef<HTMLElement>(null);
  const fitCopyRef = useRef<HTMLDivElement>(null);
  const fitFanRef = useRef<HTMLDivElement>(null);
  const sukoonSceneRef = useRef<HTMLElement>(null);
  const sukoonCopyRef = useRef<HTMLDivElement>(null);
  const sukoonFanRef = useRef<HTMLDivElement>(null);
  const eduverseSceneRef = useRef<HTMLElement>(null);
  const eduverseCopyRef = useRef<HTMLDivElement>(null);
  const eduverseFanRef = useRef<HTMLDivElement>(null);
  const sportlynkSceneRef = useRef<HTMLElement>(null);
  const sportlynkCopyRef = useRef<HTMLDivElement>(null);
  const sportlynkShotsRef = useRef<HTMLDivElement>(null);
  const moreSceneRef = useRef<HTMLElement>(null);
  const moreCopyRef = useRef<HTMLDivElement>(null);
  const moreRingRef = useRef<HTMLDivElement>(null);
  const moreIndexRef = useRef<HTMLSpanElement>(null);
  const engineeringSceneRef = useRef<HTMLElement>(null);
  const engineeringCopyRef = useRef<HTMLDivElement>(null);
  const engineeringThemeNameRef = useRef<HTMLParagraphElement>(null);
  const engineeringThemeBodyRef = useRef<HTMLParagraphElement>(null);
  const engineeringProjectRef = useRef<HTMLSpanElement>(null);
  const engineeringLinkRef = useRef<HTMLAnchorElement>(null);
  const engineeringTechRef = useRef<HTMLDivElement>(null);
  const journeySceneRef = useRef<HTMLElement>(null);
  const journeyTitleRef = useRef<HTMLHeadingElement>(null);
  const journeyLabelRef = useRef<HTMLParagraphElement>(null);
  const journeyDotsRef = useRef<HTMLDivElement>(null);
  const journeyHeadRef = useRef<HTMLDivElement>(null);
  const proofSceneRef = useRef<HTMLElement>(null);
  const proofCopyRef = useRef<HTMLDivElement>(null);
  const proofGridRef = useRef<HTMLDivElement>(null);
  const askSceneRef = useRef<HTMLElement>(null);
  const askCopyRef = useRef<HTMLDivElement>(null);
  const askPanelRef = useRef<HTMLDivElement>(null);
  const askQuestionRef = useRef<HTMLParagraphElement>(null);
  const askAnswerRef = useRef<HTMLParagraphElement>(null);
  const contactSceneRef = useRef<HTMLElement>(null);
  const contactCopyRef = useRef<HTMLDivElement>(null);
  const contactEnvelopeRef = useRef<HTMLDivElement>(null);
  const contactLetterRef = useRef<HTMLDivElement>(null);
  const contactFrontRef = useRef<HTMLDivElement>(null);
  const contactFlapRef = useRef<HTMLDivElement>(null);
  const aboutSceneRef = useRef<HTMLElement>(null);
  const aboutCopyRef = useRef<HTMLDivElement>(null);
  const aboutCardRef = useRef<HTMLDivElement>(null);
  const aboutRoleTitleRef = useRef<HTMLElement>(null);
  const aboutRoleDescriptionRef = useRef<HTMLParagraphElement>(null);
  const aboutRoleTagsRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const root = rootRef.current;
    const nav = navRef.current;
    const canvas = canvasRef.current;
    const heroScene = heroSceneRef.current;
    const heroCopy = heroCopyRef.current;
    const heroToolsList = heroToolsRef.current;
    const portraitElement = portraitRef.current;
    const fitScene = fitSceneRef.current;
    const fitCopy = fitCopyRef.current;
    const fitFan = fitFanRef.current;
    const sukoonScene = sukoonSceneRef.current;
    const sukoonCopy = sukoonCopyRef.current;
    const sukoonFan = sukoonFanRef.current;
    const eduverseScene = eduverseSceneRef.current;
    const eduverseCopy = eduverseCopyRef.current;
    const eduverseFan = eduverseFanRef.current;
    const sportlynkScene = sportlynkSceneRef.current;
    const sportlynkCopy = sportlynkCopyRef.current;
    const sportlynkShots = sportlynkShotsRef.current;
    const moreScene = moreSceneRef.current;
    const moreCopy = moreCopyRef.current;
    const moreRing = moreRingRef.current;
    const moreIndex = moreIndexRef.current;
    const engineeringScene = engineeringSceneRef.current;
    const engineeringCopy = engineeringCopyRef.current;
    const engineeringThemeName = engineeringThemeNameRef.current;
    const engineeringThemeBody = engineeringThemeBodyRef.current;
    const engineeringProject = engineeringProjectRef.current;
    const engineeringLink = engineeringLinkRef.current;
    const engineeringTech = engineeringTechRef.current;
    const journeyScene = journeySceneRef.current;
    const journeyTitle = journeyTitleRef.current;
    const journeyLabel = journeyLabelRef.current;
    const journeyDots = journeyDotsRef.current;
    const journeyHead = journeyHeadRef.current;
    const proofScene = proofSceneRef.current;
    const proofCopy = proofCopyRef.current;
    const proofGrid = proofGridRef.current;
    const askScene = askSceneRef.current;
    const askCopy = askCopyRef.current;
    const askPanel = askPanelRef.current;
    const askQuestion = askQuestionRef.current;
    const askAnswer = askAnswerRef.current;
    const contactScene = contactSceneRef.current;
    const contactCopy = contactCopyRef.current;
    const contactEnvelope = contactEnvelopeRef.current;
    const contactLetter = contactLetterRef.current;
    const contactFront = contactFrontRef.current;
    const contactFlap = contactFlapRef.current;
    const aboutScene = aboutSceneRef.current;
    const aboutCopy = aboutCopyRef.current;
    const aboutCard = aboutCardRef.current;
    const aboutRoleTitle = aboutRoleTitleRef.current;
    const aboutRoleDescription = aboutRoleDescriptionRef.current;
    const aboutRoleTags = aboutRoleTagsRef.current;
    if (
      !root ||
      !nav ||
      !canvas ||
      !heroScene ||
      !heroCopy ||
      !heroToolsList ||
      !portraitElement ||
      !fitScene ||
      !fitCopy ||
      !fitFan ||
      !sukoonScene ||
      !sukoonCopy ||
      !sukoonFan ||
      !eduverseScene ||
      !eduverseCopy ||
      !eduverseFan ||
      !sportlynkScene ||
      !sportlynkCopy ||
      !moreScene ||
      !moreCopy ||
      !moreRing ||
      !moreIndex ||
      !engineeringScene ||
      !engineeringCopy ||
      !engineeringThemeName ||
      !engineeringThemeBody ||
      !engineeringProject ||
      !engineeringLink ||
      !engineeringTech ||
      !journeyScene ||
      !journeyTitle ||
      !journeyLabel ||
      !journeyDots ||
      !journeyHead ||
      !proofScene ||
      !proofCopy ||
      !proofGrid ||
      !askScene ||
      !askCopy ||
      !askPanel ||
      !askQuestion ||
      !askAnswer ||
      !contactScene ||
      !contactCopy ||
      !contactEnvelope ||
      !contactLetter ||
      !contactFront ||
      !contactFlap ||
      !aboutScene ||
      !aboutCopy ||
      !aboutCard ||
      !aboutRoleTitle ||
      !aboutRoleDescription ||
      !aboutRoleTags
    ) return;
    const aboutTabs = Array.from(aboutCopy.querySelectorAll<HTMLButtonElement>("[data-role-tab]"));
    const heroTools = Array.from(heroToolsList.querySelectorAll<HTMLElement>("[data-hero-tool]"));
    const heroSepX = new Float32Array(HERO_TOOLS.length);
    const heroSepY = new Float32Array(HERO_TOOLS.length);
    const fitScreens = Array.from(fitScene.querySelectorAll<HTMLButtonElement>("[data-fit-screen]"));
    const fitSelectButtons = Array.from(fitScene.querySelectorAll<HTMLButtonElement>("[data-fit-select]"));
    const sukoonScreens = Array.from(sukoonScene.querySelectorAll<HTMLElement>("[data-sukoon-screen]"));
    const eduverseRoles = Array.from(eduverseScene.querySelectorAll<HTMLElement>("[data-eduverse-role]"));
    const moreCards = Array.from(moreRing.querySelectorAll<HTMLElement>("[data-more-card]"));
    const morePagerButtons = Array.from(moreCopy.querySelectorAll<HTMLButtonElement>("[data-more-select]"));
    const engineeringTabs = Array.from(engineeringCopy.querySelectorAll<HTMLButtonElement>("[data-eng-theme]"));
    const proofCards = Array.from(proofGrid.querySelectorAll<HTMLElement>("[data-proof-card]"));
    const askPreviewButtons = Array.from(askScene.querySelectorAll<HTMLButtonElement>("[data-ask-preview]"));
    const askOpenButton = askScene.querySelector<HTMLButtonElement>("[data-ask-open]");
    const contactCopyButton = contactScene.querySelector<HTMLButtonElement>("[data-copy-email]");
    const navLinks = Array.from(nav.querySelectorAll<HTMLAnchorElement>("[data-story-nav]"));
    const sportlynkFigures = Array.from(sportlynkScene.querySelectorAll<HTMLElement>("[data-shot-index]"));

    const context = canvas.getContext("2d");
    if (!context) return;

    const reducedQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let disposed = false;
    let running = false;
    let frameId = 0;
    let resizeFrameId = 0;
    let lastFrame = performance.now();
    let scrollOffset = 0;
    let introStartedAt = performance.now();
    let activeNav = -1;
    let width = 0;
    let height = 0;
    let isPortrait = false;
    let dpr = 1;
    let safeTop = 0;
    let safeLeft = 0;
    let safeBottom = 0;
    let fontDisplay = "serif";
    let fontSans = "sans-serif";
    let particles: Particle[] = [];
    let dustCells: DustCell[] = [];
    let dustD = 0;
    let dustGrid = 0;
    let portraitImage: HTMLImageElement | null = null;
    let portraitReady = false;
    let cleanupPortrait: () => void = () => undefined;
    let dustFailed = false;
    let heroCopyBottom = 0;
    let heroCopyRight = 0;
    let fitCopyBottom = 0;
    let fitCopyRight = 0;
    let fitTiltX = 0;
    let fitTiltY = 0;
    let fitSelected = 1;
    let fitEaseLast = performance.now();
    let hoveredFit: number | null = null;
    const fitSlots = FITPILOT_SCREENS.map((_, index) => getFitTarget(index, fitSelected).slot);
    const fitPresence = FITPILOT_SCREENS.map((_, index) => getFitTarget(index, fitSelected).presence);
    const fitHoverLift = FITPILOT_SCREENS.map(() => 0);
    let sukoonCopyBottom = 0;
    let sukoonCopyRight = 0;
    let sukoonTiltX = 0;
    let sukoonTiltY = 0;
    let eduverseCopyBottom = 0;
    let eduverseCopyRight = 0;
    let eduverseTiltX = 0;
    let eduverseTiltY = 0;
    let sportlynkCopyBottom = 0;
    let sportlynkCopyRight = 0;
    let sportlynkTiltX = 0;
    let sportlynkTiltY = 0;
    let sportlynkShotsOk = SPORTLYNK_SCREENSHOTS.length > 0;
    let sportlynkZoneKey = "";
    if (sportlynkFigures.length > 0) {
      for (const figure of sportlynkFigures) {
        const image = figure.querySelector("img");
        if (image && image.complete && image.naturalWidth === 0) figure.dataset.failed = "true";
      }
      if (sportlynkFigures.every(figure => figure.dataset.failed === "true")) {
        sportlynkShotsOk = false;
        if (sportlynkShots) {
          sportlynkShots.dataset.failed = "true";
          sportlynkShots.style.display = "none";
        }
      }
    }
    let moreCopyBottom = 0;
    let moreCopyRight = 0;
    let moreRotation = 0;
    let moreSelected: number | null = null;
    let moreHovered: number | null = null;
    let moreWasVisible = false;
    let moreEaseLast = performance.now();
    const moreLift = MORE_PROJECTS.map(() => 0);
    let engineeringCopyBottom = 0;
    let engineeringCopyRight = 0;
    let engineeringTiltX = 0;
    let engineeringTiltY = 0;
    let engineeringPick: number | null = null;
    let engineeringShown = -1;
    let engineeringWasVisible = false;
    let journeyActive = -1;
    let journeyHeadBottom = 0;
    let proofCopyBottom = 0;
    let proofCardHeight = 140;
    let proofCardWidth = 200;
    let askCopyBottom = 0;
    let askPick: number | null = null;
    let askShown = -1;
    let askActionAt = 0;
    let askWasVisible = false;
    let contactCopyBottom = 0;
    let particleDelta = 0.016;
    let copyResetTimer = 0;
    let pointerX = -999;
    let pointerY = -999;
    let pointerActive = false;
    let pointerFine = false;
    let aboutPick: number | null = null;
    let aboutShown = 0;
    let aboutLastTab = -1;
    let aboutCurrentAngle = -8;
    let aboutCopyBottom = 0;
    let aboutCardHeight = 190;
    let aboutWasVisible = false;
    let aboutFlip: {
      from: number;
      to: number;
      startedAt: number;
      swapped: boolean;
      fromAngle: number;
    } | null = null;

    const readEnvironment = () => {
      const rootStyle = getComputedStyle(document.documentElement);
      const displayFamily = rootStyle.getPropertyValue("--font-instrument-serif").trim();
      const sansFamily = rootStyle.getPropertyValue("--font-dm-sans").trim();
      const topInset = Number.parseFloat(rootStyle.getPropertyValue("--safe-top"));
      const leftInset = Number.parseFloat(rootStyle.getPropertyValue("--safe-left"));
      const bottomInset = Number.parseFloat(rootStyle.getPropertyValue("--safe-bottom"));
      fontDisplay = displayFamily || "serif";
      fontSans = sansFamily || "sans-serif";
      safeTop = Number.isFinite(topInset) ? topInset : 0;
      safeLeft = Number.isFinite(leftInset) ? leftInset : 0;
      safeBottom = Number.isFinite(bottomInset) ? bottomInset : 0;
    };

    const measureCopy = () => {
      heroCopyBottom = heroCopy.offsetTop + heroCopy.offsetHeight;
      heroCopyRight = heroCopy.offsetLeft + heroCopy.offsetWidth;
      fitCopyBottom = fitCopy.offsetTop + fitCopy.offsetHeight;
      fitCopyRight = fitCopy.offsetLeft + fitCopy.offsetWidth;
      sukoonCopyBottom = sukoonCopy.offsetTop + sukoonCopy.offsetHeight;
      sukoonCopyRight = sukoonCopy.offsetLeft + sukoonCopy.offsetWidth;
      eduverseCopyBottom = eduverseCopy.offsetTop + eduverseCopy.offsetHeight;
      eduverseCopyRight = eduverseCopy.offsetLeft + eduverseCopy.offsetWidth;
      sportlynkCopyBottom = sportlynkCopy.offsetTop + sportlynkCopy.offsetHeight;
      sportlynkCopyRight = sportlynkCopy.offsetLeft + sportlynkCopy.offsetWidth;
      moreCopyBottom = moreCopy.offsetTop + moreCopy.offsetHeight;
      moreCopyRight = moreCopy.offsetLeft + moreCopy.offsetWidth;
      engineeringCopyBottom = engineeringCopy.offsetTop + engineeringCopy.offsetHeight;
      engineeringCopyRight = engineeringCopy.offsetLeft + engineeringCopy.offsetWidth;
      journeyHeadBottom = journeyHead.offsetTop + journeyHead.offsetHeight;
      proofCopyBottom = proofCopy.offsetTop + proofCopy.offsetHeight;
      proofCardHeight = Math.max(112, ...proofCards.map(card => card.offsetHeight));
      proofCardWidth = Math.max(112, ...proofCards.map(card => card.offsetWidth));
      askCopyBottom = askCopy.offsetTop + askCopy.offsetHeight;
      contactCopyBottom = contactCopy.offsetTop + contactCopy.offsetHeight;
      aboutCopyBottom = aboutCopy.offsetTop + aboutCopy.offsetHeight;
      aboutCardHeight = aboutCard.offsetHeight;
    };

    const sampleTypography = () => {
      if (!width || !height) return;
      try {
        const offscreen = document.createElement("canvas");
        offscreen.width = Math.max(1, Math.round(width));
        offscreen.height = Math.max(1, Math.round(height));
        const offscreenContext = offscreen.getContext("2d");
        if (!offscreenContext) return;

        offscreenContext.font = `${isPortrait ? width * 0.34 : width * 0.2}px ${fontDisplay}`;
        offscreenContext.textAlign = "center";
        offscreenContext.fillStyle = "#ffffff";
        offscreenContext.fillText("Anees.", width / 2, height / 2);

        const pixels = offscreenContext.getImageData(0, 0, offscreen.width, offscreen.height).data;
        const targets: Array<[number, number]> = [];
        for (let y = 0; y < height; y += 5) {
          for (let x = 0; x < width; x += 5) {
            if (pixels[(y * offscreen.width + x) * 4 + 3] > 128) targets.push([x, y]);
          }
        }

        const random = createRandom(7);
        const particleCount = width < 560 ? 560 : width < 900 ? 820 : 1100;
        particles = Array.from({ length: particleCount }, (_, index) => {
          const target = targets[(index * 7919) % targets.length] ?? [width / 2, height / 2];
          return {
            x: random() * width,
            y: random() * height,
            z: 0.3 + random(),
            k: random() * 6.3,
            tx: target[0],
            ty: target[1],
            ox: 0,
            oy: 0,
            vx: 0,
            vy: 0,
            driftX: (random() - 0.5) * 6.4,
            driftY: (random() - 0.5) * 4.8,
            tone: random() > 0.6 ? 1 : 0,
          };
        });
      } catch {
        // Keep the previous particle sample if canvas read-back is unavailable.
      }
    };

    const measure = () => {
      width = Math.max(1, window.innerWidth);
      height = Math.max(1, window.innerHeight);
      isPortrait = height > width;
      const dprCap = width < 700 ? 1.5 : 2;
      dpr = Math.min(window.devicePixelRatio || 1, dprCap);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      readEnvironment();
      measureCopy();
      sampleTypography();
    };

    const ensureDust = (diameter: number) => {
      if (dustFailed) return false;
      if (!portraitImage || !portraitReady) return false;
      if (dustD === diameter && dustCells.length > 0) return true;

      try {
        const grid = width < 640 ? 104 : 120;
        const offscreen = document.createElement("canvas");
        offscreen.width = grid;
        offscreen.height = grid;
        const offscreenContext = offscreen.getContext("2d");
        if (!offscreenContext) return false;

        const sourceWidth = portraitImage.naturalWidth;
        const sourceHeight = portraitImage.naturalHeight;
        const scale = Math.max(grid / sourceWidth, grid / sourceHeight);
        const drawWidth = sourceWidth * scale;
        const drawHeight = sourceHeight * scale;
        offscreenContext.drawImage(portraitImage, (grid - drawWidth) / 2, (grid - drawHeight) / 2, drawWidth, drawHeight);

        const data = offscreenContext.getImageData(0, 0, grid, grid).data;
        const random = createRandom(11);
        const cells: DustCell[] = [];
        for (let y = 0; y < grid; y += 1) {
          for (let x = 0; x < grid; x += 1) {
            const dx = x + 0.5 - grid / 2;
            const dy = y + 0.5 - grid / 2;
            if (dx * dx + dy * dy > (grid * grid) / 4) continue;
            const offset = (y * grid + x) * 4;
            cells.push({
              x: (x / grid - 0.5) * diameter,
              y: (y / grid - 0.5) * diameter,
              d: (1 - x / grid) * 0.6 + random() * 0.18,
              u: random(),
              v: random(),
              color: `rgb(${data[offset]}, ${data[offset + 1]}, ${data[offset + 2]})`,
            });
          }
        }

        dustCells = cells;
        dustD = diameter;
        dustGrid = grid;
        return true;
      } catch {
        dustCells = [];
        dustFailed = true;
        return false;
      }
    };

    const getHeroOrbits = (layout: HeroLayout) => {
      const portraitRadius = layout.r * 0.5;
      const iconClearance = isPortrait ? 17 : 18;
      const edge = 28;
      const minRx = Math.min(Math.max(1, width / 2 - edge), Math.max(layout.r * 0.64, portraitRadius + iconClearance + 10));
      const availableRx = isPortrait
        ? width / 2 - edge
        : Math.min(layout.cx - (heroCopyRight + 24), width - edge - layout.cx);
      const maxRx = Math.max(minRx, availableRx);
      const minRy = Math.max(layout.r * 0.58, portraitRadius + iconClearance + 7);
      const availableRy = isPortrait
        ? Math.min(layout.cy - (heroCopyBottom + 20), height - safeBottom - edge - layout.cy)
        : height <= 560
          ? Math.min(layout.cy - (54 + edge), height - safeBottom - edge - layout.cy)
          : height * 0.5 - edge;
      const maxRy = Math.max(minRy, availableRy);
      const lowRx = Math.min(minRx, maxRx);
      const lowRy = Math.min(minRy, maxRy);
      return HERO_ORBITS.map((orbit, index) => {
        const spread = 0.28 + (index / (HERO_ORBITS.length - 1)) * 0.72;
        let rx = mix(lowRx, maxRx, spread);
        let ry = mix(lowRy, maxRy, spread);
        const cos = Math.cos(orbit.rotation);
        const sin = Math.sin(orbit.rotation);
        const extentX = Math.hypot(rx * cos, ry * sin);
        const extentY = Math.hypot(rx * sin, ry * cos);
        const fit = Math.min(1, maxRx / Math.max(1, extentX), maxRy / Math.max(1, extentY));
        rx *= fit;
        ry *= fit;
        rx = Math.min(maxRx, Math.max(rx, portraitRadius + iconClearance + 6));
        ry = Math.min(maxRy, Math.max(ry, portraitRadius + iconClearance + 3));
        return {
          rx,
          ry,
          rotation: orbit.rotation,
          speed: orbit.speed * orbit.direction,
        };
      });
    };

    const computeHeroLayout = (time: number, reduced: boolean): HeroLayout => {
      const enter = smooth((time - HERO_START) / 0.9);
      const exit = smooth((time - HERO_END + 0.6) / 0.6);
      const visible = reduced ? time < HERO_END : enter * (1 - exit) > 0.001;
      const copyOpacity = reduced
        ? time < HERO_END ? 1 : 0
        : smooth((time - 3) / 1) * (1 - smooth((time - 5.4) / 0.6));
      const copyOffsetY = reduced ? 0 : (1 - enter) * 60 - exit * 60;

      let r = Math.min(isPortrait ? width * 0.62 : width * 0.3, height * (isPortrait ? 0.36 : 0.6));
      const cx = isPortrait ? width / 2 : width * 0.69;
      let cy = isPortrait ? height * 0.68 : height * 0.52;

      if (!isPortrait && height <= 520) {
        r = Math.min(r, height * 0.54);
        cy = height * 0.54;
      }

      if (isPortrait) {
        const minTop = heroCopyBottom + Math.max(12, height * 0.022);
        const maxBottom = height - Math.max(16, safeBottom + 12);
        const available = Math.max(96, maxBottom - minTop);
        r = Math.min(r, available / 1.4);
        cy = Math.min(cy, maxBottom - r * 0.7);
        cy = Math.max(cy, minTop + r * 0.7);
      }

      const k = reduced ? 1 : smooth((time - 2.8) / 1.4);
      const out = reduced ? 0 : (time - 4.3) / 1.5;
      const dissolve = Math.max(0, out) * 1.35;
      const showDust = !reduced && out > 0 && k > 0.99 && ensureDust(r);
      const portraitClipRight = showDust ? clamp01((dissolve - 0.04) / 0.82) * 100 : 0;
      const portraitOpacity = k;

      return {
        visible,
        copyOpacity,
        copyOffsetY,
        portraitOpacity,
        portraitClipRight,
        portraitRotation: reduced ? 0 : (1 - k) * 180,
        showDust,
        dissolve,
        k,
        out,
        cx,
        cy,
        r,
      };
    };

    const renderHero = (layout: HeroLayout, time: number, reduced: boolean) => {
      if (layout.visible) {
        heroScene.style.visibility = "visible";
        heroScene.style.opacity = "1";
        heroCopy.style.opacity = String(layout.copyOpacity);
        heroCopy.style.transform = `translateY(${layout.copyOffsetY}px)`;
        portraitElement.style.left = "0px";
        portraitElement.style.top = "0px";
        portraitElement.style.width = `${layout.r}px`;
        portraitElement.style.height = `${layout.r}px`;
        portraitElement.style.opacity = String(layout.portraitOpacity);
        portraitElement.style.clipPath = layout.portraitClipRight > 0
          ? `inset(0 ${layout.portraitClipRight}% 0 0)`
          : "none";
        portraitElement.style.transform = `translate(${layout.cx}px, ${layout.cy}px) translate(-50%, -50%) rotateY(${layout.portraitRotation}deg)`;

        const ambient = reduced ? 0 : performance.now() / 1000;
        const toolOpacity = reduced ? 1 : smooth((time - 3.8) / 0.4) * (1 - clamp01(layout.out));
        const parallaxX = !reduced && pointerActive && pointerFine ? (pointerX / Math.max(1, width) - 0.5) * 2 : 0;
        const parallaxY = !reduced && pointerActive && pointerFine ? (pointerY / Math.max(1, height) - 0.5) * 2 : 0;
        const orbits = getHeroOrbits(layout);
        const toolSize = isPortrait
          ? Math.min(31, Math.max(25, width * 0.064))
          : Math.min(34, Math.max(26, width * 0.023));
        const toolRadius = toolSize * 0.5 + 1;
        const minPair = toolSize + 11;
        const basePoints: Array<{ x: number; y: number; depth: number; scale: number; opacity: number }> = [];
        for (let index = 0; index < heroTools.length; index += 1) {
          const tool = heroTools[index];
          const meta = HERO_TOOLS[index];
          if (!tool || !meta) continue;
          const orbit = orbits[meta.orbit] ?? orbits[0];
          if (!orbit) continue;
          const angle = reduced ? meta.phase : meta.phase + ambient * orbit.speed;
          const sinAngle = Math.sin(angle);
          const cosAngle = Math.cos(angle);
          const localX = cosAngle * orbit.rx;
          const localY = sinAngle * orbit.ry;
          const cosRotation = Math.cos(orbit.rotation);
          const sinRotation = Math.sin(orbit.rotation);
          const x = layout.cx + localX * cosRotation - localY * sinRotation + parallaxX * (4 + meta.orbit * 1.5);
          const y = layout.cy + localX * sinRotation + localY * cosRotation + parallaxY * (3 + meta.orbit * 1.2);
          const depth = (sinAngle + 1) / 2;
          const scale = 0.84 + depth * 0.2;
          basePoints[index] = { x, y, depth, scale, opacity: toolOpacity * (0.62 + depth * 0.38) };
        }

        const sepDecay = reduced ? 1 : 0.982;
        const nextSepX = Float64Array.from(heroSepX, value => value * sepDecay);
        const nextSepY = Float64Array.from(heroSepY, value => value * sepDecay);
        for (let pass = 0; pass < 3; pass += 1) {
          for (let first = 0; first < basePoints.length; first += 1) {
            const a = basePoints[first];
            if (!a) continue;
            for (let second = first + 1; second < basePoints.length; second += 1) {
              const b = basePoints[second];
              if (!b) continue;
              const ax = a.x + nextSepX[first];
              const ay = a.y + nextSepY[first];
              const bx = b.x + nextSepX[second];
              const by = b.y + nextSepY[second];
              let dx = bx - ax;
              let dy = by - ay;
              let distance = Math.hypot(dx, dy);
              if (distance >= minPair) continue;
              if (distance < 0.001) {
                const radialAngle = Math.atan2(a.y - layout.cy, a.x - layout.cx);
                dx = -Math.sin(radialAngle);
                dy = Math.cos(radialAngle);
                distance = 1;
              }
              const nx = dx / distance;
              const ny = dy / distance;
              const push = (minPair - distance) * 0.5;
              nextSepX[first] -= nx * push;
              nextSepY[first] -= ny * push;
              nextSepX[second] += nx * push;
              nextSepY[second] += ny * push;
            }
          }
        }

        const minX = isPortrait ? 8 : heroCopyRight + toolRadius + 10;
        const maxX = Math.max(minX, width - 8 - toolRadius);
        const minY = isPortrait ? heroCopyBottom + toolRadius + 4 : 8 + toolRadius;
        const maxY = Math.max(minY, height - safeBottom - 8 - toolRadius);
        const minRadial = layout.r * 0.5 + toolRadius + 5;
        const sepEase = reduced ? 1 : 1 - Math.pow(1 - 0.16, particleDelta / 0.016667);
        const finalX = new Float64Array(HERO_TOOLS.length);
        const finalY = new Float64Array(HERO_TOOLS.length);
        for (let index = 0; index < basePoints.length; index += 1) {
          const point = basePoints[index];
          if (!point) continue;
          let sx = nextSepX[index] ?? 0;
          let sy = nextSepY[index] ?? 0;
          const magnitude = Math.hypot(sx, sy);
          if (magnitude > 30) {
            sx *= 30 / magnitude;
            sy *= 30 / magnitude;
          }
          heroSepX[index] += (sx - heroSepX[index]) * sepEase;
          heroSepY[index] += (sy - heroSepY[index]) * sepEase;
          finalX[index] = point.x + heroSepX[index];
          finalY[index] = point.y + heroSepY[index];
        }
        for (let pass = 0; pass < 4; pass += 1) {
          let moved = false;
          for (let first = 0; first < basePoints.length; first += 1) {
            if (!basePoints[first]) continue;
            for (let second = first + 1; second < basePoints.length; second += 1) {
              if (!basePoints[second]) continue;
              let dx = finalX[second] - finalX[first];
              let dy = finalY[second] - finalY[first];
              let distance = Math.hypot(dx, dy);
              if (distance >= minPair) continue;
              if (distance < 0.001) {
                const radialAngle = Math.atan2(basePoints[first].y - layout.cy, basePoints[first].x - layout.cx);
                dx = -Math.sin(radialAngle);
                dy = Math.cos(radialAngle);
                distance = 1;
              }
              const nx = dx / distance;
              const ny = dy / distance;
              const push = (minPair - distance) * 0.5 + 0.25;
              finalX[first] -= nx * push;
              finalY[first] -= ny * push;
              finalX[second] += nx * push;
              finalY[second] += ny * push;
              moved = true;
            }
          }
          for (let index = 0; index < basePoints.length; index += 1) {
            if (!basePoints[index]) continue;
            const relX = finalX[index] - layout.cx;
            const relY = finalY[index] - layout.cy;
            const radial = Math.hypot(relX, relY);
            if (radial < minRadial) {
              const ux = radial > 0.001 ? relX / radial : 0;
              const uy = radial > 0.001 ? relY / radial : -1;
              finalX[index] = layout.cx + ux * minRadial;
              finalY[index] = layout.cy + uy * minRadial;
            }
            finalX[index] = Math.max(minX, Math.min(maxX, finalX[index]));
            finalY[index] = Math.max(minY, Math.min(maxY, finalY[index]));
          }
          if (!moved) break;
        }
        for (let index = 0; index < basePoints.length; index += 1) {
          const point = basePoints[index];
          const tool = heroTools[index];
          if (!point || !tool) continue;
          heroSepX[index] = finalX[index] - point.x;
          heroSepY[index] = finalY[index] - point.y;
          tool.style.opacity = String(point.opacity);
          tool.style.transform = `translate3d(${finalX[index]}px, ${finalY[index]}px, 0) translate(-50%, -50%) scale(${point.scale})`;
        }
      } else {
        heroScene.style.visibility = "hidden";
        heroScene.style.opacity = "0";
      }
    };

    const drawParticles = (time: number, reduced: boolean) => {
      const as = reduced ? 0 : smooth((time - 0.3) / 1.8) * (1 - smooth((time - 2.6) / 1.2));
      const ambient = reduced ? 0 : performance.now() / 1000;
      const deltaSeconds = reduced ? 0 : particleDelta;
      const scrollPhase = reduced ? 0 : scrollOffset;
      const nearby: Array<{ x: number; y: number; pointerDistance: number }> = [];
      const pointerReach = isPortrait ? 118 : 145;

      for (const particle of particles) {
        let baseX =
          particle.x +
          ambient * particle.driftX +
          Math.sin(ambient * (0.22 + particle.z * 0.12) + particle.k) * (12 + particle.z * 18) +
          scrollPhase * (0.8 + particle.z * 1.2);
        let baseY =
          particle.y +
          ambient * particle.driftY +
          Math.cos(ambient * (0.18 + particle.z * 0.1) + particle.k * 1.3) * (10 + particle.z * 14) -
          scrollPhase * (1.8 + particle.z * 2.2);
        baseX = ((baseX % width) + width) % width;
        baseY = ((baseY % height) + height) % height;

        if (!reduced) {
          if (pointerActive) {
            const px = baseX + particle.ox;
            const py = baseY + particle.oy;
            const dx = px - pointerX;
            const dy = py - pointerY;
            const distance = Math.hypot(dx, dy);
            if (distance < pointerReach && distance > 0.001) {
              const influence = 1 - distance / pointerReach;
              const acceleration = 300 * influence * influence;
              particle.vx += (dx / distance) * acceleration * deltaSeconds;
              particle.vy += (dy / distance) * acceleration * deltaSeconds;
              particle.vx += (-dy / distance) * acceleration * 0.18 * deltaSeconds;
              particle.vy += (dx / distance) * acceleration * 0.18 * deltaSeconds;
            }
          }
          const spring = 6.8;
          const damping = 2.9;
          particle.vx += (-spring * particle.ox - damping * particle.vx) * deltaSeconds;
          particle.vy += (-spring * particle.oy - damping * particle.vy) * deltaSeconds;
          particle.ox += particle.vx * deltaSeconds;
          particle.oy += particle.vy * deltaSeconds;
          if (Math.abs(particle.ox) < 0.006 && Math.abs(particle.vx) < 0.006) {
            particle.ox = 0;
            particle.vx = 0;
          }
          if (Math.abs(particle.oy) < 0.006 && Math.abs(particle.vy) < 0.006) {
            particle.oy = 0;
            particle.vy = 0;
          }
        }

        let x = baseX + particle.ox;
        let y = baseY + particle.oy;
        if (as > 0.001) {
          x = mix(x, particle.tx, as);
          y = mix(y, particle.ty, as);
        }

        if (!reduced && pointerActive && as < 0.05) {
          const pointerDistance = Math.hypot(x - pointerX, y - pointerY);
          if (pointerDistance < 135) nearby.push({ x, y, pointerDistance });
        }

        context.globalAlpha = reduced ? 0.28 * particle.z : mix(0.32 * particle.z, 1, as);
        context.fillStyle = particle.tone ? "#c0603f" : "#dcb89f";
        const size = particle.z * (isPortrait ? 1.7 : 2) + as;
        context.fillRect(x, y, size, size);
      }

      if (!reduced && pointerActive && nearby.length > 1) {
        nearby.sort((first, second) => first.pointerDistance - second.pointerDistance);
        const points = nearby.slice(0, 16);
        context.strokeStyle = "#c0603f";
        context.lineWidth = 0.75;
        for (let first = 0; first < points.length; first += 1) {
          for (let second = first + 1; second < points.length; second += 1) {
            const a = points[first];
            const b = points[second];
            if (!a || !b) continue;
            const distance = Math.hypot(a.x - b.x, a.y - b.y);
            if (distance > 64 || distance <= 0) continue;
            const proximity = (1 - distance / 64) * (1 - Math.max(a.pointerDistance, b.pointerDistance) / 135);
            if (proximity <= 0.015) continue;
            context.globalAlpha = proximity * 0.34;
            context.beginPath();
            context.moveTo(a.x, a.y);
            context.lineTo(b.x, b.y);
            context.stroke();
          }
        }
      }
      context.globalAlpha = 1;
    };

    const drawThread = (time: number, reduced: boolean) => {
      context.globalAlpha = 0.8;
      context.strokeStyle = "#c0603f";
      context.lineWidth = 2;
      context.beginPath();
      const end = height * clamp01(time / 85);
      const baseX = (isPortrait ? width * 0.04 : width * 0.03) + safeLeft;
      const phase = reduced ? 0 : time;
      const threadX = (y: number) => baseX + Math.sin(y / 90 + phase) * width * 0.012;
      for (let y = 0; y <= end; y += 6) context.lineTo(threadX(y), y);
      context.stroke();
      context.beginPath();
      context.arc(threadX(end), end, 6, 0, Math.PI * 2);
      context.fillStyle = "#ede7db";
      context.shadowColor = "#c0603f";
      context.shadowBlur = 20;
      context.fill();
      context.shadowBlur = 0;
      context.globalAlpha = 1;
    };

    const drawDust = (cx: number, cy: number, diameter: number, dissolve: number) => {
      if (!ensureDust(diameter)) return;
      const size = diameter / dustGrid + 0.6;
      for (const cell of dustCells) {
        const k = clamp01((dissolve - cell.d) / 0.55);
        if (k <= 0 || k >= 1) continue;
        const m = k * k;
        let x = cx + cell.x + m * diameter * (0.5 + cell.u * 0.9) + Math.sin(k * 5 + cell.v * 6) * k * 18;
        let y = cy + cell.y - m * diameter * (cell.v * 0.8 - 0.15) + Math.cos(k * 4 + cell.u * 6) * k * 14;
        if (pointerActive) {
          const dx = x - pointerX;
          const dy = y - pointerY;
          const distance = Math.hypot(dx, dy);
          if (distance < 70 && distance > 0) {
            const force = (1 - distance / 70) ** 2 * 34;
            x += (dx / distance) * force;
            y += (dy / distance) * force;
          }
        }
        context.globalAlpha = 1 - m;
        context.fillStyle = cell.color;
        const z = size * (1 - k * 0.65);
        context.fillRect(x, y, z, z);
      }
      context.globalAlpha = 1;
    };

    const drawHeroCanvas = (layout: HeroLayout, time: number, reduced: boolean) => {
      if (!layout.visible) return;
      if (layout.showDust) drawDust(layout.cx, layout.cy, layout.r, layout.dissolve);

      const orbitOpacity = reduced ? 1 : layout.k * (1 - clamp01(layout.out)) * smooth((time - 3.8) / 0.4);
      context.globalAlpha = orbitOpacity * 0.62;
      context.strokeStyle = "#dcb89f";
      context.lineWidth = 1;
      const orbits = getHeroOrbits(layout);
      for (const orbit of orbits) {
        context.beginPath();
        context.ellipse(layout.cx, layout.cy, orbit.rx, orbit.ry, orbit.rotation, 0, TWO_PI);
        context.stroke();
      }
      context.globalAlpha = 1;
    };

    const computeFitLayout = (time: number, reduced: boolean): FitLayout => {
      const enter = reduced ? 1 : smooth((time - FITPILOT_START) / 0.9);
      const exit = reduced ? 0 : smooth((time - FITPILOT_END + 0.6) / 0.6);
      const opacity = reduced ? 1 : enter * (1 - exit);
      const visible = reduced
        ? time >= FITPILOT_START && time < FITPILOT_END
        : opacity > 0.001;

      const u = clamp01((time - FITPILOT_START) / (FITPILOT_END - FITPILOT_START));
      const spread = reduced ? 1 : smooth(u * 2.4);
      const settle = reduced ? 1 : smooth((u - 0.55) / 0.35);

      const cx = isPortrait ? width / 2 : width * 0.69;
      let cy = isPortrait ? height * 0.68 : height * 0.52;
      let h = isPortrait ? Math.min(height * 0.45, width * 0.95) : height * 0.72;

      if (isPortrait) {
        const top = fitCopyBottom + Math.max(12, height * 0.018);
        const bottom = height - Math.max(12, safeBottom + 8);
        const available = Math.max(120, bottom - top);
        h = Math.min(h, Math.max(96, available - 34));
        cy = Math.min(top + available / 2, bottom - h / 2 - 26);
      }

      const screenWidth = h * FITPILOT_ASPECT;
      let gap = Math.min(width * (isPortrait ? 0.3 : 0.15), h * 0.5);
      if (isPortrait) {
        const maxOffset = Math.max(0, width / 2 - screenWidth / 2 - 10);
        gap = Math.min(gap, maxOffset / 1.68);
      } else {
        const leftLimit = Math.max(12, fitCopyRight + 14);
        const leftRoom = cx - screenWidth / 2 - leftLimit;
        const rightRoom = width - 12 - (cx + screenWidth / 2);
        gap = Math.min(gap, Math.max(0, Math.min(leftRoom, rightRoom)) / 1.68);
      }
      gap = Math.max(0, gap);

      let targetTiltX = 0;
      let targetTiltY = 0;
      if (!reduced && visible && pointerActive && pointerFine) {
        const nx = Math.max(-1, Math.min(1, (pointerX - cx) / Math.max(1, width * 0.5)));
        const ny = Math.max(-1, Math.min(1, (pointerY - cy) / Math.max(1, height * 0.5)));
        targetTiltY = nx * 4;
        targetTiltX = -ny * 3;
      }
      const tiltEase = reduced ? 1 : 0.12;
      fitTiltX += (targetTiltX - fitTiltX) * tiltEase;
      fitTiltY += (targetTiltY - fitTiltY) * tiltEase;
      if (Math.abs(fitTiltX) < 0.005) fitTiltX = 0;
      if (Math.abs(fitTiltY) < 0.005) fitTiltY = 0;

      const frameNow = performance.now();
      const frameDelta = Math.min(64, Math.max(1, frameNow - fitEaseLast));
      fitEaseLast = frameNow;
      const slotEase = reduced ? 1 : 1 - Math.pow(1 - 0.15, frameDelta / 16.667);
      const hoverEase = reduced ? 1 : visible ? 0.16 : 0.3;
      const screens: FitScreenLayout[] = [];
      for (let index = 0; index < FITPILOT_SCREENS.length; index += 1) {
        const target = getFitTarget(index, fitSelected);
        const selected = index === fitSelected;
        fitSlots[index] += (target.slot - fitSlots[index]) * slotEase;
        fitPresence[index] += (target.presence - fitPresence[index]) * slotEase;
        if (Math.abs(target.slot - fitSlots[index]) < 0.001) fitSlots[index] = target.slot;
        if (Math.abs(target.presence - fitPresence[index]) < 0.001) fitPresence[index] = target.presence;
        const slot = fitSlots[index];
        const presence = fitPresence[index];
        const hidden = target.presence === 0;
        const targetLift = !reduced && visible && hoveredFit === index && !selected ? 1 : 0;
        fitHoverLift[index] = reduced
          ? 0
          : fitHoverLift[index] + (targetLift - fitHoverLift[index]) * hoverEase;
        if (fitHoverLift[index] < 0.002) fitHoverLift[index] = 0;
        const lift = fitHoverLift[index];
        const centre = clamp01(1 - Math.abs(slot));
        const x = cx + slot * gap * spread * (1 + settle * 0.12);
        const y = cy + Math.abs(slot) * 20 + (reduced ? 0 : (1 - enter) * height * 0.6 + Math.sin(time * 2 + index) * 6);
        const ry = -slot * mix(32, 8, settle) * (1 - lift * 0.55) + (reduced ? 0 : (1 - spread) * 180);
        const rz = slot * 6 * spread * (1 - settle) * (1 - lift * 0.5);
        const z = -Math.abs(slot) * 140 * spread + centre * 46 + lift * 74;
        const scale = 1 + centre * 0.045 + lift * 0.03;
        screens.push({
          x,
          y,
          z,
          ry,
          rz,
          scale,
          opacity: reduced ? presence : opacity * presence,
          hidden,
          selected,
        });
      }

      return {
        visible,
        copyOpacity: reduced ? 1 : opacity,
        copyOffsetY: reduced ? 0 : (1 - enter) * 60 - exit * 60,
        tiltX: fitTiltX,
        tiltY: fitTiltY,
        cx,
        cy,
        h,
        screens,
      };
    };

    const renderFit = (layout: FitLayout) => {
      if (!layout.visible) {
        fitScene.style.visibility = "hidden";
        fitScene.style.opacity = "0";
        return;
      }
      fitScene.style.visibility = "visible";
      fitScene.style.opacity = "1";
      fitCopy.style.opacity = String(layout.copyOpacity);
      fitCopy.style.transform = `translateY(${layout.copyOffsetY}px)`;
      fitFan.style.transformOrigin = `${layout.cx}px ${layout.cy}px`;
      fitFan.style.transform = `rotateX(${layout.tiltX}deg) rotateY(${layout.tiltY}deg)`;
      const screenWidth = layout.h * FITPILOT_ASPECT;
      fitScreens.forEach((screen, index) => {
        const item = layout.screens[index];
        if (!item) return;
        screen.style.width = `${screenWidth}px`;
        screen.style.height = `${layout.h}px`;
        screen.style.opacity = String(item.opacity);
        screen.style.zIndex = String(Math.round(item.z + 999));
        screen.style.transform = `translate3d(${item.x}px, ${item.y}px, ${item.z}px) translate(-50%, -50%) rotateY(${item.ry}deg) rotateZ(${item.rz}deg) scale(${item.scale})`;
        screen.dataset.selected = item.selected ? "true" : "false";
        screen.dataset.hidden = item.hidden ? "true" : "false";
        screen.setAttribute("aria-pressed", item.selected ? "true" : "false");
        if (item.hidden) {
          screen.tabIndex = -1;
          screen.setAttribute("aria-hidden", "true");
        } else {
          screen.tabIndex = 0;
          screen.removeAttribute("aria-hidden");
        }
      });
      fitSelectButtons.forEach((button, index) => {
        button.setAttribute("aria-pressed", index === fitSelected ? "true" : "false");
      });
    };

    const computeSukoonLayout = (time: number, reduced: boolean): SukoonLayout => {
      const enter = reduced ? 1 : smooth((time - SUKOON_START) / 0.9);
      const exit = reduced ? 0 : smooth((time - SUKOON_END + 0.6) / 0.6);
      const opacity = reduced ? 1 : enter * (1 - exit);
      const visible = reduced
        ? time >= SUKOON_START && time < SUKOON_END
        : opacity > 0.001;

      const u = clamp01((time - SUKOON_START) / (SUKOON_END - SUKOON_START));
      const cx = isPortrait ? width / 2 : width * 0.69;
      let cy = isPortrait ? height * 0.68 : height * 0.52;
      let h = isPortrait ? Math.min(height * 0.45, width * 0.95) : height * 0.72;

      if (isPortrait) {
        const top = sukoonCopyBottom + Math.max(12, height * 0.018);
        const bottom = height - Math.max(12, safeBottom + 8);
        const available = Math.max(120, bottom - top);
        h = Math.min(h, Math.max(96, available - 24));
        cy = Math.min(top + available / 2, bottom - h / 2 - 10);
      }

      const screenWidth = h * SUKOON_ASPECT;
      let gap = Math.min(width * (isPortrait ? 0.3 : 0.15), h * 0.5);
      if (isPortrait) {
        const maxOffset = Math.max(0, width / 2 - screenWidth / 2 - 10);
        gap = Math.min(gap, maxOffset / 1.15);
      } else {
        const leftLimit = Math.max(12, sukoonCopyRight + 18);
        const leftRoom = cx - screenWidth / 2 - leftLimit;
        const rightRoom = width - 14 - (cx + screenWidth / 2);
        gap = Math.min(gap, Math.max(0, Math.min(leftRoom, rightRoom)) / 1.15);
      }
      gap = Math.max(0, gap);

      let targetTiltX = 0;
      let targetTiltY = 0;
      if (!reduced && visible && pointerActive && pointerFine) {
        const nx = Math.max(-1, Math.min(1, (pointerX - cx) / Math.max(1, width * 0.5)));
        const ny = Math.max(-1, Math.min(1, (pointerY - cy) / Math.max(1, height * 0.5)));
        targetTiltY = nx * 4;
        targetTiltX = -ny * 3;
      }
      const tiltEase = reduced ? 1 : 0.12;
      sukoonTiltX += (targetTiltX - sukoonTiltX) * tiltEase;
      sukoonTiltY += (targetTiltY - sukoonTiltY) * tiltEase;
      if (Math.abs(sukoonTiltX) < 0.005) sukoonTiltX = 0;
      if (Math.abs(sukoonTiltY) < 0.005) sukoonTiltY = 0;

      const count = SUKOON_SCREENS.length;
      let rot = 0;
      for (let k = 0; k < count - 1; k += 1) {
        rot += smooth((u - 0.12 - (k * 0.7) / count) / (0.45 / count));
      }
      const screens: SukoonScreenLayout[] = [];
      for (let index = 0; index < count; index += 1) {
        const angle = ((index - rot) * Math.PI * 2) / count;
        const sinAngle = Math.sin(angle);
        const cosAngle = Math.cos(angle);
        screens.push({
          x: cx + sinAngle * gap * 1.15,
          y: cy,
          z: (cosAngle - 1) * 240 - (reduced ? 0 : (1 - enter) * 900),
          ry: sinAngle * -40,
          scale: 1,
          opacity: opacity * mix(0.45, 1, (cosAngle + 0.5) / 1.5),
        });
      }

      return {
        visible,
        copyOpacity: reduced ? 1 : opacity,
        copyOffsetY: reduced ? 0 : (1 - enter) * 60 - exit * 60,
        tiltX: sukoonTiltX,
        tiltY: sukoonTiltY,
        cx,
        cy,
        h,
        screens,
      };
    };

    const renderSukoon = (layout: SukoonLayout) => {
      if (!layout.visible) {
        sukoonScene.style.visibility = "hidden";
        sukoonScene.style.opacity = "0";
        return;
      }
      sukoonScene.style.visibility = "visible";
      sukoonScene.style.opacity = "1";
      sukoonCopy.style.opacity = String(layout.copyOpacity);
      sukoonCopy.style.transform = `translateY(${layout.copyOffsetY}px)`;
      sukoonFan.style.transformOrigin = `${layout.cx}px ${layout.cy}px`;
      sukoonFan.style.transform = `rotateX(${layout.tiltX}deg) rotateY(${layout.tiltY}deg)`;
      const screenWidth = layout.h * SUKOON_ASPECT;
      sukoonScreens.forEach((screen, index) => {
        const item = layout.screens[index];
        if (!item) return;
        screen.style.width = `${screenWidth}px`;
        screen.style.height = `${layout.h}px`;
        screen.style.opacity = String(item.opacity);
        screen.style.zIndex = String(Math.round(item.z + 999));
        screen.style.transform = `translate3d(${item.x}px, ${item.y}px, ${item.z}px) translate(-50%, -50%) rotateY(${item.ry}deg) scale(${item.scale})`;
      });
    };

    const computeEduverseLayout = (time: number, reduced: boolean): EduverseLayout => {
      const enter = reduced ? 1 : smooth((time - EDUVERSE_START) / 0.9);
      const exit = reduced ? 0 : smooth((time - EDUVERSE_END + 0.6) / 0.6);
      const opacity = reduced ? 1 : enter * (1 - exit);
      const visible = reduced
        ? time >= EDUVERSE_START && time < EDUVERSE_END
        : opacity > 0.001;

      const u = clamp01((time - EDUVERSE_START) / (EDUVERSE_END - EDUVERSE_START));
      const spread = reduced ? 1 : smooth(u * 2.6);
      const flip = reduced ? 0 : smooth((u - 0.55) / 0.25);

      const cx = isPortrait ? width / 2 : width * 0.69;
      let cy = isPortrait ? height * 0.68 : height * 0.52;
      const h = isPortrait ? Math.min(height * 0.45, width * 0.95) : height * 0.72;
      let hh = h * (isPortrait ? 0.82 : 0.95);
      const compactLandscape = !isPortrait && height <= 520;
      const labelOffset = compactLandscape ? 10 : isPortrait && height < 640 ? 14 : 18;
      const labelGap = compactLandscape ? 20 : isPortrait && height < 640 ? 34 : 42;
      const labelReserve = labelOffset + labelGap + 6;

      if (isPortrait) {
        const top = eduverseCopyBottom + Math.max(12, height * 0.018);
        const bottom = height - Math.max(12, safeBottom + 10);
        const available = Math.max(120, bottom - top);
        hh = Math.min(hh, Math.max(64, available - labelReserve - 6));
        const minCy = top + hh / 2 + 6;
        const maxCy = bottom - labelReserve - hh / 2;
        cy = Math.min(Math.max(cy, minCy), Math.max(minCy, maxCy));
      } else {
        const top = compactLandscape ? Math.max(safeTop + 54, 8) : 8;
        const bottom = height - Math.max(8, safeBottom + 6);
        const available = Math.max(120, bottom - top);
        hh = Math.min(hh, Math.max(80, available - labelReserve - 12));
        const minCy = top + hh / 2 + 8;
        const maxCy = Math.max(minCy, bottom - labelReserve - hh / 2);
        cy = Math.min(Math.max(cy, minCy), maxCy);
      }

      const gap = Math.min(width * (isPortrait ? 0.3 : 0.15), h * 0.5);
      let eg = isPortrait ? width * 0.31 : gap * 1.02;
      if (!isPortrait) {
        const screenWidth = hh * EDUVERSE_ASPECT;
        const leftLimit = Math.max(12, eduverseCopyRight + 14);
        const leftRoom = cx - screenWidth / 2 - leftLimit;
        const rightRoom = width - 12 - (cx + screenWidth / 2);
        eg = Math.min(eg, Math.max(0, Math.min(leftRoom, rightRoom)) / 1.02);
      }
      eg = Math.max(0, eg);

      let targetTiltX = 0;
      let targetTiltY = 0;
      if (!reduced && visible && pointerActive && pointerFine) {
        const nx = Math.max(-1, Math.min(1, (pointerX - cx) / Math.max(1, width * 0.5)));
        const ny = Math.max(-1, Math.min(1, (pointerY - cy) / Math.max(1, height * 0.5)));
        targetTiltY = nx * 4;
        targetTiltX = -ny * 3;
      }
      const tiltEase = reduced ? 1 : 0.12;
      eduverseTiltX += (targetTiltX - eduverseTiltX) * tiltEase;
      eduverseTiltY += (targetTiltY - eduverseTiltY) * tiltEase;
      if (Math.abs(eduverseTiltX) < 0.005) eduverseTiltX = 0;
      if (Math.abs(eduverseTiltY) < 0.005) eduverseTiltY = 0;

      const labelY = cy + labelOffset + hh / 2 + labelGap;
      const roles: EduverseRoleLayout[] = EDUVERSE_ROLES.map((_, index) => {
        const k = index - 1;
        const q = smooth(flip * 1.6 - index * 0.3);
        const front = q < 0.5;
        const x = cx + k * eg * spread;
        const y = cy + Math.abs(k) * 18 + (reduced ? 0 : (1 - enter) * height * 0.6 + Math.sin(time * 2 + index) * 6);
        return {
          x,
          y,
          z: (index === 1 ? 40 : 0) + Math.sin(q * Math.PI) * 90,
          ry: -k * 14 + (front ? q * 180 : q * 180 - 180) + (1 - spread) * 120,
          rz: k * 4 * spread,
          opacity,
          front,
          labelX: x,
          labelY,
        };
      });

      return {
        visible,
        copyOpacity: reduced ? 1 : opacity,
        copyOffsetY: reduced ? 0 : (1 - enter) * 60 - exit * 60,
        opacity,
        tiltX: eduverseTiltX,
        tiltY: eduverseTiltY,
        cx,
        cy,
        hh,
        roles,
      };
    };

    const renderEduverse = (layout: EduverseLayout) => {
      if (!layout.visible) {
        eduverseScene.style.visibility = "hidden";
        eduverseScene.style.opacity = "0";
        return;
      }
      eduverseScene.style.visibility = "visible";
      eduverseScene.style.opacity = "1";
      eduverseCopy.style.opacity = String(layout.copyOpacity);
      eduverseCopy.style.transform = `translateY(${layout.copyOffsetY}px)`;
      eduverseFan.style.transformOrigin = `${layout.cx}px ${layout.cy}px`;
      eduverseFan.style.transform = `rotateX(${layout.tiltX}deg) rotateY(${layout.tiltY}deg)`;
      const screenWidth = layout.hh * EDUVERSE_ASPECT;
      eduverseRoles.forEach((role, index) => {
        const item = layout.roles[index];
        if (!item) return;
        role.style.width = `${screenWidth}px`;
        role.style.height = `${layout.hh}px`;
        role.style.opacity = String(item.opacity);
        role.style.zIndex = String(Math.round(item.z + 999));
        role.dataset.face = item.front ? "front" : "back";
        role.style.transform = `translate3d(${item.x}px, ${item.y}px, ${item.z}px) translate(-50%, -50%) rotateY(${item.ry}deg) rotateZ(${item.rz}deg)`;
      });
    };

    const drawEduverseLabels = (layout: EduverseLayout) => {
      if (!layout.visible) return;
      context.save();
      context.globalAlpha = layout.opacity;
      context.fillStyle = "#ede7db";
      context.font = `${isPortrait ? 13 : 15}px ${fontSans}`;
      context.textAlign = "center";
      EDUVERSE_ROLES.forEach((role, index) => {
        const item = layout.roles[index];
        if (!item) return;
        context.fillText(role.label, item.labelX, item.labelY);
      });
      context.restore();
    };

    const computeSportlynkLayout = (time: number, reduced: boolean): SportlynkLayout => {
      const enter = reduced ? 1 : smooth((time - SPORTLYNK_START) / 0.9);
      const exit = reduced ? 0 : smooth((time - SPORTLYNK_END + 0.6) / 0.6);
      const opacity = reduced ? 1 : enter * (1 - exit);
      const visible = reduced
        ? time >= SPORTLYNK_START && time < SPORTLYNK_END
        : opacity > 0.001;
      const u = reduced ? 1 : clamp01((time - SPORTLYNK_START) / (SPORTLYNK_END - SPORTLYNK_START));
      const cx = isPortrait ? width / 2 : width * 0.69;
      let cy = isPortrait ? height * 0.68 : height * 0.52;
      let h = isPortrait ? Math.min(height * 0.45, width * 0.95) : height * 0.72;
      let w = isPortrait ? width * 0.82 : width * 0.42;
      let zone: SportlynkLayout["zone"] = null;

      if (isPortrait) {
        const top = sportlynkCopyBottom + Math.max(10, height * 0.016);
        const bottom = height - Math.max(10, safeBottom + 8);
        const available = Math.max(150, bottom - top);
        const messageSpace = 46;
        h = Math.min(h, Math.max(84, available - messageSpace - 8));
        const courtHalf = h * 0.62 * 0.5;
        const minCy = top + courtHalf;
        const maxCy = Math.max(minCy, bottom - courtHalf - messageSpace);
        cy = Math.min(Math.max(top + (bottom - top - messageSpace) * 0.52, minCy), maxCy);
        w = Math.min(w, width - 28);

        const dashW = Math.min(width * 0.86, 420);
        const dashH = dashW * (833 / 1600);
        let phoneH = Math.max(170, Math.min(330, available * 0.6));
        const maxPhoneH = Math.max(110, available - dashH + 70);
        phoneH = Math.max(110, Math.min(phoneH, maxPhoneH));
        const overlap = Math.max(18, dashH + phoneH - available + 8);
        const blockH = dashH + phoneH - overlap;
        const dashTop = top + Math.max(0, (available - blockH) / 2);
        const phoneTop = dashTop + dashH - overlap;
        zone = { dashW, phoneH, dashTop, phoneTop };
      } else {
        const leftLimit = Math.max(16, sportlynkCopyRight + 26);
        const leftRoom = cx - leftLimit;
        const rightRoom = width - 26 - cx;
        w = Math.min(w, Math.max(180, Math.min(leftRoom, rightRoom) / 0.59));
      }

      let targetTiltX = 0;
      let targetTiltY = 0;
      if (!reduced && visible && pointerActive && pointerFine) {
        const nx = Math.max(-1, Math.min(1, (pointerX - cx) / Math.max(1, width * 0.5)));
        const ny = Math.max(-1, Math.min(1, (pointerY - cy) / Math.max(1, height * 0.5)));
        targetTiltY = nx * 3;
        targetTiltX = -ny * 2.4;
      }
      const tiltEase = reduced ? 1 : 0.1;
      sportlynkTiltX += (targetTiltX - sportlynkTiltX) * tiltEase;
      sportlynkTiltY += (targetTiltY - sportlynkTiltY) * tiltEase;
      if (Math.abs(sportlynkTiltX) < 0.004) sportlynkTiltX = 0;
      if (Math.abs(sportlynkTiltY) < 0.004) sportlynkTiltY = 0;

      return {
        visible,
        opacity,
        copyOpacity: reduced ? 1 : opacity,
        copyOffsetY: reduced ? 0 : (1 - enter) * 60 - exit * 60,
        cx,
        cy,
        w,
        d: h * 0.62,
        u,
        tiltX: sportlynkTiltX,
        tiltY: sportlynkTiltY,
        zone,
      };
    };

    const renderSportlynk = (layout: SportlynkLayout, reduced: boolean) => {
      if (!layout.visible) {
        sportlynkScene.style.visibility = "hidden";
        sportlynkScene.style.opacity = "0";
        return;
      }
      sportlynkScene.style.visibility = "visible";
      sportlynkScene.style.opacity = "1";
      sportlynkCopy.style.opacity = String(layout.copyOpacity);
      sportlynkCopy.style.transform = `translateY(${layout.copyOffsetY}px)`;
      if (sportlynkShots && sportlynkShotsOk) {
        const zoneKey = layout.zone
          ? `${Math.round(layout.zone.dashW)}:${Math.round(layout.zone.phoneH)}:${Math.round(layout.zone.dashTop)}:${Math.round(layout.zone.phoneTop)}`
          : "";
        if (zoneKey !== sportlynkZoneKey) {
          sportlynkZoneKey = zoneKey;
          if (layout.zone) {
            sportlynkShots.style.setProperty("--sport-dash-w", `${layout.zone.dashW}px`);
            sportlynkShots.style.setProperty("--sport-phone-h", `${layout.zone.phoneH}px`);
            sportlynkShots.style.setProperty("--sport-phone-w", `${layout.zone.phoneH * (702 / 1600)}px`);
            sportlynkShots.style.setProperty("--sport-dash-top", `${layout.zone.dashTop}px`);
            sportlynkShots.style.setProperty("--sport-phone-top", `${layout.zone.phoneTop}px`);
          } else {
            for (const name of ["--sport-dash-w", "--sport-phone-h", "--sport-phone-w", "--sport-dash-top", "--sport-phone-top"]) {
              sportlynkShots.style.removeProperty(name);
            }
          }
        }
        const enter = reduced ? 1 : smooth((layout.u + 0.12) * 2);
        sportlynkShots.style.opacity = String(layout.opacity * enter);
        sportlynkShots.style.transform = `translate3d(0, ${(1 - enter) * 80}px, 0) rotateX(${layout.tiltX}deg) rotateY(${layout.tiltY}deg)`;
      }
    };

    const drawSportlynkCourt = (layout: SportlynkLayout, reduced: boolean) => {
      if (!layout.visible || sportlynkShotsOk) return;
      const cx = layout.cx + (reduced ? 0 : layout.tiltY * 9);
      const cy = layout.cy + (reduced ? 0 : layout.tiltX * 6);
      const w = layout.w;
      const d = layout.d;
      const tilt = reduced ? 1 : mix(1, 0.55, smooth(layout.u * 1.8));
      const project = (x: number, y: number): [number, number] => [cx + (x * w * 0.5) * (1 + y * 0.18), cy + (y * d * 0.5) * tilt];
      const trace = (points: ReadonlyArray<readonly [number, number]>, stroke: string, fill?: string) => {
        context.beginPath();
        points.forEach(point => context.lineTo(...project(point[0], point[1])));
        context.closePath();
        if (fill) {
          context.fillStyle = fill;
          context.fill();
        }
        context.strokeStyle = stroke;
        context.lineWidth = 2;
        context.stroke();
      };

      context.save();
      context.globalAlpha = layout.opacity * (reduced ? 1 : smooth(layout.u * 4 + 0.2));
      trace([[-1, -1], [1, -1], [1, 1], [-1, 1]], "#dcb89f", "#dcb89f14");
      trace([[0, -1], [0, 1]], "#dcb89f88");
      const circle: Array<[number, number]> = Array.from({ length: 40 }, (_, index) => [Math.cos(index / 6.37) * 0.22, Math.sin(index / 6.37) * 0.38]);
      trace(circle, "#dcb89f88");

      const approaching = smooth((layout.u - 0.15) / 0.4);
      const done = layout.u > 0.57;
      const [ax, ay] = project(mix(-1, 0, approaching), mix(0.8, 0, approaching));
      const [bx, by] = project(
        mix(1, done ? 0.55 : 0, done ? 1 - smooth((layout.u - 0.57) / 0.2) : approaching),
        done ? mix(0, -0.8, smooth((layout.u - 0.57) / 0.2)) : mix(0.8, 0, approaching),
      );
      for (const [x, y, color, letter] of [[ax, ay, "#c0603f", "A"], [bx, by, "#ede7db", "B"]] as const) {
        context.beginPath();
        context.arc(x, y - 18, 16, 0, TWO_PI);
        context.fillStyle = color;
        context.fill();
        context.fillStyle = "#26221f";
        context.font = `bold 15px ${fontSans}`;
        context.textAlign = "center";
        context.fillText(letter, x, y - 13);
      }

      if (done) {
        context.font = `${isPortrait ? 20 : 30}px ${fontDisplay}`;
        context.fillStyle = "#ede7db";
        context.textAlign = "center";
        const messageY = cy + d * 0.5 + 18;
        if (isPortrait) {
          context.fillText("Slot locked for A.", cx, messageY);
          context.fillText("B is offered 7:00 PM.", cx, messageY + 24);
        } else {
          context.fillText("Slot locked for A. B is offered 7:00 PM.", cx, messageY);
        }
      }
      context.restore();
    };

    const renderMoreProjects = (time: number, reduced: boolean) => {
      const enter = reduced ? 1 : smooth((time - MORE_START) / 0.9);
      const exit = reduced ? 0 : smooth((time - MORE_END + 0.6) / 0.6);
      const opacity = reduced ? 1 : enter * (1 - exit);
      const visible = reduced ? time >= MORE_START && time < MORE_END : opacity > 0.001;
      if (!visible) {
        moreScene.style.visibility = "hidden";
        moreScene.style.opacity = "0";
        if (moreWasVisible) {
          moreSelected = null;
          moreHovered = null;
          moreLift.fill(0);
          moreCards.forEach(card => card.removeAttribute("data-hover"));
        }
        moreWasVisible = false;
        return;
      }

      moreScene.style.visibility = "visible";
      moreScene.style.opacity = "1";
      moreCopy.style.opacity = String(reduced ? 1 : opacity);
      moreCopy.style.transform = `translateY(${reduced ? 0 : (1 - enter) * 60 - exit * 60}px)`;

      const count = MORE_PROJECT_COUNT;
      const u = clamp01((time - MORE_START) / (MORE_END - MORE_START));
      const step = TWO_PI / Math.max(1, count);
      let targetRotation = u * 4.35;
      if (moreSelected != null) {
        const base = moreSelected * step;
        targetRotation = base + Math.round((moreRotation - base) / TWO_PI) * TWO_PI;
      }
      const now = performance.now();
      if (!moreWasVisible) {
        moreRotation = targetRotation;
        moreEaseLast = now;
        moreWasVisible = true;
      }
      const frameDelta = Math.min(64, Math.max(1, now - moreEaseLast));
      moreEaseLast = now;
      const ease = reduced ? 1 : 1 - Math.pow(1 - 0.12, frameDelta / 16.667);
      moreRotation += (targetRotation - moreRotation) * ease;
      if (Math.abs(targetRotation - moreRotation) < 0.0006) moreRotation = targetRotation;

      const ringCx = isPortrait ? width / 2 : width * 0.68;
      let ringCy = isPortrait ? height * 0.67 : height * 0.52;
      let radius = isPortrait ? width * 0.36 : Math.min(width * 0.24, height * 0.42);
      if (isPortrait) {
        const top = moreCopyBottom + Math.max(14, height * 0.025);
        const bottom = height - Math.max(44, safeBottom + 44);
        const available = Math.max(130, bottom - top);
        ringCy = top + available * 0.42;
        radius = Math.min(width * 0.35, available * 0.4);
      } else {
        const leftLimit = Math.max(16, moreCopyRight + 24);
        const leftRoom = ringCx - leftLimit;
        const rightRoom = width - 22 - ringCx;
        radius = Math.min(radius, Math.max(70, Math.min(leftRoom, rightRoom) / 1.12));
      }

      const parallaxX = !reduced && pointerActive && pointerFine ? (pointerX / Math.max(1, width) - 0.5) * 2 : 0;
      const parallaxY = !reduced && pointerActive && pointerFine ? (pointerY / Math.max(1, height) - 0.5) * 2 : 0;
      const activeIndex =
        moreSelected ??
        (((Math.round(moreRotation / step) % count) + count) % count);
      const hoverEase = reduced ? 1 : visible ? 0.16 : 0.3;

      moreCards.forEach((card, index) => {
        const targetLift = !reduced && moreHovered === index ? 1 : 0;
        moreLift[index] += (targetLift - moreLift[index]) * hoverEase;
        if (moreLift[index] < 0.002) moreLift[index] = 0;
        const lift = moreLift[index];
        const angle = index * step - moreRotation;
        const cosAngle = Math.cos(angle);
        const sinAngle = Math.sin(angle);
        const x = ringCx + sinAngle * radius + parallaxX * (10 + index % 2) * 0.5;
        const y = ringCy + cosAngle * (isPortrait ? 18 : 40) + parallaxY * 5 - lift * 8;
        const z = (cosAngle - 1) * (isPortrait ? 190 : 250) + lift * 72;
        const ry = sinAngle * (isPortrait ? 40 : 52) + parallaxX * 4;
        const scale = (0.92 + ((cosAngle + 1) / 2) * 0.08) * (1 + lift * 0.045);
        const cardOpacity = reduced ? 0.58 + ((cosAngle + 1) / 2) * 0.42 : opacity * (0.34 + ((cosAngle + 1) / 2) * 0.66);
        card.style.opacity = String(Math.min(1, cardOpacity + lift * 0.25));
        card.style.zIndex = String(Math.round(600 + z + cosAngle * 80 + lift * 90));
        card.style.transform = `translate3d(${x}px, ${y}px, ${z}px) translate(-50%, -50%) rotateY(${ry}deg) scale(${scale})`;
        card.dataset.active = index === activeIndex ? "true" : "false";
      });

      moreIndex.textContent = `${String(activeIndex + 1).padStart(2, "0")} / ${String(count).padStart(2, "0")}`;
      morePagerButtons.forEach((button, index) => {
        button.setAttribute("aria-pressed", index === activeIndex ? "true" : "false");
      });
    };

    const setEngineeringTech = (themeId: string) => {
      const tech = ENGINEERING_TECH[themeId] ?? [];
      engineeringTech.replaceChildren(
        ...tech.map(name => {
          const span = document.createElement("span");
          span.textContent = name;
          return span;
        }),
      );
    };

    const setEngineeringTheme = (index: number) => {
      const theme = engineeringThemes[index];
      if (!theme) return;
      engineeringThemeName.textContent = theme.name;
      engineeringThemeBody.textContent = theme.decision;
      engineeringProject.textContent = theme.project;
      engineeringLink.textContent = theme.link.label;
      engineeringLink.setAttribute("href", theme.link.href.startsWith("#") ? `/${theme.link.href}` : theme.link.href);
      setEngineeringTech(theme.id);
      engineeringTabs.forEach((tab, tabIndex) => {
        tab.setAttribute("aria-pressed", tabIndex === index ? "true" : "false");
      });
      engineeringShown = index;
    };

    const computeEngineeringLayout = (time: number, reduced: boolean): EngineeringLayout => {
      const enter = reduced ? 1 : smooth((time - ENGINEERING_START) / 0.9);
      const exit = reduced ? 0 : smooth((time - ENGINEERING_END + 0.6) / 0.6);
      const opacity = reduced ? 1 : enter * (1 - exit);
      const visible = reduced ? time >= ENGINEERING_START && time < ENGINEERING_END : opacity > 0.001;
      const u = clamp01((time - ENGINEERING_START) / (ENGINEERING_END - ENGINEERING_START));
      const count = engineeringThemes.length;
      const autoPos = Math.min(count - 0.001, u * count);
      const autoIndex = Math.floor(autoPos);
      const themeIndex = engineeringPick ?? autoIndex;
      const themeProgress = reduced ? 1 : engineeringPick == null ? autoPos - autoIndex : 1;

      let x0 = width * 0.48;
      let w = width * 0.46;
      let y = height * 0.54;
      let titleY = height * 0.38;
      if (isPortrait) {
        const top = engineeringCopyBottom + Math.max(10, height * 0.014);
        const bottom = height - Math.max(10, safeBottom + 10);
        const available = Math.max(120, bottom - top);
        w = Math.min(width * 0.88, 560);
        x0 = (width - w) / 2;
        titleY = top + (width < 360 ? 24 : 27);
        const minY = top + 64;
        const maxY = Math.max(minY, bottom - 58);
        y = Math.min(Math.max(minY, top + available * 0.58), maxY);
      } else {
        const leftLimit = Math.max(16, engineeringCopyRight + 24);
        x0 = Math.max(x0, leftLimit + 8);
        w = Math.min(w, width - 22 - x0);
        y = height * 0.55;
        titleY = Math.max(120, y - height * 0.16);
      }

      let targetTiltX = 0;
      let targetTiltY = 0;
      if (!reduced && visible && pointerActive && pointerFine) {
        const centerX = x0 + w / 2;
        const nx = Math.max(-1, Math.min(1, (pointerX - centerX) / Math.max(1, width * 0.5)));
        const ny = Math.max(-1, Math.min(1, (pointerY - y) / Math.max(1, height * 0.5)));
        targetTiltY = nx * 3.2;
        targetTiltX = -ny * 2.4;
      }
      const tiltEase = reduced ? 1 : 0.1;
      engineeringTiltX += (targetTiltX - engineeringTiltX) * tiltEase;
      engineeringTiltY += (targetTiltY - engineeringTiltY) * tiltEase;
      if (Math.abs(engineeringTiltX) < 0.004) engineeringTiltX = 0;
      if (Math.abs(engineeringTiltY) < 0.004) engineeringTiltY = 0;

      return {
        visible,
        opacity,
        copyOpacity: reduced ? 1 : opacity,
        copyOffsetY: reduced ? 0 : (1 - enter) * 60 - exit * 60,
        cx: x0 + w / 2,
        cy: y,
        x0,
        w,
        y,
        titleY,
        tiltX: engineeringTiltX,
        tiltY: engineeringTiltY,
        themeIndex,
        themeProgress,
      };
    };

    const renderEngineering = (layout: EngineeringLayout) => {
      if (!layout.visible) {
        engineeringScene.style.visibility = "hidden";
        engineeringScene.style.opacity = "0";
        if (engineeringWasVisible) {
          engineeringPick = null;
          engineeringTiltX = 0;
          engineeringTiltY = 0;
          engineeringWasVisible = false;
        }
        return;
      }
      engineeringWasVisible = true;
      engineeringScene.style.visibility = "visible";
      engineeringScene.style.opacity = "1";
      engineeringCopy.style.opacity = String(layout.copyOpacity);
      engineeringCopy.style.transform = `translateY(${layout.copyOffsetY}px)`;
      if (layout.themeIndex !== engineeringShown) setEngineeringTheme(layout.themeIndex);
      engineeringTabs.forEach((tab, index) => {
        tab.setAttribute("aria-pressed", index === layout.themeIndex ? "true" : "false");
      });
    };

    const drawEngineering = (layout: EngineeringLayout, reduced: boolean) => {
      if (!layout.visible) return;
      const theme = engineeringThemes[layout.themeIndex];
      if (!theme) return;
      const steps = (theme.flow ?? []).slice(0, 4);
      if (steps.length === 0) return;
      const shiftX = reduced ? 0 : layout.tiltY * 10;
      const shiftY = reduced ? 0 : layout.tiltX * 7;
      const x0 = layout.x0 + shiftX;
      const y = layout.y + shiftY;
      const w = layout.w;
      const cx = x0 + w / 2;
      const z = isPortrait ? (width < 360 ? 26 : 32) : 50;
      const ambient = reduced ? 0 : performance.now() / 1000;

      context.save();
      context.globalAlpha = layout.opacity;
      context.textAlign = "center";
      context.fillStyle = "#ede7db";
      context.font = `${isPortrait ? (width < 360 ? 26 : 31) : 46}px ${fontDisplay}`;
      context.fillText(ENGINEERING_TITLES[theme.id], cx, layout.titleY);

      const labels: string[][] = [];
      context.font = `${isPortrait ? 10.5 : 14.5}px ${fontSans}`;
      const maxLabelWidth = w / 4 - 10;
      for (const step of steps) {
        const words = step.split(" ");
        const lines: string[] = [];
        let line = "";
        for (const word of words) {
          const candidate = line ? `${line} ${word}` : word;
          if (line && context.measureText(candidate).width > maxLabelWidth) {
            lines.push(line);
            line = word;
          } else {
            line = candidate;
          }
        }
        if (line) lines.push(line);
        labels.push(lines.slice(0, 3));
      }

      for (let index = 0; index < steps.length; index += 1) {
        const x = x0 + (w * (index + 0.5)) / steps.length;
        const bob = reduced ? 0 : Math.sin(ambient * 1.8 + index * 0.9) * 4;
        const blockY = y + bob;
        const on = reduced || layout.themeProgress * 4.5 > index;
        context.strokeStyle = "#dcb89f66";
        context.lineWidth = 2;
        if (index < steps.length - 1) {
          context.beginPath();
          context.moveTo(x + z * 0.7, blockY);
          context.lineTo(x + w / steps.length - z * 0.7, blockY);
          context.stroke();
        }

        const face = (offsetY: number, color: string) => {
          context.beginPath();
          const points: Array<[number, number]> = [
            [0, -z * 0.55],
            [z * 0.8, -z * 0.1],
            [0, z * 0.35],
            [-z * 0.8, -z * 0.1],
          ];
          for (const [dx, dy] of points) context.lineTo(x + dx, blockY + offsetY + dy);
          context.fillStyle = color;
          context.fill();
        };
        for (let depth = z * 0.5; depth > 0; depth -= 2) face(depth, "#5a2f22");
        face(0, on ? "#c0603f" : "#4a403a");
        if (on) {
          context.save();
          context.strokeStyle = "#ede7db";
          context.lineWidth = 1.5;
          context.beginPath();
          context.moveTo(x + z * 0.7, blockY - z * 0.95);
          context.lineTo(x + z * 0.86, blockY - z * 0.8);
          context.lineTo(x + z * 1.14, blockY - z * 1.14);
          context.stroke();
          context.restore();
        }

        context.fillStyle = "#ede7db";
        context.font = `${isPortrait ? 10.5 : 14.5}px ${fontSans}`;
        const lines = labels[index] ?? [];
        const lineHeight = isPortrait ? 13 : 18;
        const labelStart = blockY + z * 0.5 + (isPortrait ? 17 : 23);
        lines.forEach((label, lineIndex) => {
          context.fillText(label, x, labelStart + lineIndex * lineHeight);
        });
      }

      const particleCount = steps.length;
      for (let index = 0; index < particleCount; index += 1) {
        const progress = reduced ? (index + 0.5) / particleCount : (ambient * 0.18 + index / particleCount) % 1;
        const px = x0 + w * (0.125 + progress * 0.75);
        context.beginPath();
        context.arc(px, y - 4, isPortrait ? 3 : 4, 0, TWO_PI);
        context.fillStyle = "#e7e0d5";
        context.fill();
      }
      context.restore();
    };

    const computeJourneyLayout = (time: number, reduced: boolean): JourneyLayout => {
      const enter = reduced ? 1 : smooth((time - JOURNEY_START) / 0.9);
      const exit = reduced ? 0 : smooth((time - JOURNEY_END + 0.6) / 0.6);
      const opacity = reduced ? 1 : enter * (1 - exit);
      const visible = reduced ? time >= JOURNEY_START && time < JOURNEY_END : opacity > 0.001;
      const u = clamp01((time - JOURNEY_START) / (JOURNEY_END - JOURNEY_START));
      const transitions = JOURNEY_MILESTONES.length - 1;
      let pos = 0;
      for (let index = 0; index < transitions; index += 1) {
        pos += smooth((u - (0.12 + index * 0.18)) / 0.13);
      }
      pos = Math.min(transitions, pos);
      const activeIndex = reduced
        ? Math.min(transitions, Math.round(u * transitions))
        : Math.min(transitions, Math.round(pos));
      const settledPos = reduced ? activeIndex : pos;
      const moving = !reduced && Math.abs(pos - Math.round(pos)) > 0.015;
      const compactLandscape = !isPortrait && height <= 520;
      const smallPortrait = isPortrait && height <= 640;
      const iconScale = compactLandscape ? 0.62 : smallPortrait ? 0.82 : 1;
      let r = isPortrait ? width * 0.75 : height * 0.58;
      const topLimit = journeyHeadBottom + (compactLandscape ? 8 : 16);
      const iconExtent = Math.min(r * 0.3, 105) * iconScale * 1.35 + 30 * iconScale + 8;
      const maxR = (height - topLimit - iconExtent) / (isPortrait ? 1.05 : 0.98);
      r = Math.min(r, Math.max(64, maxR));
      const cx = width / 2;
      let cy = isPortrait ? height - r * 0.05 : height + r * 0.02;
      if (!reduced) cy += (1 - enter) * height * 0.5;

      return {
        visible,
        opacity,
        enter,
        pos: settledPos,
        activeIndex,
        moving,
        cx,
        cy,
        r,
        rotation: settledPos * 0.75 + 0.36,
        iconScale,
      };
    };

    const renderJourney = (layout: JourneyLayout) => {
      if (!layout.visible) {
        journeyScene.style.visibility = "hidden";
        journeyScene.style.opacity = "0";
        return;
      }
      journeyScene.style.visibility = "visible";
      journeyScene.style.opacity = "1";
      journeyTitle.style.opacity = String(layout.opacity);
      journeyLabel.style.opacity = String(layout.opacity);
      journeyDots.style.opacity = String(layout.opacity);
      if (journeyActive !== layout.activeIndex) {
        journeyActive = layout.activeIndex;
        const milestone = JOURNEY_MILESTONES[layout.activeIndex];
        if (milestone) {
          journeyTitle.textContent = milestone.title;
          journeyLabel.textContent = milestone.label;
          journeyScene.dataset.category = milestone.category;
        }
        journeyHeadBottom = journeyHead.offsetTop + journeyHead.offsetHeight;
        const dots = Array.from(journeyDots.children) as HTMLElement[];
        dots.forEach((dot, index) => {
          dot.dataset.active = index === layout.activeIndex ? "true" : "false";
          dot.dataset.passed = index <= layout.activeIndex ? "true" : "false";
          const item = JOURNEY_MILESTONES[index];
          if (item) dot.dataset.category = item.category;
        });
      }
    };

    const drawJourneyThing = (icon: string, size: number) => {
      context.lineWidth = 6;
      context.strokeStyle = "#dcb89f";
      context.fillStyle = "#dcb89f";
      context.shadowColor = "#c0603f";
      context.shadowBlur = 16;
      context.beginPath();
      if (icon === "book") {
        context.moveTo(0, -30);
        context.quadraticCurveTo(-size * 0.6, -62, -size, -38);
        context.lineTo(-size, -92);
        context.quadraticCurveTo(-size * 0.5, -112, 0, -84);
        context.quadraticCurveTo(size * 0.5, -112, size, -92);
        context.lineTo(size, -38);
        context.quadraticCurveTo(size * 0.6, -62, 0, -30);
        context.lineTo(0, -84);
        context.stroke();
      } else if (icon === "bell") {
        context.fillRect(-size, -70, size * 2, 10);
        [-size, -size * 0.7, size * 0.55, size * 0.85].forEach((x, index) => {
          context.fillRect(x, -70 - (index % 3 ? 38 : 28), size * 0.22, index % 3 ? 86 : 66);
        });
      } else if (icon === "moon") {
        context.arc(0, -78, size * 0.75, 0.9, 5.4);
        context.quadraticCurveTo(-size * 0.2, -78, Math.cos(0.9) * size * 0.75, -78 + Math.sin(0.9) * size * 0.75);
        context.fill();
        context.fillRect(-4, -30, 8, 30);
      } else if (icon === "briefcase") {
        context.strokeRect(-size, -64, size * 2, 46);
        context.beginPath();
        context.arc(0, -64, size * 0.5, Math.PI, 0);
        context.stroke();
        context.fillRect(-size, -44, size * 2, 6);
      } else if (icon === "calendar") {
        context.strokeRect(-size, -70, size * 2, 58);
        context.fillRect(-size, -70, size * 2, 14);
        context.fillRect(-size * 0.55, -84, 6, 20);
        context.fillRect(size * 0.55 - 6, -84, 6, 20);
        for (let row = 0; row < 2; row += 1) {
          for (let col = 0; col < 3; col += 1) {
            context.fillRect(-size * 0.6 + col * size * 0.5, -44 + row * 16, 8, 8);
          }
        }
      } else if (icon === "goal") {
        context.moveTo(-size, 0);
        context.lineTo(-size, -90);
        context.lineTo(size, -90);
        context.lineTo(size, 0);
        context.stroke();
        context.beginPath();
        context.arc(0, -24, 15, 0, TWO_PI);
        context.fill();
      }
      context.shadowBlur = 0;
    };

    const drawJourneyMan = (x: number, y: number, phase: number, moving: boolean, scale = 1.65) => {
      context.save();
      context.translate(x, y);
      context.scale(scale, scale);
      context.lineCap = "round";
      context.lineJoin = "round";
      const line = (points: Array<[number, number]>, color: string, width: number) => {
        context.strokeStyle = color;
        context.lineWidth = width;
        context.beginPath();
        points.forEach(point => context.lineTo(point[0], point[1]));
        context.stroke();
      };
      const swing = moving ? Math.sin(phase) : 0;
      const bounce = moving ? Math.abs(Math.cos(phase)) * 3 : 0;
      [-1, 1].forEach(direction => {
        line(
          [[0, -24], [direction * swing * 8 + 3, -12 - Math.max(0, direction * swing) * 4], [direction * swing * 13, -Math.max(0, direction * Math.cos(phase)) * 6 * (moving ? 1 : 0)]],
          "#3a3530",
          6,
        );
      });
      context.translate(0, -bounce);
      line([[0, -26], [1, -45]], "#2c211c", 17);
      line([[2, -47], [4, -36]], "#ede7db", 5);
      line([[3, -45], [4, -32]], "#c0603f", 3);
      [-1, 1].forEach(direction => {
        line([[0, -43], [-direction * swing * 9, -32], [-direction * swing * 13 + 3, -24]], "#2c211c", 5);
      });
      const circle = (cx: number, cy: number, radius: number, color: string, start = 0, end = TWO_PI) => {
        context.beginPath();
        context.arc(cx, cy, radius, start, end);
        context.fillStyle = color;
        context.fill();
      };
      circle(2, -60, 12, "#d99b73");
      circle(3, -57, 10, "#1c1410", 0, Math.PI);
      circle(4, -59, 6, "#d99b73", 0, Math.PI);
      circle(1, -64, 12.5, "#1c1410", 2.9, 6.6);
      circle(7, -70, 6, "#1c1410");
      circle(6, -61, 1.6, "#17120f");
      context.restore();
    };

    const drawJourney = (layout: JourneyLayout, reduced: boolean) => {
      if (!layout.visible) return;
      const parallaxX = !reduced && pointerActive && pointerFine ? (pointerX / Math.max(1, width) - 0.5) * 10 : 0;
      const cx = layout.cx + parallaxX;
      const cy = layout.cy;
      const r = layout.r;
      const rotation = layout.rotation;
      context.save();
      context.globalAlpha = layout.opacity;

      const sphere = context.createRadialGradient(cx - r * 0.35, cy - r * 0.75, r * 0.05, cx, cy, r);
      sphere.addColorStop(0, "#8b6c54");
      sphere.addColorStop(0.58, "#4c3a2f");
      sphere.addColorStop(1, "#211c18");
      context.shadowColor = "#c0603f";
      context.shadowBlur = 42;
      context.beginPath();
      context.arc(cx, cy, r, 0, TWO_PI);
      context.fillStyle = sphere;
      context.fill();
      context.shadowBlur = 0;

      context.save();
      context.beginPath();
      context.arc(cx, cy, r, 0, TWO_PI);
      context.clip();
      for (let index = 0; index < 14; index += 1) {
        const latitude = (((index * 47) % 120) - 60) / 70;
        const longitude = index * 2.4 - rotation * 1.6;
        const depth = Math.cos(longitude) * Math.cos(latitude);
        if (depth < 0.05) continue;
        context.save();
        context.translate(cx + Math.sin(longitude) * Math.cos(latitude) * r, cy + Math.sin(latitude) * r * 0.9 - r * 0.15);
        context.scale(Math.max(0.15, depth), 1);
        context.fillStyle = index % 3 ? "#76533f" : "#9c7552";
        context.beginPath();
        for (let vertex = 0; vertex < 16; vertex += 1) {
          const angle = (vertex / 16) * TWO_PI;
          const size = r * (0.09 + ((index * vertex * 7) % 13) / 120);
          context.lineTo(Math.cos(angle) * size, Math.sin(angle) * size * 0.65);
        }
        context.fill();
        context.restore();
      }
      const shade = context.createLinearGradient(cx - r, cy - r, cx + r, cy);
      shade.addColorStop(0.42, "#00000000");
      shade.addColorStop(1, "#000000cc");
      context.fillStyle = shade;
      context.fillRect(cx - r, cy - r, 2 * r, 2 * r);
      context.restore();

      const place = (index: number, draw: () => void) => {
        const angle = index * 0.75 - rotation;
        if (Math.abs(angle) > 1.5) return;
        context.save();
        context.translate(cx, cy);
        context.rotate(angle);
        context.translate(0, -r + 3);
        context.globalAlpha = layout.opacity;
        const milestone = JOURNEY_MILESTONES[index];
        if (milestone) {
          context.fillStyle = JOURNEY_CATEGORY_COLORS[milestone.category];
          context.beginPath();
          context.arc(0, 0, 5 * layout.iconScale, 0, TWO_PI);
          context.fill();
        }
        draw();
        context.restore();
      };

      const iconScale = layout.iconScale;
      const buildingWidth = Math.min(r * 0.3, 105) * iconScale;
      const buildingHeight = buildingWidth * 1.35;
      const buildingIndices: number[] = [];
      const iconIndices: number[] = [];
      JOURNEY_MILESTONES.forEach((milestone, index) => {
        if (milestone.icon === "building") buildingIndices.push(index);
        else iconIndices.push(index);
      });
      iconIndices.forEach(index => {
        const milestone = JOURNEY_MILESTONES[index];
        if (!milestone) return;
        place(index, () => drawJourneyThing(milestone.icon, buildingWidth * 0.36));
      });
      drawJourneyMan(cx, cy - r + 3, rotation * r / 17, layout.moving, 1.65 * Math.max(0.72, iconScale));
      buildingIndices.forEach(index => {
        const milestone = JOURNEY_MILESTONES[index];
        if (!milestone) return;
        const buildingColor = milestone.color ?? "#8a5a44";
        place(index, () => {
          const side = 18 * iconScale;
          context.fillStyle = buildingColor;
          context.fillRect(-buildingWidth / 2, -buildingHeight, buildingWidth, buildingHeight);
          context.fillStyle = "#00000055";
          context.fillRect(buildingWidth / 2 - side, -buildingHeight, side, buildingHeight);
          context.fillStyle = "#d9c8b5";
          context.beginPath();
          context.moveTo(-buildingWidth / 2 - 8, -buildingHeight);
          context.lineTo(0, -buildingHeight - 30 * iconScale);
          context.lineTo(buildingWidth / 2 + 8, -buildingHeight);
          context.fill();
          for (let y = -buildingHeight + 34 * iconScale; y < -buildingHeight * 0.45; y += 24 * iconScale) {
            for (let x = -buildingWidth / 2 + 14 * iconScale; x < buildingWidth / 2 - 24 * iconScale; x += 24 * iconScale) {
              context.fillStyle = "#e7d8b5";
              context.fillRect(x, y, 12 * iconScale, 14 * iconScale);
            }
          }
          context.fillStyle = "#17120f";
          context.beginPath();
          context.arc(-buildingWidth * 0.34, -38 * iconScale, 11 * iconScale, Math.PI, 0);
          context.lineTo(-buildingWidth * 0.34 + 11 * iconScale, 0);
          context.lineTo(-buildingWidth * 0.34 - 11 * iconScale, 0);
          context.fill();
          context.fillStyle = "#26221f";
          context.fillRect(-buildingWidth / 2 + 4 * iconScale, -buildingHeight + 6 * iconScale, buildingWidth - 8 * iconScale, 22 * iconScale);
          context.fillStyle = "#ede7db";
          context.font = `${Math.max(8, (isPortrait ? 10.5 : 14) * iconScale)}px ${fontSans}`;
          context.textAlign = "center";
          const shortName = milestone.title.split(" ")[0] ?? milestone.title;
          context.fillText(shortName, 0, -buildingHeight + 22 * iconScale);
        });
      });
      context.restore();
    };

    const renderProof = (time: number, reduced: boolean) => {
      const enter = reduced ? 1 : smooth((time - PROOF_START) / 0.9);
      const exit = reduced ? 0 : smooth((time - PROOF_END + 0.6) / 0.6);
      const opacity = reduced ? 1 : enter * (1 - exit);
      const visible = reduced ? time >= PROOF_START && time < PROOF_END : opacity > 0.001;
      if (!visible) {
        proofScene.style.visibility = "hidden";
        proofScene.style.opacity = "0";
        return;
      }
      proofScene.style.visibility = "visible";
      proofScene.style.opacity = "1";
      proofCopy.style.opacity = String(reduced ? 1 : opacity);
      proofCopy.style.transform = `translateY(${reduced ? 0 : (1 - enter) * 60 - exit * 60}px)`;
      const u = clamp01((time - PROOF_START) / (PROOF_END - PROOF_START));
      const gapBase = Math.max(12, Math.min(proofCardWidth, proofCardHeight) * 0.16);
      let regionLeft = 12;
      const regionRight = width - 12;
      let regionTop = proofCopyBottom + Math.max(14, height * 0.02);
      let regionBottom = height - Math.max(12, safeBottom + 10);
      if (!isPortrait) {
        regionLeft = proofCopy.offsetLeft + proofCopy.offsetWidth + Math.max(16, width * 0.024);
        regionTop = Math.max(64, safeTop + 58);
        regionBottom = height - Math.max(12, safeBottom + 10);
      }
      const regionW = Math.max(80, regionRight - regionLeft);
      const regionH = Math.max(80, regionBottom - regionTop);
      const totalW = proofCardWidth * 2 + gapBase;
      const totalH = proofCardHeight * 2 + gapBase * 1.5;
      const cardScale = Math.max(0.45, Math.min(1, regionW / totalW, regionH / totalH));
      const cardW = proofCardWidth * cardScale;
      const cardH = proofCardHeight * cardScale;
      const gapX = gapBase * cardScale;
      const gapY = gapBase * 1.5 * cardScale;
      const blockW = cardW * 2 + gapX;
      const blockH = cardH * 2 + gapY;
      const startX = regionLeft + (regionW - blockW) / 2;
      const startY = regionTop + (regionH - blockH) / 2;
      proofCards.forEach((card, index) => {
        const k = reduced ? 1 : smooth(u * 3.2 - index * 0.25);
        const x = startX + cardW / 2 + (index % 2) * (cardW + gapX);
        const y = startY + cardH / 2 + Math.floor(index / 2) * (cardH + gapY);
        const z = (1 - k) * -500;
        const ry = (1 - k) * -180;
        card.style.opacity = String(reduced ? 1 : opacity * k);
        card.style.zIndex = String(Math.round(z + 100));
        card.style.transform = `translate3d(${x}px, ${y + (1 - k) * 160}px, ${z}px) translate(-50%, -50%) rotateY(${ry}deg) scale(${cardScale})`;
      });
    };

    const setAskPreview = (index: number) => {
      const preview = ASK_PREVIEWS[index];
      if (!preview) return;
      askQuestion.textContent = preview.question;
      askAnswer.textContent = "";
      askPreviewButtons.forEach((button, buttonIndex) => {
        button.setAttribute("aria-pressed", buttonIndex === index ? "true" : "false");
      });
      askShown = index;
    };

    const renderAsk = (time: number, reduced: boolean) => {
      const enter = reduced ? 1 : smooth((time - ASK_START) / 0.9);
      const exit = reduced ? 0 : smooth((time - ASK_END + 0.6) / 0.6);
      const opacity = reduced ? 1 : enter * (1 - exit);
      const visible = reduced ? time >= ASK_START && time < ASK_END : opacity > 0.001;
      if (!visible) {
        askScene.style.visibility = "hidden";
        askScene.style.opacity = "0";
        if (askWasVisible) {
          askPick = null;
          askShown = -1;
          askPreviewButtons.forEach(button => button.setAttribute("aria-pressed", "false"));
        }
        askWasVisible = false;
        return;
      }
      askWasVisible = true;
      askScene.style.visibility = "visible";
      askScene.style.opacity = "1";
      askCopy.style.opacity = String(reduced ? 1 : opacity);
      askCopy.style.transform = `translateY(${reduced ? 0 : (1 - enter) * 60 - exit * 60}px)`;

      const u = clamp01((time - ASK_START) / (ASK_END - ASK_START));
      const count = ASK_PREVIEWS.length;
      const autoPos = Math.min(count - 0.001, u * count);
      const autoIndex = Math.floor(autoPos);
      const index = askPick ?? autoIndex;
      if (index !== askShown) setAskPreview(index);
      const preview = ASK_PREVIEWS[index];
      if (preview) {
        let chars = preview.answer.length;
        if (!reduced) {
          if (askPick == null) {
            const progress = clamp01((autoPos - autoIndex) * 1.6);
            chars = Math.floor(preview.answer.length * progress);
          } else {
            chars = Math.min(preview.answer.length, Math.floor((performance.now() - askActionAt) / 16));
          }
        }
        askAnswer.textContent = `${preview.answer.slice(0, Math.max(0, chars))}${chars < preview.answer.length ? "▍" : ""}`;
      }

      const panelOffset = reduced ? 0 : (1 - enter) * 120 - exit * 80;
      askPanel.style.opacity = String(reduced ? 1 : opacity);
      if (isPortrait) {
        const top = askCopyBottom + Math.max(12, height * 0.016);
        const bottom = Math.max(12, safeBottom + 10);
        askPanel.style.top = `${Math.round(top)}px`;
        askPanel.style.maxBlockSize = `${Math.max(120, Math.floor(height - top - bottom))}px`;
        askPanel.style.transform = `translateX(-50%) translateY(${panelOffset}px)`;
      } else {
        askPanel.style.top = "";
        askPanel.style.maxBlockSize = "";
        askPanel.style.transform = `translate(-50%, -50%) translateY(${panelOffset}px)`;
      }
    };

    const renderContact = (time: number, reduced: boolean) => {
      const enter = reduced ? 1 : smooth((time - CONTACT_START) / 0.9);
      const exit = reduced ? 0 : smooth((time - CONTACT_END + 0.6) / 0.6);
      const opacity = reduced ? 1 : enter * (1 - exit);
      const visible = reduced ? time >= CONTACT_START : opacity > 0.001;
      if (!visible) {
        contactScene.style.visibility = "hidden";
        contactScene.style.opacity = "0";
        return;
      }
      contactScene.style.visibility = "visible";
      contactScene.style.opacity = "1";
      contactCopy.style.opacity = String(reduced ? 1 : opacity);
      contactCopy.style.transform = `translateY(${reduced ? 0 : (1 - enter) * 60 - exit * 60}px)`;
      const flapOpen = reduced ? 1 : smooth((time - 84) / 1);
      const letterOut = reduced ? 1 : smooth((time - 85) / 1.2);
      let letterDistance = 125;
      if (isPortrait) {
        const topLimit = contactCopyBottom + Math.max(12, height * 0.016);
        const bottomLimit = height - Math.max(12, safeBottom + 10);
        const available = Math.max(128, bottomLimit - topLimit);
        const travel = Math.min(84, Math.max(28, available * 0.2));
        letterDistance = Math.round(travel);
        const envelopeHeight = Math.max(132, Math.min(230, available - letterDistance - 8));
        const envelopeCenterY = topLimit + letterDistance + envelopeHeight / 2;
        contactEnvelope.style.top = `${Math.round(envelopeCenterY)}px`;
        contactEnvelope.style.blockSize = `${Math.round(envelopeHeight)}px`;
        contactEnvelope.style.inlineSize = `${Math.round(Math.min(width * 0.88, 360))}px`;
      } else if (height < 620) {
        const headerBottom = safeTop + 56;
        const bottomLimit = height - Math.max(10, safeBottom + 8);
        const envelopeHeight = Math.min(220, Math.max(140, height - headerBottom - 150));
        const envelopeCenterY = bottomLimit - envelopeHeight / 2 - 4;
        const room = Math.max(28, envelopeCenterY - envelopeHeight / 2 - headerBottom - 4);
        letterDistance = Math.round(Math.min(125, room));
        contactEnvelope.style.top = `${Math.round(envelopeCenterY)}px`;
        contactEnvelope.style.blockSize = `${Math.round(envelopeHeight)}px`;
        contactEnvelope.style.inlineSize = `${Math.round(Math.min(width * 0.34, 360))}px`;
      } else {
        contactEnvelope.style.top = "";
        contactEnvelope.style.blockSize = "";
        contactEnvelope.style.inlineSize = "";
      }
      contactEnvelope.style.opacity = String(reduced ? 1 : opacity);
      contactEnvelope.style.transform = `translateY(${reduced ? 0 : (1 - enter) * 200}px)`;
      contactFlap.style.transform = `scaleY(${1 - 2 * flapOpen})`;
      contactFlap.style.zIndex = flapOpen > 0.5 ? "0" : "3";
      contactLetter.style.transform = `translateY(${-letterOut * letterDistance}px)`;
      contactFront.style.zIndex = "2";
    };

    const updateNav = (time: number) => {
      let next = 0;
      for (let index = 0; index < NAV_ITEMS.length; index += 1) {
        if (time >= NAV_ITEMS[index].activeAt) next = index;
      }
      if (next === activeNav) return;
      activeNav = next;
      root.dataset.storySection = NAV_ITEMS[next].id;
      const links = nav.querySelectorAll<HTMLAnchorElement>("[data-story-nav]");
      links.forEach((link, index) => {
        if (index === next) link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
      });
    };

    const setAboutRole = (index: number) => {
      const role = ABOUT_ROLES[index];
      if (!role) return;
      aboutRoleTitle.textContent = role.title;
      aboutRoleDescription.textContent = role.description;
      aboutRoleTags.replaceChildren(
        ...role.tags.map(tag => {
          const span = document.createElement("span");
          span.textContent = tag;
          return span;
        }),
      );
      aboutShown = index;
      aboutCardHeight = aboutCard.offsetHeight;
    };

    const updateAboutTabs = (index: number) => {
      if (index === aboutLastTab) return;
      aboutLastTab = index;
      aboutTabs.forEach((tab, tabIndex) => {
        tab.setAttribute("aria-pressed", tabIndex === index ? "true" : "false");
      });
    };

    const renderAbout = (time: number, reduced: boolean) => {
      const enter = smooth((time - ABOUT_START) / 0.9);
      const exit = smooth((time - ABOUT_END + 0.6) / 0.6);
      const opacity = enter * (1 - exit);
      const visible = reduced ? time >= ABOUT_START && time < ABOUT_END : opacity > 0.001;

      aboutScene.style.visibility = visible ? "visible" : "hidden";
      aboutScene.style.opacity = visible ? "1" : "0";
      if (!visible) {
        if (aboutWasVisible) {
          aboutPick = null;
          aboutFlip = null;
          aboutCurrentAngle = -8;
          if (aboutShown !== 0) setAboutRole(0);
          updateAboutTabs(0);
        }
        aboutWasVisible = false;
        return;
      }

      if (!aboutWasVisible) {
        aboutWasVisible = true;
        aboutPick = null;
        aboutFlip = null;
        aboutCurrentAngle = -8;
        if (aboutShown !== 0) setAboutRole(0);
        updateAboutTabs(0);
      }

      if (reduced) {
        const index = aboutPick ?? 0;
        if (index !== aboutShown) setAboutRole(index);
        updateAboutTabs(index);
        aboutFlip = null;
        aboutCopy.style.opacity = "1";
        aboutCopy.style.transform = "translateY(0px)";
        aboutCard.style.opacity = "1";
        if (isPortrait) {
          const top = aboutCopyBottom + Math.max(12, height * 0.016);
          const bottom = height - Math.max(12, safeBottom + 10);
          const available = Math.max(110, bottom - top);
          const cardScale = Math.min(1, Math.max(0.72, available / (aboutCardHeight + 14)));
          aboutCard.style.top = `${Math.round(top + available * 0.5)}px`;
          aboutCard.style.transform = `translate(-50%, -50%) rotateY(0deg) translateZ(0px) scale(${cardScale})`;
        } else {
          aboutCard.style.top = "";
          aboutCard.style.transform = "translate(-50%, -50%) rotateY(0deg) translateZ(0px)";
        }
        aboutCurrentAngle = 0;
        for (const child of Array.from(aboutRoleTags.children)) {
          const tag = child as HTMLElement;
          tag.style.transform = "translateY(0px)";
          tag.style.opacity = "1";
        }
        return;
      }

      const index = aboutPick ?? 0;
      const syncRole = !aboutFlip || aboutFlip.swapped;
      if (syncRole && index !== aboutShown) setAboutRole(index);
      updateAboutTabs(index);

      aboutCopy.style.opacity = String(opacity);
      aboutCopy.style.transform = `translateY(${(1 - enter) * 60 - exit * 60}px)`;

      let rotation = -8;
      let tagProgress = 1;
      let tagFade = 1;
      let translateZ = (1 - enter) * -600;

      if (aboutFlip) {
        const elapsed = performance.now() - aboutFlip.startedAt;
        const outMs = 260;
        const inMs = 320;
        translateZ = 0;
        if (elapsed < outMs) {
          const p = smooth(elapsed / outMs);
          rotation = mix(aboutFlip.fromAngle, 90, p);
          tagProgress = 1;
          tagFade = 1 - p;
        } else {
          if (!aboutFlip.swapped) {
            setAboutRole(aboutFlip.to);
            aboutFlip.swapped = true;
          }
          const p = smooth(clamp01((elapsed - outMs) / inMs));
          rotation = mix(-90, -8, p);
          tagProgress = p;
          if (elapsed >= outMs + inMs) {
            rotation = -8;
            tagProgress = 1;
            aboutFlip = null;
          }
        }
      }

      aboutCurrentAngle = rotation;
      aboutCard.style.opacity = String(opacity);
      let cardScale = 1;
      if (isPortrait) {
        const top = aboutCopyBottom + Math.max(12, height * 0.016);
        const bottom = height - Math.max(12, safeBottom + 10);
        const available = Math.max(110, bottom - top);
        cardScale = Math.min(1, Math.max(0.72, available / (aboutCardHeight + 14)));
        aboutCard.style.top = `${Math.round(top + available * 0.5)}px`;
      } else {
        aboutCard.style.top = "";
      }
      aboutCard.style.transform = `translate(-50%, -50%) rotateY(${rotation}deg) translateZ(${translateZ}px) scale(${cardScale})`;

      const tags = aboutRoleTags.children;
      for (let tagIndex = 0; tagIndex < tags.length; tagIndex += 1) {
        const tag = tags[tagIndex] as HTMLElement;
        const a = smooth(tagProgress * 3 - tagIndex * 0.2);
        tag.style.transform = `translateY(${(1 - a) * 30}px)`;
        tag.style.opacity = String(a * tagFade);
      }
    };

    const render = (time: number, heroTime = time) => {
      const reduced = reducedQuery.matches;
      const displayHeroTime = reduced ? time : heroTime;
      const layout = computeHeroLayout(displayHeroTime, reduced);
      renderHero(layout, displayHeroTime, reduced);
      renderFit(computeFitLayout(time, reduced));
      renderSukoon(computeSukoonLayout(time, reduced));
      const eduverseLayout = computeEduverseLayout(time, reduced);
      renderEduverse(eduverseLayout);
      const sportlynkLayout = computeSportlynkLayout(time, reduced);
      renderSportlynk(sportlynkLayout, reduced);
      renderMoreProjects(time, reduced);
      const engineeringLayout = computeEngineeringLayout(time, reduced);
      renderEngineering(engineeringLayout);
      const journeyLayout = computeJourneyLayout(time, reduced);
      renderJourney(journeyLayout);
      renderProof(time, reduced);
      renderAsk(time, reduced);
      renderContact(time, reduced);
      renderAbout(time, reduced);
      context.clearRect(0, 0, width, height);
      drawParticles(displayHeroTime, reduced);
      drawThread(displayHeroTime, reduced);
      drawHeroCanvas(layout, displayHeroTime, reduced);
      drawEduverseLabels(eduverseLayout);
      drawSportlynkCourt(sportlynkLayout, reduced);
      drawEngineering(engineeringLayout, reduced);
      drawJourney(journeyLayout, reduced);
      updateNav(time);
      root.dataset.storyIntro = reduced || getIntroTime() >= HERO_SETTLED ? "done" : "playing";
    };

    const getScrollGoal = () => {
      const range = Math.max(1, root.offsetHeight - window.innerHeight);
      return clamp01(window.scrollY / range) * STORY_SCROLL_SPAN;
    };

    const getIntroTime = () => Math.min(HERO_SETTLED, Math.max(0, (performance.now() - introStartedAt) / 1000));
    const getHeroTime = () => getIntroTime() + scrollOffset;
    const renderCurrent = () => {
      const sceneTime = HERO_SETTLED + scrollOffset;
      if (reducedQuery.matches) render(sceneTime);
      else render(sceneTime, getHeroTime());
    };

    const loop = (timestamp: number) => {
      if (disposed || !running) return;
      const goal = getScrollGoal();
      const delta = Math.min(64, Math.max(1, timestamp - lastFrame));
      lastFrame = timestamp;
      particleDelta = Math.min(0.033, Math.max(0.001, delta / 1000));
      const alpha = 1 - Math.pow(1 - 0.11, delta / 16.667);
      scrollOffset += (goal - scrollOffset) * alpha;
      if (Math.abs(goal - scrollOffset) < 0.0005) scrollOffset = goal;
      render(HERO_SETTLED + scrollOffset, getHeroTime());
      frameId = requestAnimationFrame(loop);
    };

    const startLoop = () => {
      if (running || disposed || reducedQuery.matches) return;
      running = true;
      lastFrame = performance.now();
      frameId = requestAnimationFrame(loop);
    };

    const stopLoop = () => {
      running = false;
      if (frameId) cancelAnimationFrame(frameId);
      frameId = 0;
    };

    const clearFitHover = () => {
      hoveredFit = null;
      fitScreens.forEach(screen => screen.removeAttribute("data-hover"));
    };

    const selectFit = (target: number) => {
      if (!Number.isInteger(target) || target < 0 || target >= FITPILOT_SCREENS.length) return;
      if (target === fitSelected) return;
      fitSelected = target;
      clearFitHover();
      if (reducedQuery.matches) {
        for (let index = 0; index < FITPILOT_SCREENS.length; index += 1) {
          const next = getFitTarget(index, fitSelected);
          fitSlots[index] = next.slot;
          fitPresence[index] = next.presence;
        }
        fitHoverLift.fill(0);
        renderCurrent();
        return;
      }
      if (!running && !document.hidden) startLoop();
    };

    const onFitSelectClick = (event: Event) => {
      const button = event.currentTarget as HTMLElement;
      const target = Number(button.dataset.fitScreen ?? button.dataset.fitSelect);
      selectFit(target);
    };

    const onFitScreenEnter = (event: PointerEvent) => {
      if (event.pointerType !== "mouse" || reducedQuery.matches) return;
      const screen = event.currentTarget as HTMLElement;
      const index = Number(screen.dataset.fitScreen);
      if (!Number.isInteger(index)) return;
      if (index === fitSelected) return;
      hoveredFit = index;
      screen.dataset.hover = "true";
    };

    const onFitScreenLeave = (event: PointerEvent) => {
      const screen = event.currentTarget as HTMLElement;
      screen.removeAttribute("data-hover");
      const index = Number(screen.dataset.fitScreen);
      if (hoveredFit === index) hoveredFit = null;
    };

    const clearMoreHover = () => {
      moreHovered = null;
      moreCards.forEach(card => card.removeAttribute("data-hover"));
    };

    const selectMore = (target: number) => {
      if (!Number.isInteger(target) || target < 0 || target >= MORE_PROJECT_COUNT) return;
      if (moreSelected === target) return;
      moreSelected = target;
      clearMoreHover();
      if (reducedQuery.matches) {
        renderCurrent();
        return;
      }
      if (!running && !document.hidden) startLoop();
    };

    const onMoreSelectClick = (event: Event) => {
      const button = event.currentTarget as HTMLElement;
      selectMore(Number(button.dataset.moreSelect));
    };

    const onMoreCardEnter = (event: PointerEvent) => {
      if (event.pointerType !== "mouse" || reducedQuery.matches) return;
      const card = event.currentTarget as HTMLElement;
      const index = Number(card.dataset.moreCard);
      if (!Number.isInteger(index)) return;
      moreHovered = index;
      card.dataset.hover = "true";
    };

    const onMoreCardLeave = (event: PointerEvent) => {
      const card = event.currentTarget as HTMLElement;
      card.removeAttribute("data-hover");
      const index = Number(card.dataset.moreCard);
      if (moreHovered === index) moreHovered = null;
    };

    const onMoreCardFocus = (event: FocusEvent) => {
      const card = event.currentTarget as HTMLElement;
      const index = Number(card.dataset.moreCard);
      if (!Number.isInteger(index)) return;
      moreHovered = index;
      card.dataset.hover = "true";
      if (moreSelected === index) return;
      moreSelected = index;
      if (reducedQuery.matches) {
        renderCurrent();
        return;
      }
      if (!running && !document.hidden) startLoop();
    };

    const onMoreCardBlur = (event: FocusEvent) => {
      const card = event.currentTarget as HTMLElement;
      card.removeAttribute("data-hover");
      const index = Number(card.dataset.moreCard);
      if (moreHovered === index) moreHovered = null;
    };

    const onEngineeringTabClick = (event: Event) => {
      const button = event.currentTarget as HTMLElement;
      const target = Number(button.dataset.engTheme);
      if (!Number.isInteger(target) || target < 0 || target >= engineeringThemes.length) return;
      if (engineeringPick === target && engineeringShown === target) return;
      engineeringPick = target;
      setEngineeringTheme(target);
      if (reducedQuery.matches) {
        renderCurrent();
        return;
      }
      if (!running && !document.hidden) startLoop();
    };

    const onMoreCardClick = (event: Event) => {
      const card = event.currentTarget as HTMLElement;
      const target = event.target as Element | null;
      if (target?.closest("a, button")) return;
      const index = Number(card.dataset.moreCard);
      if (!Number.isInteger(index) || index === moreSelected) return;
      moreSelected = index;
      moreHovered = index;
      if (reducedQuery.matches) renderCurrent();
    };

    const onAskPreviewClick = (event: Event) => {
      const button = event.currentTarget as HTMLElement;
      const target = Number(button.dataset.askPreview);
      if (!Number.isInteger(target) || target < 0 || target >= ASK_PREVIEWS.length) return;
      askPick = target;
      askActionAt = performance.now();
      setAskPreview(target);
      if (reducedQuery.matches) {
        const preview = ASK_PREVIEWS[target];
        if (preview) askAnswer.textContent = preview.answer;
        renderCurrent();
        return;
      }
      if (!running && !document.hidden) startLoop();
    };

    const onAskOpenClick = () => {
      window.dispatchEvent(new Event("ask-anees:open"));
    };

    const copyEmail = async () => {
      if (!contactCopyButton) return;
      try {
        await navigator.clipboard.writeText(CONTACT_EMAIL);
        contactCopyButton.textContent = "Copied";
      } catch {
        contactCopyButton.textContent = CONTACT_EMAIL;
      }
      window.clearTimeout(copyResetTimer);
      copyResetTimer = window.setTimeout(() => {
        if (contactCopyButton) contactCopyButton.textContent = "Copy email";
      }, 2200);
    };

    const onCopyEmailClick = () => {
      void copyEmail();
    };

    const onNavClick = (event: Event) => {
      const link = event.currentTarget as HTMLAnchorElement;
      const target = link.getAttribute("href")?.replace(/^#/, "");
      if (target !== "about") return;
      aboutPick = null;
      aboutFlip = null;
      aboutCurrentAngle = -8;
      if (aboutShown !== 0) setAboutRole(0);
      updateAboutTabs(0);
    };

    const onPointerMove = (event: PointerEvent) => {
      pointerX = event.clientX;
      pointerY = event.clientY;
      pointerActive = true;
      pointerFine = event.pointerType === "mouse";
    };

    const onPointerDown = (event: PointerEvent) => {
      pointerX = event.clientX;
      pointerY = event.clientY;
      pointerActive = true;
      pointerFine = event.pointerType === "mouse";
    };

    const onPointerUp = (event: PointerEvent) => {
      if (event.pointerType === "mouse") return;
      pointerActive = false;
      pointerFine = false;
      pointerX = -999;
      pointerY = -999;
      clearFitHover();
      clearMoreHover();
    };

    const onPointerLeave = () => {
      pointerActive = false;
      pointerFine = false;
      pointerX = -999;
      pointerY = -999;
      clearFitHover();
      clearMoreHover();
    };

    const onAboutTabClick = (event: Event) => {
      const tab = event.currentTarget as HTMLButtonElement;
      const target = Number(tab.dataset.roleTab);
      if (!Number.isInteger(target) || target < 0 || target >= ABOUT_ROLES.length) return;
      if (target === aboutShown && !aboutFlip) return;
      aboutPick = target;
      updateAboutTabs(target);
      if (reducedQuery.matches) {
        aboutFlip = null;
        setAboutRole(target);
        aboutCurrentAngle = 0;
        renderCurrent();
        return;
      }
      aboutFlip = {
        from: aboutShown,
        to: target,
        startedAt: performance.now(),
        swapped: false,
        fromAngle: aboutCurrentAngle,
      };
      if (!running && !document.hidden) startLoop();
    };

    const onScroll = () => {
      if (reducedQuery.matches) {
        scrollOffset = getScrollGoal();
        render(HERO_SETTLED + scrollOffset);
      }
    };

    const onShotError = (event: Event) => {
      const target = event.target as HTMLElement | null;
      const figure = target?.closest<HTMLElement>("[data-shot-index]");
      if (!figure) return;
      figure.dataset.failed = "true";
      const remaining = sportlynkFigures.filter(item => item.dataset.failed !== "true");
      if (remaining.length > 0) return;
      sportlynkShotsOk = false;
      if (sportlynkShots) {
        sportlynkShots.dataset.failed = "true";
        sportlynkShots.style.display = "none";
      }
      renderCurrent();
    };

    const onResize = () => {
      if (resizeFrameId) cancelAnimationFrame(resizeFrameId);
      resizeFrameId = requestAnimationFrame(() => {
        resizeFrameId = 0;
        heroSepX.fill(0);
        heroSepY.fill(0);
        measure();
        if (reducedQuery.matches) {
          scrollOffset = getScrollGoal();
          render(HERO_SETTLED + scrollOffset);
        } else {
          renderCurrent();
        }
      });
    };

    const onVisibilityChange = () => {
      if (document.hidden) stopLoop();
      else startLoop();
    };

    const onReducedChange = () => {
      const reduced = reducedQuery.matches;
      root.dataset.storyReduced = reduced ? "true" : "false";
      fitTiltX = 0;
      fitTiltY = 0;
      fitHoverLift.fill(0);
      sukoonTiltX = 0;
      sukoonTiltY = 0;
      eduverseTiltX = 0;
      eduverseTiltY = 0;
      sportlynkTiltX = 0;
      sportlynkTiltY = 0;
      engineeringTiltX = 0;
      engineeringTiltY = 0;
      moreLift.fill(0);
      heroSepX.fill(0);
      heroSepY.fill(0);
      clearFitHover();
      clearMoreHover();
      scrollOffset = getScrollGoal();
      if (reduced) {
        stopLoop();
        render(HERO_SETTLED + scrollOffset);
        return;
      }
      introStartedAt = performance.now() - HERO_SETTLED * 1000;
      renderCurrent();
      startLoop();
    };

    const refreshFonts = async () => {
      let timer = 0;
      try {
        await Promise.race([
          Promise.all([
            document.fonts.load(`90px ${fontDisplay}`),
            document.fonts.load(`16px ${fontSans}`),
          ]).catch(() => undefined),
          new Promise<void>(resolve => {
            timer = window.setTimeout(resolve, 1200);
          }),
        ]);
      } catch {
        // Keep the fallback sample if a browser cannot load the font descriptor.
      } finally {
        window.clearTimeout(timer);
      }
      if (disposed) return;
      sampleTypography();
      measureCopy();
      renderCurrent();
    };

    const preparePortrait = () => {
      const onLoad = () => {
        if (disposed) return;
        portraitImage = portraitElement;
        portraitReady = portraitElement.naturalWidth > 0;
        dustD = 0;
      };
      if (portraitElement.complete && portraitElement.naturalWidth > 0) {
        onLoad();
        return;
      }
      portraitElement.addEventListener("load", onLoad, { once: true });
      cleanupPortrait = () => portraitElement.removeEventListener("load", onLoad);
      void portraitElement.decode?.().then(onLoad).catch(() => undefined);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    window.addEventListener("pointerup", onPointerUp, { passive: true });
    window.addEventListener("pointercancel", onPointerUp, { passive: true });
    window.addEventListener("blur", onPointerLeave);
    document.documentElement.addEventListener("pointerleave", onPointerLeave);
    document.addEventListener("visibilitychange", onVisibilityChange);
    reducedQuery.addEventListener("change", onReducedChange);
    navLinks.forEach(link => link.addEventListener("click", onNavClick));
    aboutTabs.forEach(tab => tab.addEventListener("click", onAboutTabClick));
    fitScreens.forEach(screen => {
      screen.addEventListener("pointerenter", onFitScreenEnter);
      screen.addEventListener("pointerleave", onFitScreenLeave);
      screen.addEventListener("click", onFitSelectClick);
    });
    fitSelectButtons.forEach(button => button.addEventListener("click", onFitSelectClick));
    moreCards.forEach(card => {
      card.addEventListener("pointerenter", onMoreCardEnter);
      card.addEventListener("pointerleave", onMoreCardLeave);
      card.addEventListener("focusin", onMoreCardFocus);
      card.addEventListener("focusout", onMoreCardBlur);
      card.addEventListener("click", onMoreCardClick);
    });
    morePagerButtons.forEach(button => button.addEventListener("click", onMoreSelectClick));
    engineeringTabs.forEach(tab => tab.addEventListener("click", onEngineeringTabClick));
    askPreviewButtons.forEach(button => button.addEventListener("click", onAskPreviewClick));
    if (askOpenButton) askOpenButton.addEventListener("click", onAskOpenClick);
    if (contactCopyButton) contactCopyButton.addEventListener("click", onCopyEmailClick);
    sportlynkFigures.forEach(figure => figure.addEventListener("error", onShotError, true));

    measure();
    preparePortrait();
    updateAboutTabs(0);
    const initialOffset = getScrollGoal();
    const deepLink = window.scrollY > 4;
    scrollOffset = deepLink ? initialOffset : 0;
    introStartedAt = deepLink ? performance.now() - HERO_SETTLED * 1000 : performance.now();
    root.dataset.storyReady = "true";
    root.dataset.storyReduced = reducedQuery.matches ? "true" : "false";

    if (reducedQuery.matches) {
      scrollOffset = initialOffset;
      render(HERO_SETTLED + scrollOffset);
    }
    else {
      render(HERO_SETTLED + scrollOffset, getHeroTime());
      startLoop();
    }
    void refreshFonts();

    return () => {
      disposed = true;
      stopLoop();
      if (resizeFrameId) cancelAnimationFrame(resizeFrameId);
      window.clearTimeout(copyResetTimer);
      cleanupPortrait();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("pointercancel", onPointerUp);
      window.removeEventListener("blur", onPointerLeave);
      document.documentElement.removeEventListener("pointerleave", onPointerLeave);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      reducedQuery.removeEventListener("change", onReducedChange);
      navLinks.forEach(link => link.removeEventListener("click", onNavClick));
      aboutTabs.forEach(tab => tab.removeEventListener("click", onAboutTabClick));
      fitScreens.forEach(screen => {
        screen.removeEventListener("pointerenter", onFitScreenEnter);
        screen.removeEventListener("pointerleave", onFitScreenLeave);
        screen.removeEventListener("click", onFitSelectClick);
      });
      fitSelectButtons.forEach(button => button.removeEventListener("click", onFitSelectClick));
      moreCards.forEach(card => {
        card.removeEventListener("pointerenter", onMoreCardEnter);
        card.removeEventListener("pointerleave", onMoreCardLeave);
        card.removeEventListener("focusin", onMoreCardFocus);
        card.removeEventListener("focusout", onMoreCardBlur);
        card.removeEventListener("click", onMoreCardClick);
      });
      morePagerButtons.forEach(button => button.removeEventListener("click", onMoreSelectClick));
      engineeringTabs.forEach(tab => tab.removeEventListener("click", onEngineeringTabClick));
      askPreviewButtons.forEach(button => button.removeEventListener("click", onAskPreviewClick));
      if (askOpenButton) askOpenButton.removeEventListener("click", onAskOpenClick);
      if (contactCopyButton) contactCopyButton.removeEventListener("click", onCopyEmailClick);
      sportlynkFigures.forEach(figure => figure.removeEventListener("error", onShotError, true));
      clearFitHover();
      clearMoreHover();
      delete root.dataset.storyReady;
      delete root.dataset.storyReduced;
      delete root.dataset.storyIntro;
      delete root.dataset.storySection;
    };
  }, []);

  return (
    <>
      <a className={styles.skipLink} href="#main-content">Skip to content</a>
      <header className={styles.header}>
        <nav ref={navRef} className={styles.nav} aria-label="Main navigation">
          {NAV_ITEMS.map((item, index) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              data-story-nav
              aria-current={index === 0 ? "location" : undefined}
            >
              {item.label}
            </a>
          ))}
        </nav>
      </header>
      <main id="main-content" ref={rootRef} className={styles.story} tabIndex={-1} data-story-root>
        {NAV_ITEMS.map(item => (
          <span
            key={item.id}
            id={item.id}
            className={styles.anchor}
            style={{ top: anchorTop(item.at) }}
            aria-hidden="true"
          />
        ))}
        {LEGACY_ANCHORS.map(item => (
          <span
            key={item.id}
            id={item.id}
            className={styles.anchor}
            style={{ top: anchorTop(item.at) }}
            aria-hidden="true"
          />
        ))}
        <canvas ref={canvasRef} className={styles.canvas} aria-hidden="true" data-story-canvas />
        <div className={styles.stage}>
          <section ref={heroSceneRef} className={styles.scene} aria-labelledby="story-hero-title" data-story-scene="hero">
            <div ref={heroCopyRef} className={styles.copy} data-story-hero-copy>
              <h1 id="story-hero-title">Muhammad<br />Anees</h1>
              <p>Full-stack Flutter developer. I build apps that keep working when the network doesn&apos;t.</p>
              <div className={styles.tags}>
                <span>Flutter</span>
                <span>Node.js</span>
                <span>PostgreSQL</span>
                <span>Firebase</span>
              </div>
            </div>
            <Image
              ref={portraitRef}
              className={styles.portrait}
              src="/assets/profile/photo.png"
              alt="Muhammad Anees"
              width={1268}
              height={1240}
              sizes="(orientation: portrait) 62vw, 30vw"
              loading="eager"
              fetchPriority="high"
              draggable={false}
              data-story-portrait
            />
            <ul ref={heroToolsRef} className={styles.heroTools} aria-label="Technologies I use">
              {HERO_TOOLS.map(tool => (
                <li key={tool.name} className={styles.heroTool} data-hero-tool>
                  <span
                    className={styles.heroToolGlyph}
                    style={{ "--tool-mark": `url(${tool.icon})` } as CSSProperties}
                    aria-hidden="true"
                  />
                  <span className={styles.srOnly}>{tool.name}</span>
                </li>
              ))}
            </ul>
          </section>
          <section
            ref={fitSceneRef}
            className={`${styles.scene} ${styles.fitScene}`}
            aria-labelledby="story-fitpilot-title"
            data-story-scene="fitpilot"
          >
            <div ref={fitCopyRef} className={`${styles.copy} ${styles.fitCopy}`} data-story-fit-copy>
              <p className={styles.fitKicker}>Solo project</p>
              <h2 id="story-fitpilot-title">FitPilot</h2>
              <p className={styles.fitLead}>
                Offline-first fitness coaching. Food log, burn plan and AI help that sync when you&apos;re back online.
              </p>
              <ul className={styles.fitHighlights}>
                <li>SQLite records and a durable sync queue with retry backoff; guest data merges at sign-in.</li>
                <li>Flutter and Riverpod over pure Dart calculation engines, syncing local records to Supabase.</li>
              </ul>
              <div className={styles.tags}>
                <span>Flutter</span>
                <span>Dart</span>
                <span>Riverpod</span>
                <span>SQLite</span>
                <span>Supabase</span>
              </div>
              <div className={styles.fitPicker} role="group" aria-label="Choose FitPilot screen">
                {FITPILOT_SCREENS.map((screen, index) => (
                  <button
                    key={screen.src}
                    type="button"
                    className={styles.fitPick}
                    data-fit-select={index}
                    aria-pressed={index === 1 ? "true" : "false"}
                  >
                    {screen.label}
                  </button>
                ))}
              </div>
              <div className={styles.fitActions}>
                <Link className={styles.fitCta} href="/work/fitpilot">View case study</Link>
                <a
                  className={styles.fitGithub}
                  href="https://github.com/Anees040/FitPilot"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View source on GitHub
                </a>
              </div>
            </div>
            <div ref={fitFanRef} className={styles.fitFan} data-story-fit-fan>
              {FITPILOT_SCREENS.map((screen, index) => (
                <button
                  key={screen.src}
                  type="button"
                  className={styles.fitScreen}
                  data-fit-screen={index}
                  data-selected={index === 1 ? "true" : "false"}
                  aria-pressed={index === 1 ? "true" : "false"}
                  aria-label={`Show ${screen.label} screen`}
                >
                  <Image
                    className={styles.fitScreenImage}
                    src={screen.src}
                    alt={screen.alt}
                    fill
                    sizes="(orientation: portrait) 44vw, 30vw"
                    draggable={false}
                  />
                </button>
              ))}
            </div>
          </section>
          <section
            ref={sukoonSceneRef}
            className={`${styles.scene} ${styles.sukoonScene}`}
            aria-labelledby="story-sukoon-title"
            data-story-scene="sukoon"
          >
            <div ref={sukoonCopyRef} className={`${styles.copy} ${styles.fitCopy} ${styles.sukoonCopy}`} data-story-sukoon-copy>
              <p className={styles.fitKicker}>Solo project</p>
              <h2 id="story-sukoon-title">Sukoon</h2>
              <p className={styles.fitLead}>
                Prayer times, auto-silent mode and Qibla for 100 Pakistani cities, all without a connection.
              </p>
              <ul className={styles.fitHighlights}>
                <li>Offline prayer times for 100 Pakistani cities, with English and Urdu/RTL support.</li>
                <li>Native Kotlin alarms and DND auto-silence restore the previous state; 197 documented tests.</li>
              </ul>
              <div className={styles.tags}>
                <span>Flutter</span>
                <span>Dart</span>
                <span>Kotlin</span>
                <span>SQLite</span>
              </div>
              <div className={styles.fitActions}>
                <Link className={styles.fitCta} href="/work/sukoon">View case study</Link>
                <a
                  className={styles.fitGithub}
                  href="https://github.com/Anees040/sukoon"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View source on GitHub
                </a>
              </div>
            </div>
            <div ref={sukoonFanRef} className={styles.sukoonFan} data-story-sukoon-fan>
              {SUKOON_SCREENS.map((screen, index) => (
                <div key={screen.src} className={styles.sukoonScreen} data-sukoon-screen={index}>
                  <Image
                    className={styles.sukoonScreenImage}
                    src={screen.src}
                    alt={screen.alt}
                    fill
                    sizes="(orientation: portrait) 42vw, 24vw"
                    draggable={false}
                  />
                </div>
              ))}
            </div>
          </section>
          <section
            ref={eduverseSceneRef}
            className={`${styles.scene} ${styles.eduverseScene}`}
            aria-labelledby="story-eduverse-title"
            data-story-scene="eduverse"
          >
            <div ref={eduverseCopyRef} className={`${styles.copy} ${styles.fitCopy} ${styles.eduverseCopy}`} data-story-eduverse-copy>
              <p className={styles.fitKicker}>Semester project</p>
              <h2 id="story-eduverse-title">EduVerse</h2>
              <p className={styles.fitLead}>
                I built EduVerse for my semester project: students learn, teachers publish and admins manage the same courses.
              </p>
              <ul className={styles.fitHighlights}>
                <li>Named Flutter services share course records across student, teacher and admin views.</li>
                <li>Quiz attempts link student, quiz and course, with time limits, attempt limits and publication state.</li>
              </ul>
              <div className={styles.tags}>
                <span className={styles.tagWithIcon}>
                  <span
                    className={styles.tagIcon}
                    style={{ "--tool-mark": "url(/brand/flutter.svg)" } as CSSProperties}
                    aria-hidden="true"
                  />
                  Flutter
                </span>
                <span className={styles.tagWithIcon}>
                  <span
                    className={styles.tagIcon}
                    style={{ "--tool-mark": "url(/brand/firebase.svg)" } as CSSProperties}
                    aria-hidden="true"
                  />
                  Firebase
                </span>
                <span>Realtime DB</span>
                <span className={styles.tagWithIcon}>
                  <span
                    className={styles.tagIcon}
                    style={{ "--tool-mark": "url(/brand/nodejs.svg)" } as CSSProperties}
                    aria-hidden="true"
                  />
                  Node.js
                </span>
              </div>
              <div className={styles.fitActions}>
                <Link className={styles.fitCta} href="/work/eduverse">View case study</Link>
                <a
                  className={styles.fitGithub}
                  href="https://github.com/Anees040/EduVerse"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View source on GitHub
                </a>
              </div>
            </div>
            <div
              ref={eduverseFanRef}
              className={styles.eduverseFan}
              data-story-eduverse-fan
              role="group"
              aria-label="EduVerse student, teacher and admin screens"
            >
              {EDUVERSE_ROLES.map((role, index) => (
                <figure
                  key={role.label}
                  className={styles.eduverseRole}
                  data-eduverse-role={index}
                  data-face="front"
                >
                  <Image
                    className={styles.eduverseFace}
                    src={role.front.src}
                    alt={role.front.alt}
                    fill
                    sizes="(orientation: portrait) 18vw, 22vw"
                    data-eduverse-face="front"
                    draggable={false}
                  />
                  <Image
                    className={styles.eduverseFace}
                    src={role.back.src}
                    alt={role.back.alt}
                    fill
                    sizes="(orientation: portrait) 18vw, 22vw"
                    data-eduverse-face="back"
                    draggable={false}
                  />
                  <figcaption className={styles.srOnly}>{role.label}</figcaption>
                </figure>
              ))}
            </div>
          </section>
          <section
            ref={sportlynkSceneRef}
            className={`${styles.scene} ${styles.sportlynkScene}`}
            aria-labelledby="story-sportlynk-title"
            data-story-scene="sportlynk"
          >
            <div ref={sportlynkCopyRef} className={`${styles.copy} ${styles.fitCopy} ${styles.sportlynkCopy}`} data-story-sportlynk-copy>
              <p className={styles.fitKicker}>Flagship · Team FYP</p>
              <h2 id="story-sportlynk-title">SportLynk</h2>
              <p className={styles.fitLead}>
                Venue discovery, booking and matchmaking for players, teams and owners.
              </p>
              <ul className={styles.fitHighlights}>
                <li>Expiring holds, row locks and idempotency prevent double bookings.</li>
                <li>Flutter, Node.js/Express, PostgreSQL and Socket.IO; FastAPI ML services.</li>
              </ul>
              <div className={styles.tags}>
                <span className={styles.tagWithIcon}>
                  <span
                    className={styles.tagIcon}
                    style={{ "--tool-mark": "url(/brand/flutter.svg)" } as CSSProperties}
                    aria-hidden="true"
                  />
                  Flutter
                </span>
                <span className={styles.tagWithIcon}>
                  <span
                    className={styles.tagIcon}
                    style={{ "--tool-mark": "url(/brand/nodejs.svg)" } as CSSProperties}
                    aria-hidden="true"
                  />
                  Node.js
                </span>
                <span className={styles.tagWithIcon}>
                  <span
                    className={styles.tagIcon}
                    style={{ "--tool-mark": "url(/brand/postgresql.svg)" } as CSSProperties}
                    aria-hidden="true"
                  />
                  PostgreSQL
                </span>
                <span>Socket.IO</span>
                <span>FastAPI</span>
              </div>
              <div className={styles.fitActions}>
                <Link className={styles.fitCta} href={SPORTLYNK_PROJECT?.caseStudyHref ?? "/work/sportlynk"}>
                  View case study
                </Link>
                <span className={styles.fitStatus}>In development · Team project</span>
              </div>
            </div>
            {SPORTLYNK_SCREENSHOTS.length > 0 ? (
              <div ref={sportlynkShotsRef} className={styles.sportlynkShots} data-story-sportlynk-shots>
                {SPORTLYNK_SCREENSHOTS.slice(0, 3).map((shot, index) => {
                  const isLandscape = shot.width > shot.height;
                  return (
                    <figure
                      key={shot.src}
                      className={styles.sportlynkShot}
                      data-shot-index={index}
                      data-shot-format={isLandscape ? "landscape" : "portrait"}
                      data-shot-kind={isLandscape ? "web" : "mobile"}
                      data-sportlynk-shot
                    >
                      <Image
                        src={shot.src}
                        alt={shot.alt}
                        fill
                        sizes={isLandscape ? "(orientation: portrait) 90vw, 37vw" : "(orientation: portrait) 32vw, 14vw"}
                        draggable={false}
                      />
                    </figure>
                  );
                })}
              </div>
            ) : null}
          </section>
          <section
            ref={moreSceneRef}
            className={`${styles.scene} ${styles.moreScene}`}
            aria-labelledby="story-more-title"
            data-story-scene="more"
          >
            <div ref={moreCopyRef} className={`${styles.copy} ${styles.fitCopy} ${styles.moreCopy}`} data-story-more-copy>
              <p className={styles.fitKicker}>Additional work</p>
              <h2 id="story-more-title">More projects</h2>
              <p className={styles.fitLead}>Smaller builds, coursework and test automation.</p>
              <div className={styles.morePager} role="group" aria-label="Choose an additional project">
                {MORE_PROJECTS.map((project, index) => (
                  <button
                    key={project.id}
                    type="button"
                    className={styles.moreDot}
                    data-more-select={index}
                    aria-pressed={index === 0 ? "true" : "false"}
                    aria-label={`Show ${project.name}`}
                  >
                    {String(index + 1).padStart(2, "0")}
                  </button>
                ))}
              </div>
              <p className={styles.moreReadout}>
                <span ref={moreIndexRef}>01 / {String(MORE_PROJECT_COUNT).padStart(2, "0")}</span> selected
              </p>
            </div>
            <div ref={moreRingRef} className={styles.moreRing} data-story-more-ring role="list" aria-label="Additional projects">
              {MORE_PROJECTS.map((project, index) => (
                <article key={project.id} className={styles.moreCard} data-more-card={index} role="listitem">
                  <div className={styles.moreCardMedia}>
                    {project.images?.[0] ? (
                      <Image
                        className={styles.moreCardImage}
                        src={project.images[0].src}
                        alt={project.images[0].alt}
                        fill
                        sizes="(orientation: portrait) 60vw, 18vw"
                        draggable={false}
                      />
                    ) : (
                      <div className={styles.moreCardMark} aria-hidden="true">
                        <span>{String(index + 1).padStart(2, "0")}</span>
                        <b>{project.name.split(" ").map(word => word[0]).join("").slice(0, 3)}</b>
                      </div>
                    )}
                  </div>
                  <span className={styles.moreCardTrack}>{project.trackLabel}</span>
                  <b>{project.name}</b>
                  <p>{MORE_PROJECT_NOTES[project.id] ?? project.context}</p>
                  <div className={styles.moreCardTech}>{project.technologies.slice(0, 3).join(" · ")}</div>
                  <div className={styles.moreCardFoot}>
                    <span>{project.status}</span>
                    <a
                      href={project.repository}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`View ${project.name} on GitHub`}
                    >
                      GitHub
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </section>
          <section
            ref={engineeringSceneRef}
            className={`${styles.scene} ${styles.engineeringScene}`}
            aria-labelledby="story-engineering-title"
            data-story-scene="engineering"
          >
            <div ref={engineeringCopyRef} className={`${styles.copy} ${styles.fitCopy} ${styles.engineeringCopy}`} data-story-engineering-copy>
              <p className={styles.fitKicker}>How I build</p>
              <h2 id="story-engineering-title">Engineering</h2>
              <p className={styles.fitLead}>What happens behind the screens.</p>
              <div className={styles.engTabs} role="group" aria-label="Engineering themes">
                {engineeringThemes.map((theme, index) => (
                  <button
                    key={theme.id}
                    type="button"
                    className={styles.engTab}
                    data-eng-theme={index}
                    aria-pressed={index === 0 ? "true" : "false"}
                  >
                    {theme.number} {ENGINEERING_SHORT_LABELS[theme.id]}
                  </button>
                ))}
              </div>
              <div className={styles.engDetail}>
                <p ref={engineeringThemeNameRef} className={styles.engThemeName}>{engineeringThemes[0].name}</p>
                <p ref={engineeringThemeBodyRef} className={styles.engThemeBody}>{engineeringThemes[0].decision}</p>
                <p className={styles.engThemeMeta}>
                  <span ref={engineeringProjectRef}>{engineeringThemes[0].project}</span>
                  <span aria-hidden="true"> · </span>
                  <Link ref={engineeringLinkRef} className={styles.engLink} href={engineeringThemes[0].link.href}>
                    {engineeringThemes[0].link.label}
                  </Link>
                </p>
                <div ref={engineeringTechRef} className={styles.engTech} aria-label="Technologies in this theme">
                  {(ENGINEERING_TECH[engineeringThemes[0].id] ?? []).map(name => (
                    <span key={name}>{name}</span>
                  ))}
                </div>
              </div>
            </div>
          </section>
          <section
            ref={journeySceneRef}
            className={`${styles.scene} ${styles.journeyScene}`}
            aria-labelledby="story-journey-title"
            data-story-scene="journey"
          >
            <div ref={journeyHeadRef} className={styles.journeyHead}>
              <p className={styles.fitKicker}>The path so far</p>
              <h2 id="story-journey-title" ref={journeyTitleRef}>{JOURNEY_MILESTONES[0].title}</h2>
              <p ref={journeyLabelRef} className={styles.journeyLabel}>{JOURNEY_MILESTONES[0].label}</p>
              <div ref={journeyDotsRef} className={styles.journeyDots} aria-hidden="true">
                {JOURNEY_MILESTONES.map((milestone, index) => (
                  <span
                    key={`${milestone.title}-${index}`}
                    data-active={index === 0 ? "true" : "false"}
                    data-passed={index === 0 ? "true" : "false"}
                    data-category={milestone.category}
                  />
                ))}
              </div>
            </div>
          </section>
          <section
            ref={proofSceneRef}
            className={`${styles.scene} ${styles.proofScene}`}
            aria-labelledby="story-proof-title"
            data-story-scene="proof"
          >
            <div ref={proofCopyRef} className={`${styles.copy} ${styles.fitCopy} ${styles.proofCopy}`} data-story-proof-copy>
              <p className={styles.fitKicker}>Evidence</p>
              <h2 id="story-proof-title">Proof, not claims</h2>
              <p className={styles.fitLead}>Every number links back to a repository you can open.</p>
            </div>
            <div ref={proofGridRef} className={styles.proofGrid} data-story-proof-grid>
              <article className={styles.proofCard} data-proof-card={0}>
                <span className={styles.proofKicker}>Education</span>
                <b>COMSATS</b>
                <p>BS Software Engineering, 2023–2027 · In progress.</p>
              </article>
              <article className={styles.proofCard} data-proof-card={1}>
                <span className={styles.proofKicker}>Internship</span>
                <b>CodeAlpha</b>
                <p>Flutter App Development Internship, July–August 2026.</p>
              </article>
              <article className={styles.proofCard} data-proof-card={2}>
                <span className={styles.proofKicker}>Public code</span>
                <b>GitHub</b>
                <p>Repositories, implementation notes and detailed case studies.</p>
                <a href="https://github.com/Anees040" target="_blank" rel="noopener noreferrer">Open GitHub</a>
              </article>
              <article className={`${styles.proofCard} ${styles.proofCredentialCard}`} data-proof-card={3}>
                <span className={styles.proofKicker}>Credentials</span>
                {credentials.filter(credential => credential.approved).length > 0 ? (
                  <div className={styles.proofCredentials}>
                    {credentials.filter(credential => credential.approved).map(credential => (
                      <div key={credential.id} className={styles.proofCredential}>
                        {credential.asset.kind === "image" ? (
                          <Image
                            src={credential.asset.src}
                            alt={credential.asset.alt}
                            width={credential.asset.width}
                            height={credential.asset.height}
                            sizes="120px"
                          />
                        ) : (
                          <a href={credential.asset.href}>{credential.asset.label}</a>
                        )}
                        <b>{credential.title}</b>
                        <p>{credential.issuer} · {credential.issueDate}{credential.expirationDate ? ` – ${credential.expirationDate}` : ""}</p>
                        {credential.description ? <p>{credential.description}</p> : null}
                        <a href={credential.verificationUrl} target="_blank" rel="noopener noreferrer">Verify credential</a>
                      </div>
                    ))}
                  </div>
                ) : (
                  <>
                    <b>Certificates</b>
                    <p>Credentials are being added. Professional certifications — coming soon.</p>
                  </>
                )}
              </article>
            </div>
          </section>
          <section
            ref={askSceneRef}
            className={`${styles.scene} ${styles.askScene}`}
            aria-labelledby="story-ask-title"
            data-story-scene="ask"
          >
            <div ref={askCopyRef} className={`${styles.copy} ${styles.fitCopy} ${styles.askCopy}`} data-story-ask-copy>
              <p className={styles.fitKicker}>Interactive assistant</p>
              <h2 id="story-ask-title">Ask Anees</h2>
              <p className={styles.fitLead}>A small assistant that answers from my real project notes.</p>
              <button type="button" className={styles.fitCta} data-ask-open>Open Ask Anees</button>
            </div>
            <div ref={askPanelRef} className={styles.askPanel} data-story-ask-panel>
              <div className={styles.askBubbleQuestion}>
                <span>You</span>
                <p ref={askQuestionRef}>{ASK_PREVIEWS[0].question}</p>
              </div>
              <div className={styles.askBubbleAnswer}>
                <span>Ask Anees</span>
                <p ref={askAnswerRef}>{ASK_PREVIEWS[0].answer}</p>
              </div>
              <div className={styles.askPreviews} role="group" aria-label="Example questions">
                {ASK_PREVIEWS.map((preview, index) => (
                  <button
                    key={preview.question}
                    type="button"
                    className={styles.askPreview}
                    data-ask-preview={index}
                    aria-pressed={index === 0 ? "true" : "false"}
                  >
                    {preview.question}
                  </button>
                ))}
              </div>
            </div>
          </section>
          <section
            ref={contactSceneRef}
            className={`${styles.scene} ${styles.contactScene}`}
            aria-labelledby="story-contact-title"
            data-story-scene="contact"
          >
            <div ref={contactCopyRef} className={`${styles.copy} ${styles.fitCopy} ${styles.contactCopy}`} data-story-contact-copy>
              <p className={styles.fitKicker}>Contact</p>
              <h2 id="story-contact-title">Let&apos;s build<br />something.</h2>
              <p className={styles.fitLead}>Open to Flutter, backend and QA roles.</p>
              <div className={styles.contactLinks}>
                <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
                <a href="https://github.com/Anees040" target="_blank" rel="noopener noreferrer">github.com/Anees040</a>
              </div>
            </div>
            <div ref={contactEnvelopeRef} className={styles.contactEnvelope} data-story-contact-envelope aria-label="Contact card">
              <div className={styles.contactBack} />
              <div ref={contactLetterRef} className={styles.contactLetter}>
                <b>Write to me</b>
                <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
                <div className={styles.contactLetterActions}>
                  <button type="button" data-copy-email>Copy email</button>
                  <a href="https://github.com/Anees040" target="_blank" rel="noopener noreferrer">GitHub</a>
                </div>
              </div>
              <div ref={contactFrontRef} className={styles.contactFront} />
              <div ref={contactFlapRef} className={styles.contactFlap} />
            </div>
          </section>
          <section
            ref={aboutSceneRef}
            className={`${styles.scene} ${styles.aboutScene}`}
            aria-labelledby="story-about-title"
            data-story-scene="about"
          >
            <div ref={aboutCopyRef} className={`${styles.copy} ${styles.aboutCopy}`} data-story-about-copy>
              <h2 id="story-about-title">About me</h2>
              <p>BS Software Engineering student at COMSATS. One developer who builds, serves and tests.</p>
              <div className={styles.aboutTabs} role="group" aria-label="Developer roles">
                {ABOUT_ROLES.map((role, index) => (
                  <button
                    key={role.title}
                    type="button"
                    className={styles.roleTab}
                    data-role-tab={index}
                    aria-pressed={index === 0 ? "true" : "false"}
                    aria-controls="story-role-card"
                  >
                    {role.title}
                  </button>
                ))}
              </div>
            </div>
            <div ref={aboutCardRef} className={styles.roleCard} id="story-role-card" data-story-role-card>
              <b ref={aboutRoleTitleRef}>{ABOUT_ROLES[0].title}</b>
              <p ref={aboutRoleDescriptionRef}>{ABOUT_ROLES[0].description}</p>
              <div ref={aboutRoleTagsRef} className={`${styles.tags} ${styles.roleTags}`}>
                {ABOUT_ROLES[0].tags.map(tag => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
            </div>
          </section>
        </div>
      </main>
    </>
  );
}
