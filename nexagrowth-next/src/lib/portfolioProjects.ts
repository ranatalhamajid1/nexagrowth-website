export type ProjectCategory =
  | "AI & Logistics Software"
  | "Cybersecurity & Web"
  | "Full-Stack Security"
  | "Education Systems"
  | "Personal Web Platform"
  | "AI Security Tooling";

export interface PortfolioProject {
  slug: string;
  name: string;
  category: ProjectCategory;
  filterGroup: "Web & Software" | "AI & Automation" | "Security & Systems";
  projectType:
    | "Internal Project"
    | "Concept Website"
    | "Academic Project"
    | "Educational Project"
    | "Founder Portfolio"
    | "Internal Prototype";
  shortDescription: string;
  verifiedOverview: string;
  technologies: string[];
  liveUrl: string | null;
  liveStatus: "live" | "paused" | "repo-only";
  liveStatusNote?: string;
  repoUrl?: string;
  imageWebp: string | null;
  imageAvif: string | null;
  imageWidth?: number;
  imageHeight?: number;
  imageAlt: string;
  hasCaseStudy: boolean;
  featuredOnHome: boolean;
  caseStudy?: {
    scope: string;
    architectureSummary: string;
    verifiedFeatures: string[];
    engineeringHighlights: string[];
    limitationsAndNotes: string[];
  };
}

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    slug: "spotter-ai-route-planner",
    name: "Spotter AI Route Planner",
    category: "AI & Logistics Software",
    filterGroup: "AI & Automation",
    projectType: "Internal Project",
    shortDescription:
      "Full-stack FMCSA Hours-of-Service route planning application with live route API fallback, automated 24-hour driver log sheet rendering, AI trip summaries, and interactive Leaflet map replay.",
    verifiedOverview:
      "Built as an independent full-stack logistics application combining a Django REST Framework backend with a React + Vite frontend. Enforces FMCSA 70-hour/8-day compliance rules, splits multi-day trips across midnight boundaries, renders downloadable Form 395 driver log grids, and includes an AI trip summary panel.",
    technologies: [
      "Django",
      "Django REST Framework",
      "React 18",
      "Vite",
      "Tailwind CSS",
      "Leaflet",
      "React Query",
      "Python",
    ],
    liveUrl: "https://spotter-ai-route-planner.vercel.app/",
    liveStatus: "live",
    repoUrl: "https://github.com/ranatalhamajid1/spotter-ai-route-planner",
    imageWebp: "/assets/portfolio/spotter-ai.webp",
    imageAvif: "/assets/portfolio/spotter-ai.avif",
    imageWidth: 1254,
    imageHeight: 1254,
    imageAlt:
      "Spotter AI Driver Route Planning and FMCSA HOS Compliance application preview showing dashboard, route map, and electronic logbook",
    hasCaseStudy: true,
    featuredOnHome: true,
    caseStudy: {
      scope:
        "Independent full-stack product build demonstrating complex regulatory workflow computation, geospatial routing, and interactive fleet UI.",
      architectureSummary:
        "Separated Django REST Framework backend (route engine, HOS simulation engine, serializers, and unit tests) paired with a React 18 + Vite client using React Query for route planning mutations and HTML5 Canvas for 24-hour FMCSA logbook rendering.",
      verifiedFeatures: [
        "FMCSA Hours-of-Service simulation engine (70h/8d rules and automatic multi-day midnight splitting)",
        "Resilient live routing fallback chain (OpenRouteService -> OSRM -> Geodesic estimation)",
        "Interactive Leaflet dark route map with animated stop progression and trip replay controls",
        "24-hour Driver Daily Log canvas grid with PNG/PDF print and export",
        "AI trip summary panel displaying fuel, efficiency, delay-risk, and carbon estimates",
        "Seamless dark and light interface modes",
      ],
      engineeringHighlights: [
        "15 backend unit tests documented in the repository covering HOS compliance calculations",
        "Clean API separation via POST /api/plan-route/ with Axios + React Query client state",
        "Deployed live frontend on Vercel with responsive dashboard layout",
      ],
      limitationsAndNotes: [
        "This is an independent internal engineering project built to demonstrate logistics and AI workflow architecture—not a commercial client deployment.",
        "Live routing depends on third-party map APIs with built-in fallback logic when rate limits apply.",
      ],
    },
  },
  {
    slug: "spectraops",
    name: "SpectraOps Cybersecurity Website",
    category: "Cybersecurity & Web",
    filterGroup: "Web & Software",
    projectType: "Concept Website",
    shortDescription:
      "Enterprise cybersecurity and AI infrastructure concept platform featuring a bold typographic frontend, interactive sections, and an Express-powered admin gateway.",
    verifiedOverview:
      "A concept cybersecurity SaaS website and modular administration gateway built with a Vite + React TypeScript frontend and an Express Node.js backend, including admin login routes, CRM pipeline views, and order/mail registry modules.",
    technologies: ["TypeScript", "React", "Vite", "Node.js", "Express", "CSS"],
    liveUrl: "https://spectraops-website.onrender.com/",
    liveStatus: "paused",
    liveStatusNote:
      "Render hosting service returned HTTP 503 (Service Suspended) during audit; source repository remains publicly accessible.",
    repoUrl: "https://github.com/ranatalhamajid1/Spectraops-website",
    imageWebp: "/assets/portfolio/spectraops.webp",
    imageAvif: "/assets/portfolio/spectraops.avif",
    imageWidth: 1440,
    imageHeight: 742,
    imageAlt:
      "SpectraOps cybersecurity and AI compliance concept website hero screen with high-contrast dark typography",
    hasCaseStudy: true,
    featuredOnHome: true,
    caseStudy: {
      scope:
        "Concept brand website and backend administration portal built to explore high-contrast security positioning and full-stack TypeScript/Express architecture.",
      architectureSummary:
        "Monorepo workspace pairing a Vite + React TypeScript frontend with a modular Node.js Express backend exposing health checks, admin authentication, and internal registry endpoints.",
      verifiedFeatures: [
        "High-contrast editorial hero and service presentation tailored for enterprise cybersecurity positioning",
        "Modular Express backend with dedicated API health monitoring (/api/health)",
        "Administrative gateway routes (/admin-login) covering logs, CRM pipeline, and registry management",
        "Concurrent development workflow and VPS/Nginx/PM2 deployment documentation",
      ],
      engineeringHighlights: [
        "TypeScript-first frontend structure with decoupled Express backend API layer",
        "Responsive full-viewport layout designed around stark typographic hierarchy",
      ],
      limitationsAndNotes: [
        "Concept project for a fictional cybersecurity brand (SpectraOps)—not an external client engagement.",
        "Live preview on Render is currently paused (HTTP 503); screenshot reflects the verified production build.",
      ],
    },
  },
  {
    slug: "secure-banking-lab",
    name: "Secure Banking Lab",
    category: "Full-Stack Security",
    filterGroup: "Security & Systems",
    projectType: "Educational Project",
    shortDescription:
      "Full-stack MERN educational banking platform demonstrating JWT + httpOnly cookies, TOTP two-factor authentication, ACID-style transfers, virtual cards, and Dockerized CI/CD.",
    verifiedOverview:
      "Explicitly built as an educational security engineering project (not a real bank). Implements MERN stack architecture with layered API hardening, bcrypt-hashed transfer PINs, idempotent transaction handling, SHA-256 receipt integrity hashing, and Playwright end-to-end testing.",
    technologies: [
      "React",
      "Vite",
      "Node.js",
      "Express",
      "MongoDB",
      "JWT",
      "TOTP 2FA",
      "Docker",
      "Playwright",
    ],
    liveUrl: "https://secure-banking-lab.onrender.com/",
    liveStatus: "paused",
    liveStatusNote:
      "Render hosting service returned HTTP 503 (Service Suspended) during audit; complete codebase and Postman collection are available on GitHub.",
    repoUrl: "https://github.com/ranatalhamajid1/secure-banking-lab",
    imageWebp: "/assets/portfolio/secure-banking-lab.webp",
    imageAvif: "/assets/portfolio/secure-banking-lab.avif",
    imageWidth: 1440,
    imageHeight: 960,
    imageAlt:
      "SecureBank educational MERN banking application preview showing dashboard, virtual cards, transaction history, and mobile layout",
    hasCaseStudy: true,
    featuredOnHome: true,
    caseStudy: {
      scope:
        "Educational full-stack security lab built to practice defensive web engineering, authentication hardening, and transactional integrity patterns.",
      architectureSummary:
        "MERN stack application (React + Vite client, Node.js + Express REST API, MongoDB persistence) packaged with Docker and automated GitHub Actions CI workflows.",
      verifiedFeatures: [
        "JWT authentication with refresh tokens stored in httpOnly cookies and TOTP Two-Factor Authentication",
        "Transfer PIN verification with bcrypt hashing and atomic/idempotent transfer flows",
        "Defensive middleware: NoSQL injection prevention, XSS sanitization, CORS, Helmet, HPP, and endpoint rate limiting",
        "SHA-256 receipt integrity hashing and virtual card management dashboards",
        "Automated testing setup including Playwright, Artillery, and Lighthouse checks in repository",
      ],
      engineeringHighlights: [
        "Security-first API design with documented Postman collection for endpoint verification",
        "Containerized deployment configuration via Docker alongside CI/CD workflow definitions",
      ],
      limitationsAndNotes: [
        "Educational demonstration project only—explicitly not a licensed or real banking service.",
        "The Render demo URL is currently suspended (HTTP 503); inspect the full implementation on GitHub.",
      ],
    },
  },
  {
    slug: "university-management-system",
    name: "University Management System",
    category: "Education Systems",
    filterGroup: "Web & Software",
    projectType: "Academic Project",
    shortDescription:
      "Department of Computer Science web portal showcasing degree programs, campus facilities, student feedback, and login/admin portal entry views.",
    verifiedOverview:
      "Academic web project built for a Computer Science department showcase (UET Taxila CS branding), presenting undergraduate and postgraduate programs, ICT labs, digital library, research center, and navigation into login and admin views.",
    technologies: ["HTML5", "CSS3", "JavaScript", "GitHub Pages"],
    liveUrl: "https://ranatalhamajid1.github.io/University-management-system/",
    liveStatus: "live",
    repoUrl: "https://github.com/ranatalhamajid1/University-management-system",
    imageWebp: "/assets/portfolio/ums.webp",
    imageAvif: "/assets/portfolio/ums.avif",
    imageWidth: 1440,
    imageHeight: 710,
    imageAlt:
      "University Management System web portal hero screen for the Department of Computer Science with navigation and Login/Admin buttons",
    hasCaseStudy: false,
    featuredOnHome: true,
  },
  {
    slug: "personal-portfolio",
    name: "Personal Portfolio — Rana Talha Majid",
    category: "Personal Web Platform",
    filterGroup: "Web & Software",
    projectType: "Founder Portfolio",
    shortDescription:
      "Live personal engineering and creative media portfolio for NexaGrowth founder Rana Muhammad Talha Majid, featuring career timeline, shipped work, technical writing, and skills index.",
    verifiedOverview:
      "Production personal web platform built with Next.js, React 19, TypeScript, and Tailwind CSS, documenting full-stack web engineering projects, security articles, AI-assisted video production workflows, and live GitHub activity.",
    technologies: ["Next.js", "React 19", "TypeScript", "Tailwind CSS"],
    liveUrl: "https://www.talhamajid.me/",
    liveStatus: "live",
    repoUrl: "https://github.com/ranatalhamajid1/Portfolio-Website-RMTM",
    imageWebp: null,
    imageAvif: null,
    imageAlt:
      "Architectural placeholder representing the live Next.js personal portfolio of founder Rana Muhammad Talha Majid at talhamajid.me",
    hasCaseStudy: false,
    featuredOnHome: true,
  },
  {
    slug: "ai-devsecops-security-hub",
    name: "AI DevSecOps Security Hub",
    category: "AI Security Tooling",
    filterGroup: "AI & Automation",
    projectType: "Internal Prototype",
    shortDescription:
      "Internal security dashboard prototype uniting static analysis concepts (Semgrep, Gitleaks, Trivy, OSV Scanner) with an AI remediation assistant interface.",
    verifiedOverview:
      "An internal TypeScript and Docker security hub prototype exploring automated repository scanning pipelines, vulnerability severity breakdowns, and AI-assisted fix explanations.",
    technologies: ["TypeScript", "CSS", "Docker", "DevSecOps"],
    liveUrl: null,
    liveStatus: "repo-only",
    liveStatusNote: "Repository-hosted internal prototype without a public live deployment.",
    repoUrl: "https://github.com/ranatalhamajid1/ai-devsecops-security-hub",
    imageWebp: "/assets/portfolio/ai-devsecops.webp",
    imageAvif: "/assets/portfolio/ai-devsecops.avif",
    imageWidth: 1440,
    imageHeight: 960,
    imageAlt:
      "AI DevSecOps Security Hub dashboard interface showing vulnerability breakdown, CI/CD pipeline stages, and AI Security Assistant panel",
    hasCaseStudy: false,
    featuredOnHome: false,
  },
];

export const HOME_PORTFOLIO_PROJECTS = PORTFOLIO_PROJECTS.filter((p) => p.featuredOnHome);

export function getProjectBySlug(slug: string): PortfolioProject | undefined {
  return PORTFOLIO_PROJECTS.find((p) => p.slug === slug);
}
