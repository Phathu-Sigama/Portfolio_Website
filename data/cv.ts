/**
 * Single source of truth for all CV content.
 * Both the desktop (Phathu OS 9) and mobile (Phathu Mobile) interfaces read from this file.
 * Everything here is taken from Phathu_Sigama_CV_2026.pdf — do not add details that are not on the CV.
 */

export type SectionId =
  | "profile"
  | "education"
  | "projects"
  | "experience"
  | "skills"
  | "certifications"
  | "contact";

export interface Section {
  id: SectionId;
  label: string;
  /** Short description used for accessible names and list views. */
  summary: string;
}

export interface Identity {
  name: string;
  title: string;
  degree: string;
  location: string;
  /** Where I am now in my studies, shown under the degree. */
  status: string;
}

export interface EducationEntry {
  qualification: string;
  institution: string;
  status: string;
  /** Distinction or award, shown in bold under the institution. */
  achievement?: string;
  /** Extra line, such as a conferral date. */
  note?: string;
  subjects?: string[];
}

export interface ExperienceEntry {
  role: string;
  organisation: string;
  period?: string;
  highlights: string[];
}

export interface ProjectEntry {
  name: string;
  tagline?: string;
  status?: string;
  context?: string;
  /** Result or award, shown in bold under the context line. */
  achievement?: string;
  link?: { label: string; href: string };
  stack: string[];
  highlights: string[];
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface Certification {
  name: string;
  issuer: string;
  year: string;
}

export interface Contact {
  email: string;
  phone: string;
  phoneHref: string;
  location: string;
  /** Full profile URL; set to null to show the "not linked yet" state instead. */
  github: string | null;
  /** Full profile URL; null shows the "not linked yet" state. */
  linkedin: string | null;
  cvFile: string;
  cvFileName: string;
}

export interface CV {
  identity: Identity;
  profile: string[];
  education: EducationEntry[];
  experience: ExperienceEntry[];
  projects: ProjectEntry[];
  skills: SkillGroup[];
  certifications: Certification[];
  references: string;
  contact: Contact;
}

export const sections: Section[] = [
  { id: "profile", label: "Profile", summary: "Who I am and what I am looking for" },
  { id: "education", label: "Education", summary: "Degrees and schooling" },
  { id: "projects", label: "Projects", summary: "Technical and business projects" },
  { id: "experience", label: "Experience", summary: "Tutoring, internship and volunteer work" },
  { id: "skills", label: "Skills", summary: "Languages, frameworks and tools" },
  { id: "certifications", label: "Certifications", summary: "Certificates and courses" },
  { id: "contact", label: "Contact", summary: "Email, phone and CV download" },
];

export const cv: CV = {
  identity: {
    name: "Phathu Sigama",
    title: "Software Developer",
    degree: "BCom Information Systems",
    location: "Cape Town, South Africa",
    status: "Starting Honours in Information Systems in 2027",
  },

  profile: [
    "I completed my BCom at the University of Cape Town with distinction in Information Systems. I’ll begin my Honours in Information Systems at UCT in 2027.",
    "I built the backend for HiveMind, the top-ranked final-year project in my cohort, and develop APIs for Touchline, a football data platform. I’m seeking a software development internship where I can contribute to a team building and maintaining production systems.",
  ],

  education: [
    {
      qualification: "Honours in Information Systems",
      institution: "University of Cape Town",
      status: "Starting in 2027",
    },
    {
      qualification: "Bachelor of Commerce in Information Systems",
      institution: "University of Cape Town",
      status: "Requirements completed in 2026",
      achievement: "Distinction in Information Systems",
      note: "Conferral on 20 March 2027",
    },
    {
      qualification: "National Senior Certificate",
      institution: "Crawford International Ruimsig",
      status: "2023",
      subjects: [
        "Information Technology",
        "Computer Applications Technology",
        "Mathematics",
        "Accounting",
        "Business Studies",
      ],
    },
  ],

  experience: [
    {
      role: "Information Systems Tutor",
      organisation: "University of Cape Town",
      period: "Feb 2025 – Jun 2026",
      highlights: [
        "Led weekly tutorials for first-year Information Systems students (INF1002F/S), covering systems analysis, Excel and Python.",
        "Ran consultations to help students work through practical assignments and strengthen their understanding of course concepts.",
      ],
    },
    {
      role: "Information Systems Intern",
      organisation: "DotBlack",
      period: "One-month vacation internship",
      highlights: [
        "Joined client discovery meetings and helped translate business requirements into implementation plans.",
        "Analysed the Symbility API documentation to understand how client systems could exchange data with the platform.",
        "Worked with consultants on enterprise software integration and deployment, including REST APIs and technical documentation.",
      ],
    },
    {
      role: "Information Systems Volunteer",
      organisation: "She Is Power (non-profit organisation)",
      highlights: [
        "Introduced Yoco to digitise payment collection and worked with staff to redesign how they recorded and reconciled payments.",
        "Identified gaps in the manual process with stakeholders and developed a consistent way to track payments for financial administration.",
      ],
    },
  ],

  projects: [
    {
      name: "HiveMind",
      tagline: "Smart Beehive Monitoring",
      status: "2026",
      context: "Software Developer · University of Cape Town",
      achievement: "1st place among final-year project teams · Team 16 scored 86.27%",
      link: { label: "www.beehivemind.co.za", href: "https://www.beehivemind.co.za" },
      stack: [
        "Python",
        "FastAPI",
        "CouchDB",
        "MQTT",
        "HTTP",
        "ESP32",
        "C++",
        "JavaScript",
        "HTML",
        "CSS",
        "JWT",
        "bcrypt",
        "Home Assistant",
        "Telegram",
        "GitHub Actions",
        "Docker",
      ],
      highlights: [
        "Built a monitoring dashboard that displays live readings from ESP32-connected beehive sensors. The devices send data over MQTT and HTTP.",
        "Developed a FastAPI backend that validates sensor readings, flags duplicates and stores data in CouchDB. Implemented authentication using JWT and bcrypt.",
        "Added device onboarding, health checks, alerts and reports. Integrated Home Assistant and Telegram and automated deployment with GitHub Actions.",
      ],
    },
    {
      name: "Touchline",
      tagline: "Football Data Platform",
      context: "Backend Developer",
      link: { label: "www.touchlinesa.co.za", href: "https://www.touchlinesa.co.za" },
      stack: [
        "Python",
        "FastAPI",
        "SQLAlchemy",
        "PostgreSQL",
        "Supabase",
        "Sportmonks API",
        "APScheduler",
        "HTTPX",
        "Flyway",
        "Docker",
      ],
      highlights: [
        "Designed PostgreSQL tables and SQLAlchemy models for match and player statistics and contributed to the platform’s FastAPI backend.",
        "Integrated the Sportmonks API and scheduled synchronisation jobs with APScheduler to keep football statistics up to date.",
      ],
    },
    {
      name: "SANPC",
      tagline: "Credit Customer Onboarding",
      context: "Business Process Improvement Project · SANPC (SFF)",
      stack: ["Tableau", "IGOE process scoping"],
      highlights: [
        "Worked in a team of five to map the steps from customer onboarding to credit approval and identify where applications stalled.",
        "Used the IGOE framework to define the process and built Tableau prototypes to track delays, document exceptions and onboarding performance.",
        "Recommended changes to clarify responsibilities, shorten turnaround times and strengthen credit controls.",
      ],
    },
  ],

  skills: [
    { category: "Languages", items: ["Python", "C#", "SQL", "JavaScript", "HTML", "CSS", "C++ (beginner)"] },
    { category: "Frameworks & APIs", items: ["FastAPI", "ASP.NET", "REST APIs", "HTTPX", "APScheduler"] },
    { category: "Data & Storage", items: ["PostgreSQL", "Supabase", "SQLAlchemy", "CouchDB", "Flyway"] },
    { category: "IoT & Integrations", items: ["ESP32", "MQTT", "Home Assistant", "Telegram", "Sportmonks API"] },
    { category: "Security", items: ["JWT", "bcrypt"] },
    { category: "Development Tools", items: ["Git", "GitHub", "GitHub Actions", "Docker"] },
    {
      category: "Business Analysis",
      items: ["Requirements analysis", "Process redesign", "IGOE", "Tableau", "Excel"],
    },
  ],

  // The CV lists no certifications. Leave empty until real ones exist — the UI shows an honest empty state.
  certifications: [],

  references: "Available on request.",

  contact: {
    email: "phathu.sigama23@gmail.com",
    phone: "071 742 6112",
    phoneHref: "tel:+27717426112",
    location: "Cape Town, South Africa",
    github: "https://github.com/Phathu-Sigama",
    linkedin: "https://www.linkedin.com/in/phathu-sigama-805b82432/",
    cvFile: "/Phathu_Sigama_CV_2026.pdf",
    cvFileName: "Phathu_Sigama_CV_2026.pdf",
  },
};

export function isSectionId(value: string): value is SectionId {
  return sections.some((s) => s.id === value);
}

/** A run of text, optionally bold or linked. */
export type RichText = string | { text: string; href?: string; strong?: boolean };

/** "About Phathu OS" copy, shown in the desktop About window and the mobile Settings app. */
export const about: RichText[][] = [
  [
    { text: "Phathu OS", strong: true },
    " is a responsive CV portfolio inspired by classic Mac OS interfaces, early iPhone home screens and experimental websites such as ",
    { text: "NRTHVIEW", href: "https://nrthview.com/" },
    ", ",
    { text: "Henry Heffernan", href: "https://henryheffernan.com/" },
    " and ",
    { text: "AWGE", href: "https://www.awge.com/" },
    ". ",
    { text: "asiagawron.com", href: "https://asiagawron.com/" },
    " is a huge style inspiration.",
  ],
  [
    "The retro direction reflects my love for old-school technology and physical media. I’m passionate about ",
    { text: "film photography", href: "https://www.instagram.com/by.phathu" },
    " and enjoy collecting vinyl records, so I wanted the website to carry the same sense of character, nostalgia and tactility.",
  ],
  [
    "The interface was shaped using the ",
    {
      text: "Mac OS 9 Figma UI Kit",
      href: "https://www.figma.com/design/iYbV41iKFzK2ApTA8LxAr4/Mac-OS-9--UI-Kit--Community-",
    },
    " as a visual reference, then reimagined through ",
    { text: "my own Figma mockups", href: "https://www.figma.com/design/4vrjRerrCB0YNkmhGDgQkv" },
    " with custom Phathu OS branding and components. Each icon opens a section of my CV, transforming a traditional portfolio into an interactive desktop and mobile experience. AI was used throughout the design and development process to explore concepts, generate visual directions and assist in building the final website.",
  ],
];

export interface SocialLink {
  id: "linkedin" | "github";
  label: string;
  href: string | null;
}

/** Shown in the "Social Media" window (desktop) and app (mobile). */
export const socials: SocialLink[] = [
  { id: "linkedin", label: "LinkedIn", href: cv.contact.linkedin },
  { id: "github", label: "GitHub", href: cv.contact.github },
];
