export interface ServiceItem {
  id: string;
  slug: string;
  href: string;
  number: string;
  priorityTag?: string;
  title: string;
  shortTitle: string;
  summary: string;
  description: string;
  capabilities: string[];
  benefits: string[];
  ctaLabel: string;
  image: string;
  imageAvif: string;
  imageAlt: string;
}

export interface IndustryItem {
  id: string;
  name: string;
  summary: string;
  focusAreas: string[];
  typicalSystems: string[];
}

export interface WhyPillar {
  title: string;
  description: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  summary: string;
  details: string;
}

export interface ProjectConcept {
  id: string;
  title: string;
  category:
    | "Web Development"
    | "E-commerce Solutions"
    | "AI Automation"
    | "Digital Marketing & Creative";
  badge: "Sample Project Concept";
  summary: string;
  architecturalScope: string;
  deliverables: string[];
  technologies: string[];
  image: string;
  imageAlt: string;
}

export const SITE_CONFIG = {
  brand: {
    name: "NexaGrowth",
    positioning: "AI, Technology & Digital Growth Agency",
    coreMessage: "We Build Digital Experiences That Drive Growth.",
    supportingText:
      "NexaGrowth is a digital agency based in Pakistan. It builds websites, online stores, custom software and AI workflows, improves SEO, and makes launch films through its NexaMotion studio.",
    domain: "https://www.nexagrowth.xyz",
    baseNote: "Pakistan-based digital technology partner delivering remotely worldwide",
    regions: ["United States", "United Kingdom", "Canada", "Pakistan"],
    regionsShort: ["USA", "UK", "Canada", "Pakistan"],
    regionsLong: "United States, United Kingdom, Canada, and Pakistan",
  },
  founder: {
    name: "Rana Muhammad Talha Majid",
    shortName: "Rana Talha Majid",
    role: "Founder & Principal Systems Developer",
    photo: "/founder-talha.jpg",
    linkedin: "https://linkedin.com/in/rana-muhammad-talha-majid-25233228b",
    website: "https://www.talhamajid.me/",
  },
  contact: {
    website: {
      label: "www.nexagrowth.xyz",
      href: "https://www.nexagrowth.xyz/",
      configured: true,
    },
    email: {
      label: "rtmajid.business@gmail.com",
      href: "mailto:rtmajid.business@gmail.com",
      configured: true,
    },
    whatsapp: {
      label: "+92 339 0061165",
      href: "https://wa.me/923390061165",
      configured: true,
    },
    linkedin: {
      label: "LinkedIn",
      href: "https://www.linkedin.com/company/112776796/",
      companyHref: "https://www.linkedin.com/company/112776796/",
      founderHref: "https://linkedin.com/in/rana-muhammad-talha-majid-25233228b",
      configured: true,
    },
    instagram: {
      label: "Instagram",
      handle: "@nexa_growthagency",
      href: "https://www.instagram.com/nexa_growthagency/",
      placeholder: "",
      configured: true,
    },
    facebook: {
      label: "Facebook",
      href: "https://www.facebook.com/share/1CTV6SufHQ/",
      configured: true,
    },
  },
  navigation: [
    { label: "Home", href: "/", key: "home" },
    { label: "Services", href: "/services", key: "services" },
    { label: "Industries", href: "/industries", key: "industries" },
    { label: "Work", href: "/work", key: "work" },
    { label: "About", href: "/about", key: "about" },
    { label: "Contact", href: "/contact", key: "contact" },
  ] as const,
};

export const SERVICES: ServiceItem[] = [
  {
    id: "ai-automation",
    slug: "ai-automation",
    href: "/services/ai-automation",
    number: "01",
    priorityTag: "Flagship Practice",
    title: "AI Automation & AI Agents",
    shortTitle: "AI Automation",
    summary:
      "Practical AI agents and workflow automation systems that connect your business tools, handle repetitive operations, and keep human oversight in control.",
    description:
      "We scope, architect, and build AI-powered workflows, custom conversational and knowledge agents, document processing pipelines, and API integrations designed around measurable operational bottlenecks.",
    capabilities: [
      "AI workflow & process automation",
      "Custom AI agents & RAG assistants",
      "Lead qualification & CRM routing",
      "Document & API system integration",
    ],
    benefits: [
      "Human-in-the-loop approvals, access controls, and clear fallback behavior",
      "Connects with your existing web apps, databases, and operational tools",
      "Scoped around practical business workflows with transparent cost controls",
    ],
    ctaLabel: "Discuss AI Automation",
    image: "/assets/services/ai-automation.webp",
    imageAvif: "/assets/services/ai-automation.avif",
    imageAlt:
      "Architectural glass conduit visualization representing structured AI workflow automation and agent orchestration",
  },
  {
    id: "web-development",
    slug: "web-development",
    href: "/services/web-development",
    number: "02",
    title: "Web & Software Development",
    shortTitle: "Web & Software",
    summary:
      "Fast, maintainable Next.js websites, custom React applications, internal dashboards, and full-stack business software built for long-term ownership.",
    description:
      "We engineer modern web platforms, SaaS foundations, REST APIs, and database-backed management systems with semantic markup, responsive architecture, and security-first development practices.",
    capabilities: [
      "Next.js & React business websites",
      "Custom web applications & SaaS",
      "Internal dashboards & REST APIs",
      "Performance & architecture redesigns",
    ],
    benefits: [
      "Clean TypeScript, React, Node.js, and Python/Django engineering foundations",
      "Accessible, responsive layouts built for fast loading across devices",
      "Technical SEO structure and maintainable component architecture",
    ],
    ctaLabel: "Discuss a Web Project",
    image: "/assets/services/web-development.webp",
    imageAvif: "/assets/services/web-development.avif",
    imageAlt:
      "Editorial preview of a custom B2B web platform and software interface",
  },
  {
    id: "ecommerce-solutions",
    slug: "ecommerce-solutions",
    href: "/services/ecommerce",
    number: "03",
    title: "E-commerce & Shopify",
    shortTitle: "E-commerce",
    summary:
      "Online storefronts and Shopify experiences structured to streamline product discovery, reduce mobile checkout friction, and support growing catalogs.",
    description:
      "Whether launching a custom Shopify storefront or refining an existing e-commerce experience, we focus on intuitive navigation, clean product pages, storefront speed, and reliable integrations.",
    capabilities: [
      "Shopify storefront development",
      "Storefront customization & UX",
      "Product discovery & checkout flow",
      "Performance & catalog optimization",
    ],
    benefits: [
      "Clear mobile-first shopping journeys from collection browsing to checkout",
      "Maintainable themes tailored to your catalog and merchandising workflow",
      "Structured product metadata and clean analytics foundations",
    ],
    ctaLabel: "Plan Your Storefront",
    image: "/assets/services/ecommerce-solutions.webp",
    imageAvif: "/assets/services/ecommerce-solutions.avif",
    imageAlt:
      "Architectural studio still life illustrating modern storefront layout and product experience design",
  },
  {
    id: "digital-marketing",
    slug: "digital-marketing",
    href: "/services/seo-digital-marketing",
    number: "04",
    title: "SEO & Digital Marketing",
    shortTitle: "SEO & Marketing",
    summary:
      "Technical SEO foundations, search-intent content architecture, local visibility, and disciplined digital strategy focused on qualified demand.",
    description:
      "Rather than promising guaranteed rankings, we build durable technical SEO health, structured topic clusters, on-page clarity, and accountable channel strategies aligned with real buyer intent.",
    capabilities: [
      "Technical & on-page SEO",
      "Keyword & content architecture",
      "Local SEO visibility",
      "Digital growth & social strategy",
    ],
    benefits: [
      "Clean crawlability, metadata, structured data, and internal linking",
      "Honest distinction between technical SEO execution and search outcomes",
      "Transparent reporting tied to search visibility and qualified inquiries",
    ],
    ctaLabel: "Build Your Growth Plan",
    image: "/assets/services/digital-marketing.webp",
    imageAvif: "/assets/services/digital-marketing.avif",
    imageAlt:
      "Editorial workspace with search strategy notes and analytics views",
  },
  {
    id: "creative-content-production",
    slug: "creative-content-production",
    href: "/services/creative-content",
    number: "05",
    title: "Creative & Content Production",
    shortTitle: "Creative & Content",
    summary:
      "Sharp video editing, short-form content, and brand storytelling crafted to hold attention across websites, campaigns, and social feeds.",
    description:
      "Strong digital platforms need clear visual communication to match. We produce structured video edits, short-form reels, and cohesive social creatives backed by modern editing workflows.",
    capabilities: [
      "Commercial & social video editing",
      "Short-form vertical content",
      "Social media creative systems",
      "Brand storytelling & media",
    ],
    benefits: [
      "Cohesive visual language across your website, campaigns, and channels",
      "Retention-focused pacing crafted for modern vertical and widescreen formats",
      "Repeatable creative workflows that keep publishing schedules dependable",
    ],
    ctaLabel: "Start Creative Production",
    image: "/assets/services/creative-content.webp",
    imageAvif: "/assets/services/creative-content.avif",
    imageAlt:
      "Editorial creative production studio desk with color-graded monitor frames and cinema lens",
  },
];

export const INDUSTRIES: IndustryItem[] = [
  {
    id: "healthcare",
    name: "Healthcare",
    summary:
      "Clear, accessible patient-facing websites, appointment workflows, and patient enquiry automation built with sensitivity to clarity and trust.",
    focusAreas: [
      "Accessible appointment & patient enquiry workflows",
      "Clear service and practitioner information architecture",
      "Local and regional search visibility",
    ],
    typicalSystems: ["Web & Software", "AI Automation", "SEO & Marketing"],
  },
  {
    id: "real-estate",
    name: "Real Estate",
    summary:
      "Property showcase websites, AI-assisted lead qualification, and CRM routing workflows for brokerages and property teams.",
    focusAreas: [
      "Structured property browsing and enquiry capture",
      "Lead qualification and CRM workflow automation",
      "Visual storytelling and short-form property tours",
    ],
    typicalSystems: ["Web & Software", "AI Automation", "Creative & Content"],
  },
  {
    id: "ecommerce",
    name: "E-commerce",
    summary:
      "Conversion-focused Shopify storefronts, customer support automation, and product content workflows for growing online brands.",
    focusAreas: [
      "Shopify and custom storefront engineering",
      "AI-assisted customer support and order enquiry flows",
      "Technical SEO and short-form product creative",
    ],
    typicalSystems: ["E-commerce & Shopify", "AI Automation", "SEO & Marketing"],
  },
  {
    id: "professional-services",
    name: "Professional Services",
    summary:
      "Authoritative digital platforms, document and intake automation, and search positioning for advisory, legal, accounting, and consulting firms.",
    focusAreas: [
      "Credible editorial websites and service clarity",
      "Client intake automation and internal knowledge tools",
      "Search visibility for specialized expertise",
    ],
    typicalSystems: ["Web & Software", "AI Automation", "SEO & Marketing"],
  },
  {
    id: "construction-home-services",
    name: "Construction & Home Services",
    summary:
      "Dependable local SEO foundations, structured project galleries, and automated quote-request follow-ups for contractors and trade firms.",
    focusAreas: [
      "Mobile-first service area and estimate request flows",
      "Technical and local SEO foundations",
      "Automated enquiry routing and scheduling assistance",
    ],
    typicalSystems: ["Web & Software", "SEO & Marketing", "AI Automation"],
  },
  {
    id: "hospitality",
    name: "Hospitality",
    summary:
      "Atmosphere-driven websites, clear guest enquiry pathways, and short-form visual storytelling for hotels, restaurants, and venues.",
    focusAreas: [
      "Visual brand storytelling and experience presentation",
      "Local search discovery and mobile usability",
      "Short-form video and seasonal campaign creative",
    ],
    typicalSystems: ["Web & Software", "Creative & Content", "SEO & Marketing"],
  },
  {
    id: "startups-technology",
    name: "Startups & Technology",
    summary:
      "Product-grade marketing sites, custom full-stack web apps, and practical AI workflow tooling for founders building in global markets.",
    focusAreas: [
      "Custom Next.js sites, SaaS interfaces, and backend APIs",
      "Custom AI agents and internal operational tooling",
      "Search-aligned positioning and product documentation UX",
    ],
    typicalSystems: ["AI Automation", "Web & Software", "SEO & Marketing"],
  },
];

export const WHY_NEXAGROWTH: WhyPillar[] = [
  {
    title: "Business-focused solutions",
    description:
      "Every interface, automation, and campaign starts from practical operational and commercial goals—qualified inquiries, clarity, and saved team hours.",
  },
  {
    title: "Modern technology",
    description:
      "We build on proven, maintainable stacks like Next.js, TypeScript, React, Python/Django, Node.js, Shopify, and structured API integrations.",
  },
  {
    title: "Custom strategies",
    description:
      "No copy-pasted playbooks. Scope, architecture, and channel priorities are shaped around your workflow, audience, and stage of growth.",
  },
  {
    title: "Transparent communication",
    description:
      "Direct collaboration with the engineers building your work, clear milestone reviews, and honest reporting across USA, UK, Canada, and Pakistan time zones.",
  },
  {
    title: "Scalable foundations",
    description:
      "Modular codebases, guarded AI workflows, and documented architectures built to expand cleanly as your operations grow.",
  },
  {
    title: "Long-term partnerships",
    description:
      "We work as an ongoing technology and growth partner—supporting launch, monitoring, and continuous improvement well beyond initial delivery.",
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: "01",
    title: "Discover",
    summary: "Understand the business, workflows, and bottlenecks.",
    details:
      "We audit your current digital footprint, operational bottlenecks, and market positioning to establish a clear factual baseline.",
  },
  {
    number: "02",
    title: "Design",
    summary: "Define architecture, permissions, and execution plan.",
    details:
      "We align on system architecture, integrations, human oversight, visual direction, and milestone deliverables before implementation starts.",
  },
  {
    number: "03",
    title: "Build & Integrate",
    summary: "Engineer, test, and connect with your tools.",
    details:
      "We build production websites, software, storefronts, AI agents, and creative systems with cross-device QA and practical guardrails.",
  },
  {
    number: "04",
    title: "Monitor & Improve",
    summary: "Launch, measure reliability, and iterate cleanly.",
    details:
      "Post-launch, we review real performance, reliability, and search health—refining systems steadily as your requirements evolve.",
  },
];

export const SAMPLE_CONCEPTS: ProjectConcept[] = [
  {
    id: "b2b-web-platform-concept",
    title: "Modular B2B Web Platform Architecture",
    category: "Web Development",
    badge: "Sample Project Concept",
    summary:
      "Concept blueprint for an international software and advisory brand requiring multi-region messaging, crisp product storytelling, and fast server-rendered pages.",
    architecturalScope:
      "Demonstrates responsive grid engineering, semantic SEO architecture, reusable React component libraries, and accessible lead-capture workflows.",
    deliverables: [
      "Component-based Next.js marketing & product site",
      "Editorial typography and responsive design system",
      "Technical SEO metadata, sitemap, and structured data",
    ],
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    image: "/images/concepts/web-platform-concept.jpg",
    imageAlt:
      "Architectural studio preview of a modular B2B web platform concept on a deep navy surface with electric blue accents",
  },
  {
    id: "modern-ecommerce-storefront-concept",
    title: "Direct-to-Consumer E-commerce Experience",
    category: "E-commerce Solutions",
    badge: "Sample Project Concept",
    summary:
      "Concept storefront demonstrating clean visual merchandising, mobile-first product discovery, and friction-reduced cart flows for consumer brands.",
    architecturalScope:
      "Illustrates structured collection filtering, clear product detail hierarchy, performance-optimized imagery, and clean storefront theming.",
    deliverables: [
      "Custom storefront theme & product page architecture",
      "Responsive mobile shopping and checkout UX",
      "Structured product schema and image optimization",
    ],
    technologies: ["Shopify", "Next.js", "Tailwind CSS", "Responsive UI"],
    image: "/images/concepts/ecommerce-store-concept.jpg",
    imageAlt:
      "Minimalist architectural preview of a direct-to-consumer e-commerce storefront and product presentation concept",
  },
  {
    id: "ai-operations-automation-concept",
    title: "Intelligent Lead Intake & Workflow Automation",
    category: "AI Automation",
    badge: "Sample Project Concept",
    summary:
      "Concept workflow system illustrating how incoming web inquiries can be structured, routed, summarized, and logged across internal business tools automatically.",
    architecturalScope:
      "Focuses on deterministic validation, clean API orchestration, human-in-the-loop review checkpoints, and transparent operational logging.",
    deliverables: [
      "Structured intake schema and routing architecture",
      "AI-assisted triage and internal summary workflow",
      "CRM and notification integration blueprint",
    ],
    technologies: ["TypeScript", "REST APIs", "Workflow Automation", "AI Integration"],
    image: "/images/concepts/ai-workflow-concept.jpg",
    imageAlt:
      "Architectural visualization of an AI workflow automation conduit system in deep navy and electric blue",
  },
  {
    id: "growth-creative-campaign-concept",
    title: "Search Visibility & Short-Form Creative System",
    category: "Digital Marketing & Creative",
    badge: "Sample Project Concept",
    summary:
      "Concept engagement uniting technical SEO foundations with repeatable short-form video production and cohesive campaign creatives.",
    architecturalScope:
      "Combines search-intent landing architecture with modular video editing templates and structured creative testing calendars.",
    deliverables: [
      "Technical SEO architecture and content roadmap",
      "Short-form video editing and creative asset system",
      "Landing page alignment and analytics instrumentation",
    ],
    technologies: ["Technical SEO", "Content Strategy", "Short-Form Video", "Analytics"],
    image: "/images/concepts/growth-creative-concept.jpg",
    imageAlt:
      "Minimalist creative studio desk and monitor framing representing digital marketing and video production workflows",
  },
];
