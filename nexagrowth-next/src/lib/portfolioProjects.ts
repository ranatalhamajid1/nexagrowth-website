export interface PortfolioProject {
  slug: string;
  name: string;
  /** What kind of project it is, stated plainly. */
  projectType: string;
  verifiedOverview: string;
  technologies: string[];
  liveUrl: string | null;
  liveStatus: "live" | "paused" | "repo-only";
  repoUrl?: string;
  imageWebp: string | null;
  imageAvif: string | null;
  imageWidth?: number;
  imageHeight?: number;
  imageAlt: string;
  hasCaseStudy: boolean;
  caseStudy?: {
    scope: string;
    architectureSummary: string;
    verifiedFeatures: string[];
    engineeringHighlights: string[];
    limitationsAndNotes: string[];
  };
}

const shot = (file: string) => ({
  imageWebp: `/assets/portfolio/${file}.webp`,
  imageAvif: `/assets/portfolio/${file}.avif`,
  imageWidth: 1920,
  imageHeight: 1200,
});

const SLOW_START = "The demo runs on free hosting. If nobody has opened it for a while, the first visit can take up to a minute.";

/** Every fact here comes from the project's own code and README. Order is the order on /work. */
export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    slug: "unimate",
    name: "UniMate",
    projectType: "Our own product",
    verifiedOverview:
      "A student planner with a timetable, assignments, exams, grades, attendance, expenses and an AI study assistant, built with Next.js and PostgreSQL.",
    technologies: ["Next.js", "React 19", "TypeScript", "PostgreSQL", "Prisma", "Google Gemini"],
    liveUrl: "https://web-gamma-ten-40.vercel.app",
    liveStatus: "live",
    repoUrl: "https://github.com/ranatalhamajid1/unimate",
    ...shot("unimate"),
    imageAlt: "UniMate weekly timetable, with every course in its own colour from Monday to Friday",
    hasCaseStudy: true,
    caseStudy: {
      scope: "University life is spread over chat groups, paper timetables and spreadsheets. UniMate puts it behind one login.",
      architectureSummary:
        "One Next.js app holds the screens and the server code. Records live in PostgreSQL through Prisma, and each record belongs to one student.",
      verifiedFeatures: [
        "A weekly timetable where each course keeps its colour on every page",
        "Assignments and exams with due dates, countdowns and progress",
        "Grades, GPA and attendance, with the number of classes a student can still miss",
        "Expenses in rupees, by category and by month",
        "An AI study assistant that can see courses, exams and deadlines",
        "Light and dark themes",
      ],
      engineeringHighlights: [
        "The assistant reads the student's real records before it answers, so it does not have to guess a deadline",
        "Expenses are private and are never sent to the AI",
        "The number of AI questions is limited for each student",
      ],
      limitationsAndNotes: [
        "The student and the numbers in the picture are made up.",
        "The AI can still be wrong, and the app says so next to every answer box.",
      ],
    },
  },
  {
    slug: "secure-banking-lab",
    name: "SecureBank",
    projectType: "Demo bank, not a real one",
    verifiedOverview:
      "A demo bank with play money. Visitors can send real attack requests to its server and see how it answers. Built with React, Express and MongoDB.",
    technologies: ["React 19", "Vite", "Motion", "Node.js", "Express 5", "MongoDB"],
    liveUrl: "https://securebank-web-qvwd.onrender.com",
    liveStatus: "live",
    repoUrl: "https://github.com/ranatalhamajid1/secure-banking-lab",
    ...shot("securebank"),
    imageAlt: "SecureBank front page: a demo bank you are welcome to attack, with four attacks to try and a banknote pattern",
    hasCaseStudy: true,
    caseStudy: {
      scope: "We wanted to practise the parts of a bank that hurt most when they fail: stolen logins and money that moves twice.",
      architectureSummary:
        "A React site talks to an Express server, with accounts and transfers in MongoDB. The banknote patterns are drawn in the browser on a plain canvas.",
      verifiedFeatures: [
        "Four attacks on the front page that go to the site's own server",
        "Transfers with a PIN, a receipt and an entry in the audit log",
        "Optional two-step login with an authenticator app",
        "Virtual cards that can be created, frozen and shown for 20 seconds",
        "An admin view of accounts, transfers, cards and the audit log",
      ],
      engineeringHighlights: [
        "Both halves of a transfer are saved together or not at all",
        "Every transfer has its own ID, so pressing Send twice moves the money once",
        "Each receipt's pattern is drawn from its own hash, so a changed receipt looks different",
      ],
      limitationsAndNotes: ["This is a demo. It holds no real money and is not a licensed bank.", SLOW_START],
    },
  },
  {
    slug: "ai-devsecops-security-hub",
    name: "AI DevSecOps Security Hub",
    projectType: "Our own security tool",
    verifiedOverview:
      "Scans a public GitHub or GitLab repo for leaked keys, packages with known holes, unsafe code and weak pipelines, and explains how to fix each one.",
    technologies: ["React", "TypeScript", "Framer Motion", "Node.js", "Express 5", "SQLite", "OSV.dev"],
    liveUrl: "https://security-hub-tqy6.onrender.com",
    liveStatus: "live",
    repoUrl: "https://github.com/ranatalhamajid1/ai-devsecops-security-hub",
    ...shot("security-hub"),
    imageAlt: "Security Hub front page: a repo drawn as a suitcase going through an airport X-ray, next to a box for a repo address",
    hasCaseStudy: true,
    caseStudy: {
      scope: "Security reports are long lists that few people read. This one draws a repo as a suitcase in an airport X-ray and puts a red frame round each problem.",
      architectureSummary:
        "React and canvas draw the suitcase. A TypeScript server downloads the repo, reads it in memory and runs each scan in a thread of its own, with a time limit.",
      verifiedFeatures: [
        "Finds keys and passwords left in the code",
        "Looks up package versions in the OSV.dev list of known holes",
        "Checks JavaScript, TypeScript, Python and PHP for unsafe code",
        "Checks GitHub Actions, Dockerfiles and Compose files",
        "Shows what is new and what is gone since the last scan",
        "Also runs from the command line and in GitHub Actions",
      ],
      engineeringHighlights: [
        "Code from a repo is never run and never written to disk",
        "Keys are masked before a result is saved",
        "A check that could not run is shown as not checked, never as clear",
      ],
      limitationsAndNotes: [
        "It reads the newest version of each file, so a key deleted in an earlier commit is not found.",
        "AI only explains a finding in other words, and only when it is switched on. It never decides what counts as a problem.",
        SLOW_START,
      ],
    },
  },
  {
    slug: "garageflow",
    name: "GarageFlow",
    projectType: "Workshop app, shown with sample data",
    verifiedOverview:
      "Runs a car and motorcycle workshop: online booking, job cards, spare parts, invoices and payments in rupees, in English and Urdu.",
    technologies: ["React 19", "TypeScript", "Vite", "Node.js", "Express 5", "SQLite"],
    liveUrl: "https://al-wahab-workshop.onrender.com/workshop",
    liveStatus: "live",
    repoUrl: "https://github.com/ranatalhamajid1/garageflow-al-wahab",
    ...shot("garageflow"),
    imageAlt: "Customer page of GarageFlow: pick what your car is doing and a drawn four-cylinder engine shows the fault",
    hasCaseStudy: true,
    caseStudy: {
      scope: "Many repair workshops run on a paper register and WhatsApp. GarageFlow puts bookings, repairs, parts and bills in one place.",
      architectureSummary:
        "A React site and an Express server, both in TypeScript, with SQLite for the records. Customers and staff use the same app through different pages.",
      verifiedFeatures: [
        "A customer page with a working engine drawing: pick a fault, see it, and book a visit",
        "Job cards that move through seven stages, from booked to delivered",
        "A private link where the customer approves the price before work starts",
        "Spare parts that leave the stock list as they are used, with low-stock warnings",
        "Invoices, payments and reports in Pakistani rupees",
        "Four staff roles, each with its own rights",
      ],
      engineeringHighlights: [
        "Prices are stored as whole paisa, so totals never drift by a rounding error",
        "Stock cannot go below zero",
        "One mechanic cannot be booked twice for the same time",
      ],
      limitationsAndNotes: [
        "The live version is a preview. Its customers and jobs are made up, and bookings made there do not reach the workshop.",
        SLOW_START,
      ],
    },
  },
  {
    slug: "docly",
    name: "Docly",
    projectType: "Our own writing app",
    verifiedOverview:
      "Two or more people write on the same page at the same time, each in their own colour, and can replay how the page was written.",
    technologies: ["React 19", "Vite", "Tiptap", "Yjs", "Node.js", "Express", "SQLite"],
    liveUrl: "https://docly-sable.vercel.app",
    liveStatus: "live",
    repoUrl: "https://github.com/ranatalhamajid1/docly",
    ...shot("docly"),
    imageAlt: "Docly replaying a page written by two people, one in blue and one in red, with a time slider below",
    hasCaseStudy: true,
    caseStudy: {
      scope: "Docly began as a take-home assignment for a small document editor. We rebuilt it around one idea: see who wrote what, and lose nothing.",
      architectureSummary:
        "Each page is a Yjs document. The browser sends small changes over a live connection, and the server keeps every change with its writer and its time.",
      verifiedFeatures: [
        "Everyone's cursor and words appear as they type",
        "Replay a page, watch it being written and go back to any version",
        "Share by link, to edit or only to read, and turn the link off again",
        "Start as a guest and sign up later with the same pages",
        "Open text and Markdown files, and save as Markdown",
      ],
      engineeringHighlights: [
        "Two people can type in the same sentence without overwriting each other",
        "Work done offline is merged when the connection returns",
        "The server checks every change, so someone who may only read cannot edit",
      ],
      limitationsAndNotes: [
        "There is no password reset yet, because the server does not send email.",
        "The demo server is on free hosting. It forgets its pages when it restarts, and the first visit can take up to a minute.",
      ],
    },
  },
  {
    slug: "spectraops",
    name: "SpectraOps",
    projectType: "Practice project",
    verifiedOverview:
      "A security company website whose home page is a lock cut open. Enter a domain and it runs 15 real checks. It also has 20 small security tools and a staff area.",
    technologies: ["React 19", "TypeScript", "Vite", "Framer Motion", "Node.js", "Express", "SQLite"],
    liveUrl: "https://spectraops-website-sj5t.onrender.com",
    liveStatus: "live",
    repoUrl: "https://github.com/ranatalhamajid1/Spectraops-website",
    ...shot("spectraops"),
    imageAlt: "SpectraOps front page: your website is a lock, are its pins missing, above a row of lock pins and a domain box",
    hasCaseStudy: true,
    caseStudy: {
      scope: "Most security websites only talk about security. This one checks the visitor's own site first and shows what is missing.",
      architectureSummary:
        "A React site with hand-written styles, and an Express server that runs the checks and keeps enquiries, orders and articles in SQLite.",
      verifiedFeatures: [
        "15 checks on any domain, from its certificate to its email protection",
        "20 small tools for sites, domains, emails and passwords",
        "Forms for enquiries, orders and job applications",
        "A staff area with roles and two-step sign-in",
      ],
      engineeringHighlights: [
        "The tools refuse private and local addresses, so they cannot be turned against the server",
        "What a visitor types into a tool is not stored",
        "Six of the tools run in the browser alone",
      ],
      limitationsAndNotes: ["Four of the tools need a key for an outside data source. Without one, the tool says it is switched off.", SLOW_START],
    },
  },
];

export function getProjectBySlug(slug: string): PortfolioProject | undefined {
  return PORTFOLIO_PROJECTS.find((p) => p.slug === slug);
}
