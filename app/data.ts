export const profile = {
  name: "Vishnu Vardhan Reddy Vonteddu",
  shortName: "Vishnu Vardhan Reddy",
  role: "Full Stack Developer",
  location: "Gurazala, Andhra Pradesh, India",
  email: "vishnuvonteddu@gmail.com",
  phone: "+91 9182467899",
  github: "https://github.com/vishnuvardhanreddyvontedd",
  linkedin: "https://www.linkedin.com/in/v-vishnu-vardhan-reddy",
  summary:
    "Full Stack Developer building reliable mobile and web products with Flutter, React, Next.js, Firebase, and Supabase. I turn product requirements into polished, production-ready experiences across the entire user journey.",
};

export const skillGroups = [
  {
    title: "Mobile & frontend",
    skills: ["Flutter", "Dart", "React", "Next.js", "TypeScript", "JavaScript", "HTML5", "CSS3", "Tailwind CSS"],
  },
  {
    title: "Backend & data",
    skills: ["Firebase", "Supabase", "Prisma ORM", "REST APIs", "PostgreSQL", "MySQL", "SQL"],
  },
  {
    title: "Engineering",
    skills: ["RBAC", "Session Auth", "Git & GitHub", "Responsive Design", "Testing & QA", "Chrome DevTools"],
  },
];

export const projects = [
  {
    title: "Campout",
    category: "Outdoor booking platform",
    description:
      "A complete campsite discovery and booking experience, from onboarding and location-aware search to QR ticketing and verified check-in.",
    stack: ["Flutter", "Firebase", "Supabase", "Maps API"],
    highlights: [
      "Prevented concurrent booking conflicts with Firestore transactions.",
      "Integrated geolocation and Maps API for campsite discovery and navigation.",
      "Built the end-to-end auth, booking, QR ticket, and check-in journey.",
    ],
    number: "01",
  },
  {
    title: "GateFlow",
    category: "Multi-tenant visitor & gate pass platform",
    description:
      "A role-aware visitor management system for colleges, hospitals, offices, and hotels with real-time approval workflows.",
    stack: ["Next.js", "Prisma", "Supabase", "PostgreSQL"],
    highlights: [
      "Created dynamic experiences for Admin, Staff, Student, and Security roles.",
      "Implemented SHA-256 session tokens and organization-scoped sign-up.",
      "Built Smart Pass approvals with status history and real-time updates.",
    ],
    number: "02",
  },
  {
    title: "TechTrack",
    category: "Gamified learning platform",
    description:
      "A structured learning app that makes technical progress visible through roadmaps, unlocked levels, XP, and badges.",
    stack: ["Flutter", "Dart", "Firebase"],
    highlights: [
      "Designed roadmap-based, level-unlocked learning journeys.",
      "Synced learner progress in real time with Firestore.",
      "Added XP and badge mechanics to reinforce consistent progress.",
    ],
    number: "03",
  },
  {
    title: "College Management System",
    category: "Full-stack academic operations platform",
    description:
      "A data-focused management system combining operational CRUD workflows with reporting and analytics.",
    stack: ["HTML", "CSS", "JavaScript", "MySQL", "Python", "Power BI"],
    highlights: [
      "Designed a normalized MySQL schema and core CRUD workflows.",
      "Used SQL and Python for data operations and processing.",
      "Created Power BI dashboards for actionable academic insights.",
    ],
    number: "04",
  },
];

export const experienceHighlights = [
  "Built authentication, onboarding, booking, and QR ticket workflows across four production products.",
  "Engineered multi-tenant role-based access for Admin, Staff, Student, and Security users.",
  "Implemented conflict-safe booking with Firestore transactions and real-time data synchronization.",
  "Delivered responsive interfaces from Figma using Flutter and React with Tailwind CSS.",
  "Owned systematic testing, regression QA, bug triage, and contributed to sprint planning.",
];
