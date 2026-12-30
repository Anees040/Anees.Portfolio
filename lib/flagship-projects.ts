import type { ProjectSlug, StoryImage } from "./case-studies";

export type FlagshipProject = {
  slug: ProjectSlug;
  name: string;
  kind: string;
  ownership: string;
  description: string;
  status: string;
  statusDetail: string;
  technologies: readonly string[];
  highlights: readonly string[];
  images: readonly StoryImage[];
  conceptualVisual?: "sportlynk";
  caseStudyHref: string;
};

// Homepage scenes are deliberately shorter than the full case studies. Every
// number and ownership statement below is grounded in the owner brief and CV.
export const flagshipProjects: readonly FlagshipProject[] = [
  {
    slug: "sportlynk",
    name: "SportLynk",
    kind: "Sports venue booking & competition platform",
    ownership: "Team final-year project · team of two",
    description: "A venue booking and competition platform for players, teams and venue owners: discover grounds, hold slots, pay, compete and coordinate the game in one place.",
    status: "In development · Private repository",
    statusDetail: "CV documents a 95-screen Flutter app and 306 endpoint declarations. Not launched.",
    technologies: ["Flutter", "Node.js / Express", "PostgreSQL", "Socket.IO", "FastAPI"],
    highlights: [
      "Booking safety uses expiring holds, row locks and idempotency, so simultaneous requests produce one accepted reservation and one conflict.",
      "The shared stack spans a Flutter client, Node.js/Express API and PostgreSQL data model, with Socket.IO carrying real-time chat and notifications.",
      "Four FastAPI ML services support pricing, sentiment, intent and venue recommendations.",
    ],
    images: [
      {
        src: "/projects/sportlynk/mobile-home.webp",
        width: 702,
        height: 1600,
        alt: "SportLynk mobile home screen with venue booking, opponent search, tournaments and team ranking shortcuts.",
        caption: "Mobile app \u00b7 Home",
      },
      {
        src: "/projects/sportlynk/mobile-venue-booking.webp",
        width: 702,
        height: 1600,
        alt: "SportLynk mobile venue details and booking screen with slot-based pricing, date selection and available slots.",
        caption: "Mobile app \u00b7 Venue booking",
      },
      {
        src: "/projects/sportlynk/web-owner-slot-calendar.webp",
        width: 1600,
        height: 833,
        alt: "SportLynk venue-owner web dashboard showing the slot calendar, availability filters and booking controls.",
        caption: "Web dashboard \u00b7 Slot calendar",
      },
    ],
    conceptualVisual: "sportlynk",
    caseStudyHref: "/work/sportlynk",
  },
  {
    slug: "fitpilot",
    name: "FitPilot",
    kind: "Offline-first fitness & AI coaching app",
    ownership: "Solo project",
    description: "A fitness and AI coaching app that keeps food logging, burn planning and workouts useful offline, then synchronizes safely when a connection returns.",
    status: "Core features built · Public repository",
    statusDetail: "CV documents 34 screens and 500+ automated tests across 65 files.",
    technologies: ["Flutter", "Riverpod", "SQLite", "Supabase", "Gemini"],
    highlights: [
      "SQLite records, multi-version migrations and a durable sync queue with retry backoff and guest-to-account merge.",
      "Supabase row-level security and a server-side Node.js/Express AI proxy keep provider keys and quotas off the client.",
      "500+ automated tests across 65 test files, with GitHub Actions running flutter analyze and flutter test.",
    ],
    images: [
      { src: "/projects/fitpilot-today.jpg", width: 1080, height: 2460, alt: "FitPilot’s Today screen showing food logging, a calorie range, and activity planning.", caption: "Today" },
      { src: "/projects/stories/fitpilot-log.webp", width: 600, height: 1367, alt: "FitPilot food logging screen with catalog entries and search.", caption: "Food log" },
      { src: "/projects/stories/fitpilot-plan.webp", width: 600, height: 1367, alt: "FitPilot activity plan with exercise options and estimated minutes.", caption: "Activity plan" },
    ],
    caseStudyHref: "/work/fitpilot",
  },
  {
    slug: "sukoon",
    name: "Sukoon",
    kind: "Offline-first Android prayer companion",
    ownership: "Solo project",
    description: "A private prayer companion for 100 Pakistani cities, with local prayer times, automatic silent mode, tracking and Qibla direction — built to work without a connection.",
    status: "Completed project · Public repository",
    statusDetail: "CV documents 197 automated tests and no analyzer issues; the repository contains 18 Dart test files.",
    technologies: ["Flutter", "Dart", "Kotlin", "SQLite", "Android SDK"],
    highlights: [
      "Flutter prepares a versioned schedule; Kotlin alarms and receivers own timed Android behavior even when the app is closed.",
      "Automatic silence restores the previous interruption state, with permissions and reboot or timezone changes treated as platform responsibilities.",
      "English and Urdu/RTL support, with 197 automated tests documented in the CV and zero analyzer issues.",
    ],
    images: [
      { src: "/projects/sukoon-home.jpeg", width: 702, height: 1600, alt: "Sukoon’s home screen with the next prayer, daily prayer times, and automatic silent-mode controls.", caption: "Home" },
      { src: "/projects/stories/sukoon-tracker.webp", width: 600, height: 1368, alt: "Sukoon prayer tracker with daily tracking and a calendar.", caption: "Tracker" },
      { src: "/projects/stories/sukoon-qibla.webp", width: 600, height: 1368, alt: "Sukoon Qibla direction screen with a compass.", caption: "Qibla" },
    ],
    caseStudyHref: "/work/sukoon",
  },
  {
    slug: "eduverse",
    name: "EduVerse",
    kind: "Cross-platform learning management system",
    ownership: "Solo semester project",
    description: "A learning platform connecting Student, Teacher and Admin experiences around shared courses, assessments and progress records.",
    status: "Semester project · Public repository",
    statusDetail: "CV documents six platforms, 54 screens, 38 services, an 11-module admin console and 89 fixed defects.",
    technologies: ["Flutter", "Firebase Auth", "Realtime Database", "Cloud Functions", "Node.js"],
    highlights: [
      "Six platforms and 54 screens, supported by 38 services and an 11-module admin console.",
      "Firebase Auth and Realtime Database with 568 lines of security rules, six Cloud Functions and a Node.js email service.",
      "89 defects fixed across web, lifecycle and scoring logic during the semester build.",
    ],
    images: [
      { src: "/projects/eduverse-home.png", width: 390, height: 865, alt: "EduVerse’s student dashboard with course discovery, learning activity, and enrolled courses.", caption: "Student" },
      { src: "/projects/stories/eduverse-teacher.webp", width: 395, height: 869, alt: "EduVerse teacher dashboard with teaching tools.", caption: "Teacher" },
      { src: "/projects/stories/eduverse-admin.webp", width: 385, height: 865, alt: "EduVerse administrative dashboard with platform summaries.", caption: "Admin" },
    ],
    caseStudyHref: "/work/eduverse",
  },
] as const;
