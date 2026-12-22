import type { SceneKey } from "../components/scenes";

/** Copy for every service page. Written in plain words; each answer is 40 to 60 words so it can be quoted whole. */
export interface ServicePageData {
  slug: string;
  name: string;
  serviceType: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  intro: string;
  scene: SceneKey;
  contactService: string;
  cta: string;
  what: { question: string; answer: string };
  includes: Array<{ title: string; text: string }>;
  stepsTitle: string;
  steps: Array<{ title: string; text: string }>;
  table: { title: string; caption: string; head: string[]; rows: string[][] };
  note: { title: string; text: string };
  tools: string;
  projects: string[];
  links: Array<{ label: string; href: string }>;
  faqs: Array<{ question: string; answer: string }>;
  ctaTitle: string;
}

export const SERVICE_PAGES: Record<string, ServicePageData> = {
  "web-development": {
    slug: "web-development",
    name: "Web development",
    serviceType: "Web Development",
    metaTitle: "Web Development Services: Next.js and React Websites",
    metaDescription:
      "Business websites and redesigns in Next.js and React. Fast on phones, easy to read, ready for search, and fully yours when the project ends.",
    h1: "A website your customers understand at first glance",
    intro: "We plan, write, design and build business websites in Next.js and React. They load fast, work on every phone and belong to you.",
    scene: "website",
    contactService: "Web & Software Development",
    cta: "Plan my website",
    what: {
      question: "What is web development?",
      answer:
        "Web development is the work of planning, designing and coding a website. At NexaGrowth it covers the page plan, the words, the design, the code and the launch. We build with Next.js and React, so pages arrive ready to read, load quickly and are easy for search engines to understand.",
    },
    includes: [
      { title: "Business websites", text: "Clear service pages, proof and a simple way to contact you." },
      { title: "Redesigns", text: "A new look and structure for a slow or dated site. Your good URLs and links stay safe." },
      { title: "Landing pages", text: "One page for one offer, ready for ads and email campaigns." },
      { title: "Speed and access", text: "Small images, light code, keyboard support and readable contrast." },
      { title: "Search setup", text: "Titles, descriptions, sitemaps and structured data are built in from day one." },
      { title: "Connections", text: "Forms, CRM, analytics, booking tools and content systems, joined up properly." },
    ],
    stepsTitle: "How we build your website",
    steps: [
      { title: "Plan the pages", text: "We list what visitors ask and give each question a place on the site." },
      { title: "Design with real words", text: "You see true content in the layout, not filler text." },
      { title: "Build and test", text: "We code each page and check it on phones, tablets and large screens." },
      { title: "Launch and hand over", text: "We move the site live, set up redirects and give you the code." },
    ],
    table: {
      title: "Next.js or a page builder: which is better?",
      caption: "A short comparison for business websites.",
      head: ["What matters", "Next.js site", "Page builder"],
      rows: [
        ["Speed", "Sends light, ready-made pages", "Often loads extra scripts and styles"],
        ["Ownership", "You hold the source code", "You depend on the platform and plugins"],
        ["Editing", "Through a content system if you need one", "Drag and drop from day one"],
        ["Growth", "Can become a web app later", "Harder to extend"],
        ["Best for", "Companies that need speed and control", "Small sites with a short life"],
      ],
    },
    note: {
      title: "What we will not promise",
      text: "We do not guarantee a fixed PageSpeed score. Ads, chat widgets and heavy media can change it at any time. We build light pages, test them and show you the results.",
    },
    tools: "Next.js, React, TypeScript, Tailwind CSS, headless content systems, Vercel",
    projects: ["spectraops", "university-management-system"],
    links: [
      { label: "Custom software development", href: "/services/software-development" },
      { label: "Next.js compared with older website builds", href: "/blog/nextjs-vs-traditional-website-development" },
      { label: "Technical SEO basics", href: "/blog/technical-seo-fundamentals" },
    ],
    faqs: [
      {
        question: "Why do you build business websites with Next.js?",
        answer:
          "Next.js sends finished HTML to the browser, so people and search engines can read a page straight away. It also handles images and fonts well. Because it is built on React, the same site can grow into a customer portal, a store or a web app without starting again.",
      },
      {
        question: "Can you redesign my site without losing search traffic?",
        answer:
          "We lower the risk with care. First we list your important pages and the links that point to them. Then we keep good URLs, and set permanent redirects for any that must change. Some movement after a redesign is normal, so we watch Search Console and fix problems early.",
      },
      {
        question: "Do you guarantee a perfect PageSpeed score?",
        answer:
          "No. A score depends on ads, analytics tags, chat tools and the media you add later, so nobody can honestly fix it for ever. We design for fast loading, keep scripts small, test on real phone sizes and share the numbers with you before and after launch.",
      },
      {
        question: "Will I own the code when the website is done?",
        answer:
          "Yes. After the final payment you own the custom code, the design files made for you and the deployment setup. We hand everything over in a clean repository with short notes. Your own team, or any other React developer, can then take care of the website.",
      },
    ],
    ctaTitle: "Tell us what your website should do",
  },

  "software-development": {
    slug: "software-development",
    name: "Custom software",
    serviceType: "Custom Software Development",
    metaTitle: "Custom Software Development: Web Apps, SaaS and APIs",
    metaDescription:
      "Web apps, dashboards, SaaS products and APIs built around how your team works. Clear roles, safe logins, tested code and full ownership.",
    h1: "Software shaped around the way your team works",
    intro: "We build web apps, dashboards and APIs that replace messy spreadsheets and copy-paste work. You see working software early, not after months.",
    scene: "dashboard",
    contactService: "Web & Software Development",
    cta: "Plan my software",
    what: {
      question: "What is custom software development?",
      answer:
        "Custom software development is the work of building an application for one company and its own rules. It suits teams that have outgrown spreadsheets or ready-made tools. NexaGrowth plans the user roles, designs the screens, builds the server and database, and tests the parts your business relies on most.",
    },
    includes: [
      { title: "Business apps", text: "Your rules, roles, approvals and reports in one place." },
      { title: "SaaS products", text: "A first version with accounts and a clean base to grow on." },
      { title: "Dashboards", text: "Live views of orders, stock, tasks or money for the people who need them." },
      { title: "Portals", text: "Separate, safe areas for admins, staff, customers or students." },
      { title: "APIs", text: "Well documented links between your app and other tools." },
      { title: "Data and logins", text: "Sound database design, checked inputs and safe sign-in." },
    ],
    stepsTitle: "How a software project runs",
    steps: [
      { title: "Map the work", text: "We write down who does what, and which data they need." },
      { title: "Cut a first version", text: "We pick the smallest release that solves a real problem." },
      { title: "Build in short rounds", text: "You try working screens and tell us what to change." },
      { title: "Test and release", text: "We test key rules, go live and document the system." },
    ],
    table: {
      title: "Custom software or a ready-made tool?",
      caption: "Use this to decide before you spend money.",
      head: ["Your situation", "Better choice", "Why"],
      rows: [
        ["Your process is common", "Ready-made tool", "It is cheaper and ready today"],
        ["You pay for many tools that do not connect", "Custom software", "One system removes double entry"],
        ["Your rules are special", "Custom software", "The app follows your steps"],
        ["You are selling the software itself", "Custom software", "You need to own the product"],
        ["You are still testing an idea", "A small prototype", "Learn first, then invest"],
      ],
    },
    note: {
      title: "How we treat security",
      text: "We limit access by role, check every input, keep secret keys out of the code and use protected cookies for logins. No system is perfectly safe, so we also plan for logs, backups and updates.",
    },
    tools: "TypeScript, Next.js, React, Node.js, Express, Python, Django, PostgreSQL, MongoDB, Docker",
    projects: ["spotter-ai-route-planner", "secure-banking-lab"],
    links: [
      { label: "How we built Spotter AI Route Planner", href: "/work/spotter-ai-route-planner" },
      { label: "How we built Secure Banking Lab", href: "/work/secure-banking-lab" },
      { label: "AI automation services", href: "/services/ai-automation" },
    ],
    faqs: [
      {
        question: "How do you plan a custom software project?",
        answer:
          "We start with people, not code. We list the user roles, the main tasks, the data and the tools it must connect to. Then we split the work into short stages. Each stage ends with something you can open and test, so problems show up early and cost less to fix.",
      },
      {
        question: "Can you connect the software to tools we already use?",
        answer:
          "Yes, if the tool has an API, a webhook or a database we are allowed to use. We read its documents, check the login method and look at usage limits before we quote. If a link is not possible, we tell you at the start and suggest another way.",
      },
      {
        question: "Do you build both the screens and the server side?",
        answer:
          "Yes. One team builds the whole application. We make the screens in React or Next.js, the server in Node.js or Django, and the database in PostgreSQL or MongoDB. This keeps the parts in step, and it gives you one point of contact for questions and changes.",
      },
      {
        question: "Can AI features be added to my software later?",
        answer:
          "Yes. We keep the main business rules in normal, predictable code. Then AI can be added beside them for tasks like summaries, search or reading documents. A person can review the result before it is saved. If the AI service is down, the main system still works.",
      },
    ],
    ctaTitle: "Tell us which task wastes the most time",
  },

  "ai-automation": {
    slug: "ai-automation",
    name: "AI automation",
    serviceType: "AI Automation",
    metaTitle: "AI Automation Services with Human Approval",
    metaDescription:
      "AI workflows that sort leads, read documents, draft replies and update your CRM. Every important step waits for your approval and is logged.",
    h1: "AI does the repeat work, your team makes the call",
    intro: "We connect your forms, email, CRM and documents into one workflow. AI prepares each step, and a person approves the ones that matter.",
    scene: "workflow",
    contactService: "AI Automation & AI Agents",
    cta: "Plan my workflow",
    what: {
      question: "What is AI automation?",
      answer:
        "AI automation is a workflow that joins your normal business tools with an AI model. The tools move the data. The AI reads the messy parts, such as emails, PDFs and form notes, and turns them into a clear next step. People stay in charge of money, promises and anything hard to undo.",
    },
    includes: [
      { title: "Lead sorting", text: "Read each enquiry, check the fit, add notes and send it to the right person." },
      { title: "CRM updates", text: "Clean contacts, short call notes and stages that stay current." },
      { title: "Document reading", text: "Pull names, dates and totals from PDFs and forms, ready for review." },
      { title: "Support replies", text: "Drafts based on your own help pages, with a handover to staff." },
      { title: "Reports", text: "Regular summaries from your sheets, database or apps." },
      { title: "AI in your own app", text: "Search, summaries and sorting inside the software you already have." },
    ],
    stepsTitle: "How we automate a workflow",
    steps: [
      { title: "Find the slow step", text: "We map the work and pick one task that repeats often." },
      { title: "Set the limits", text: "We agree what the AI can see, what it can do and who approves." },
      { title: "Build and test", text: "We connect the tools and test with real, difficult examples." },
      { title: "Watch and tune", text: "We track errors, speed and cost, then improve the rules." },
    ],
    table: {
      title: "What should AI do, and what should people do?",
      caption: "Our usual starting point for a safe workflow.",
      head: ["Task", "AI", "Person"],
      rows: [
        ["New enquiry", "Reads it, sorts it and adds notes", "Decides on special cases"],
        ["Customer reply", "Writes a draft from your documents", "Checks it and sends it"],
        ["Invoice or form", "Copies the fields into a table", "Confirms the amounts"],
        ["Weekly report", "Collects and sums up the numbers", "Reads it and acts"],
        ["Refund or contract", "Prepares the background", "Always decides"],
      ],
    },
    note: {
      title: "What happens when the AI is not sure",
      text: "It stops and asks. Unclear results, missing data and failed connections go to a person on your team. Every trigger, action and decision is logged, so you can see what happened and why.",
    },
    tools: "OpenAI, Anthropic and Gemini models, Python, Node.js, REST APIs, webhooks, PostgreSQL, vector search",
    projects: ["spotter-ai-route-planner", "ai-devsecops-security-hub"],
    links: [
      { label: "Custom AI agents", href: "/services/ai-agents" },
      { label: "Custom software development", href: "/services/software-development" },
      { label: "Industries we plan for", href: "/industries" },
    ],
    faqs: [
      {
        question: "How is AI automation different from normal automation?",
        answer:
          "Normal automation follows fixed steps, such as copying a form into a sheet. AI automation can also read free text, like an email or a PDF, and choose the right path from a list you approve. We use fixed rules wherever they are enough, because they are cheaper and easier to predict.",
      },
      {
        question: "Can AI automation connect to my CRM and other tools?",
        answer:
          "Usually, yes. The tool needs an API, a webhook or a database connection. In the planning stage we check your exact CRM, email or help desk, and test the access before we commit to a design. You then get a clear list of what can and cannot be linked.",
      },
      {
        question: "Does AI automation work with WhatsApp?",
        answer:
          "Yes, through the official WhatsApp Business Platform or an approved provider. Customers must agree to receive messages, and some messages need templates that Meta approves. We design around those rules. We avoid unofficial tools, because they can break without notice or get your number blocked.",
      },
      {
        question: "How long does an AI automation project take?",
        answer:
          "One focused workflow, such as lead sorting or reading documents, usually takes two to four weeks. That includes planning, building and testing with your own examples. Projects that connect many systems take longer. We suggest starting small, checking the result, and then adding the next task.",
      },
    ],
    ctaTitle: "Which task should run without you?",
  },

  "ai-agents": {
    slug: "ai-agents",
    name: "AI agents",
    serviceType: "Custom AI Agent Development",
    metaTitle: "Custom AI Agent Development with Clear Limits",
    metaDescription:
      "AI agents that answer from your own documents, use only the tools you allow and ask before they act. Planned, built and tested by NexaGrowth.",
    h1: "AI agents that know their limits",
    intro: "We build assistants that answer from your own documents and use only the tools you allow. They show their source and ask before they act.",
    scene: "agent",
    contactService: "AI Automation & AI Agents",
    cta: "Plan my agent",
    what: {
      question: "What is an AI agent?",
      answer:
        "An AI agent is a program that uses a language model to finish a task, not only to chat. It can look up information, pick from a set of approved tools and prepare an action. A good agent has one clear job, limited access, a record of its steps and a person who can stop it.",
    },
    includes: [
      { title: "Support agents", text: "Answer common questions from approved pages, then hand over to staff." },
      { title: "Knowledge agents", text: "Help your team search policies and manuals, with the source shown." },
      { title: "Document agents", text: "Read invoices, briefs and forms, and fill in the fields for review." },
      { title: "Workflow agents", text: "Route leads, assign tasks and prepare updates across your tools." },
      { title: "Agent teams", text: "Split a long job into steps, with a check between each one." },
      { title: "Testing and tracking", text: "Test sets, logs, cost alerts and usage limits from the start." },
    ],
    stepsTitle: "How we build an AI agent",
    steps: [
      { title: "Give it one job", text: "We choose a narrow task and decide what a good result looks like." },
      { title: "Connect its sources", text: "We prepare your documents and set the exact tools it may use." },
      { title: "Test hard questions", text: "We try missing facts, odd wording and attempts to trick it." },
      { title: "Release with care", text: "It starts with a small group while we read the logs and improve it." },
    ],
    table: {
      title: "Chatbot, automation or AI agent?",
      caption: "Pick the simplest option that does the job.",
      head: ["Option", "What it does", "Use it when"],
      rows: [
        ["Simple chatbot", "Shows set answers from a menu", "Questions rarely change"],
        ["Fixed automation", "Moves data in the same steps each time", "The rules are clear"],
        ["AI assistant", "Answers in natural language from your documents", "People ask in many ways"],
        ["AI agent", "Finds facts, chooses a tool and prepares an action", "The next step depends on the case"],
      ],
    },
    note: {
      title: "Where we draw the line",
      text: "We do not build agents that can move money, sign agreements or change live customer data without approval. Those steps always wait for a person.",
    },
    tools: "OpenAI, Anthropic and Gemini models, Python, Node.js, tool calling, vector search, PostgreSQL",
    projects: ["ai-devsecops-security-hub", "spotter-ai-route-planner"],
    links: [
      { label: "AI automation services", href: "/services/ai-automation" },
      { label: "Custom software development", href: "/services/software-development" },
      { label: "Talk to us about an agent", href: "/contact" },
    ],
    faqs: [
      {
        question: "How do you stop an AI agent from making things up?",
        answer:
          "We make it answer from documents you approve and show where the answer came from. If it cannot find a source, it says so and passes the question to a person. We also test it with hard questions before launch. This lowers the risk of mistakes, but no AI model is perfect.",
      },
      {
        question: "Can an AI agent act without approval?",
        answer:
          "Only for low-risk steps that you choose, such as adding a tag or saving a note. Messages to customers, payments and changes to important records wait for a person. You can loosen or tighten these rules later, once you have seen how the agent behaves in daily work.",
      },
      {
        question: "Is my company data safe with an AI agent?",
        answer:
          "We send only the fields the task needs, and give the agent its own limited login. Before we build, we discuss which AI provider will be used, where the data goes and how long it is kept. For very sensitive data, we may advise a different design or no AI.",
      },
      {
        question: "How much does it cost to run an AI agent?",
        answer:
          "There are two costs: building it once, and using the AI model each month. The monthly cost depends on how many requests you have and how long the documents are. We estimate it before we start, then add usage limits and alerts so a busy day does not bring a surprise bill.",
      },
    ],
    ctaTitle: "Give us one job for your first agent",
  },

  ecommerce: {
    slug: "ecommerce",
    name: "Shopify and e-commerce",
    serviceType: "E-commerce & Shopify Development",
    metaTitle: "Shopify and E-commerce Development Services",
    metaDescription:
      "Shopify setup, custom themes and online stores that are easy to use on a phone. Clear product pages, a short checkout and fewer heavy apps.",
    h1: "An online store that is easy to buy from",
    intro: "We set up and improve Shopify and custom stores. Shoppers find the right product, see the full price and check out without a struggle.",
    scene: "store",
    contactService: "E-commerce & Shopify",
    cta: "Plan my store",
    what: {
      question: "What is e-commerce development?",
      answer:
        "E-commerce development is the work of building and improving an online store. It covers the theme, the product pages, the basket, payments, delivery options and tracking. NexaGrowth builds on Shopify or with custom code, and designs for phones first, because that is where most people browse and compare products.",
    },
    includes: [
      { title: "Store setup", text: "Collections, product pages, menus and policies, ready to open." },
      { title: "Custom themes", text: "Sections made for your brand, without a heavy page builder." },
      { title: "Product pages", text: "Clear photos, sizes, stock, delivery times and one main button." },
      { title: "Basket and checkout", text: "Fewer steps and no surprise costs at the end." },
      { title: "Faster pages", text: "Smaller images, fewer apps and no leftover code." },
      { title: "Useful connections", text: "Analytics, email, delivery and help for common order questions." },
    ],
    stepsTitle: "How we build or improve a store",
    steps: [
      { title: "Shop like a customer", text: "We go from search to checkout on a phone and note each problem." },
      { title: "Fix the structure", text: "We sort products, menus and filters so people find things fast." },
      { title: "Build the pages", text: "We make the theme, then test payments, taxes and delivery." },
      { title: "Launch and measure", text: "We check tracking, watch where people leave and improve it." },
    ],
    table: {
      title: "Shopify or a custom store?",
      caption: "Both can work. The right one depends on your needs.",
      head: ["What matters", "Shopify", "Custom store"],
      rows: [
        ["Time to launch", "Shorter", "Longer"],
        ["Monthly cost", "Plan fee and app fees", "Hosting and maintenance"],
        ["Checkout", "Built in and well tested", "Must be connected and tested"],
        ["Special features", "Limited by apps and theme rules", "Built to your exact needs"],
        ["Best for", "Most product brands", "Unusual products or buying steps"],
      ],
    },
    note: {
      title: "Good to know",
      text: "NexaGrowth is an independent studio with hands-on Shopify theme experience. We are not an official Shopify Partner and do not claim to be one.",
    },
    tools: "Shopify, Liquid, JavaScript, Next.js, Google Analytics, structured product data",
    projects: [],
    links: [
      { label: "SEO and digital marketing", href: "/services/seo-digital-marketing" },
      { label: "Video and creative production", href: "/services/creative-content" },
      { label: "Free tools for your store", href: "/tools" },
    ],
    faqs: [
      {
        question: "Can you improve my Shopify theme without a full rebuild?",
        answer:
          "Yes, if the current theme is in good shape. We check its speed, apps and code first. Then we fix the pages that matter most, usually the product, collection and basket pages. We work on a copy of the theme, so your live store keeps selling while we make changes.",
      },
      {
        question: "Which countries can my store sell to?",
        answer:
          "That depends on your platform, payment provider and delivery partners. We can set up currencies, delivery areas and clear local information for places such as Pakistan, the UK, the USA and Canada. You should confirm tax and import rules with a local expert before you start selling there.",
      },
      {
        question: "Can you set up cash on delivery for Pakistan?",
        answer:
          "Yes. We can add cash on delivery as a payment choice, collect a clear phone number and address, and add a step to confirm the order. That helps to reduce fake or refused orders. We also link the order details to the courier you use, when the courier allows it.",
      },
      {
        question: "Why is my Shopify store slow?",
        answer:
          "The usual causes are large images, too many apps and code left behind by apps you removed. Sliders and videos at the top of a page also add weight. We measure each one, remove what you do not need and replace heavy apps with simple theme code where it makes sense.",
      },
    ],
    ctaTitle: "Send us your store link or your plan",
  },

  "seo-digital-marketing": {
    slug: "seo-digital-marketing",
    name: "SEO and digital marketing",
    serviceType: "SEO & Digital Marketing",
    metaTitle: "SEO Services: Technical SEO, AEO, GEO and Content",
    metaDescription:
      "Technical SEO, content, local search and AI search work. We make your site easy to read, trust and quote. No fake ranking guarantees.",
    h1: "Be the answer people find",
    intro: "We help Google and AI assistants read your site, trust it and quote it. First we fix the basics. Then we write what buyers are asking for.",
    scene: "search",
    contactService: "SEO & Digital Marketing",
    cta: "Check my website",
    what: {
      question: "What is SEO?",
      answer:
        "SEO, or search engine optimization, is the work of making a website easy to find in search results. It has three parts: a site that search engines can read, pages that answer real questions, and signs that others trust you. It takes time, and no agency controls where Google ranks a page.",
    },
    includes: [
      { title: "Technical SEO", text: "Fix pages that cannot be found, slow loading, broken links and duplicate URLs." },
      { title: "Page improvements", text: "Better titles, headings, text and links on the pages that bring business." },
      { title: "Search research", text: "Find what buyers type and ask, then match each topic to one page." },
      { title: "Content", text: "Useful guides and service pages written for people first." },
      { title: "Local SEO", text: "A complete Google Business Profile and the same details everywhere." },
      { title: "AEO and GEO", text: "Short, clear answers and structured data that AI tools can quote." },
    ],
    stepsTitle: "How our SEO work runs",
    steps: [
      { title: "Check the site", text: "We scan pages, speed, search data and competitors." },
      { title: "Fix what blocks you", text: "We start with problems that stop pages from being found." },
      { title: "Publish answers", text: "We improve key pages and add content that fills real gaps." },
      { title: "Report and repeat", text: "You see the work done, the clicks and the enquiries each month." },
    ],
    table: {
      title: "What is the difference between SEO, AEO and GEO?",
      caption: "Three names for one goal: being found when someone needs you.",
      head: ["Type", "Goal", "What we do"],
      rows: [
        ["SEO", "Rank in search results", "Site health, useful pages and links"],
        ["AEO", "Be the direct answer", "Question headings, short answers and FAQ data"],
        ["GEO", "Be quoted by AI assistants", "Clear facts, named authors, dates and matching details across the web"],
        ["Local SEO", "Show up on the map", "Business profile, reviews and local pages"],
      ],
    },
    note: {
      title: "No ranking guarantees",
      text: "Google decides the rankings, not an agency. If someone promises you first place, be careful. We promise clear work, honest reports and advice you can check.",
    },
    tools: "Google Search Console, Google Analytics, Bing Webmaster Tools, structured data, site crawlers",
    projects: [],
    links: [
      { label: "Technical SEO basics", href: "/blog/technical-seo-fundamentals" },
      { label: "SEO or paid ads: which is better?", href: "/blog/seo-vs-paid-ads-pakistan-2026" },
      { label: "Free SEO and web tools", href: "/tools" },
    ],
    faqs: [
      {
        question: "Can you guarantee first place on Google?",
        answer:
          "No, and nobody can. Google changes its systems often, and your competitors keep working too. We can control the quality of the site, the content and the technical setup. We agree that work with you, show when it is done and report what changed in search clicks and enquiries.",
      },
      {
        question: "How long does SEO take to work?",
        answer:
          "Technical fixes can help within weeks, once Google visits the pages again. Competitive searches often need three to six months or more of steady work. New websites usually take longer than older ones. We set early goals, such as more pages indexed, so you can see progress before sales grow.",
      },
      {
        question: "How do I get my business into ChatGPT and AI answers?",
        answer:
          "Make your facts easy to find and check. Say what you do in plain words, answer common questions in short paragraphs, name the author and keep your details the same across the web. Let AI crawlers read your site. This improves your chances, but no one can promise a mention.",
      },
      {
        question: "Can you do SEO for other countries?",
        answer:
          "Yes. We research how people in that country search, because words and prices differ. Then we plan pages for the market and set the right language signals. We do not create pages that pretend you have an office where you do not. That can mislead buyers and harm trust.",
      },
    ],
    ctaTitle: "Send us your link and we will take a look",
  },

  "creative-content": {
    slug: "creative-content",
    name: "Video and creative",
    serviceType: "Creative & Content Production",
    metaTitle: "Video Editing and Creative Content Services",
    metaDescription:
      "Video editing, reels, social graphics and brand stories. Clear from the first seconds, readable without sound and ready for every channel.",
    h1: "Video people keep watching",
    intro: "We edit videos, reels and social graphics that make their point early. They read well without sound and match your website.",
    scene: "film",
    contactService: "Creative & Content Production",
    cta: "Plan my content",
    what: {
      question: "What is creative content production?",
      answer:
        "Creative content production is the work of turning an idea or raw footage into finished media. It includes scripts, video editing, captions, sound, graphics and exports for each channel. NexaGrowth edits footage you send us, and our NexaMotion studio makes animated launch films for software and digital products.",
    },
    includes: [
      { title: "Video editing", text: "Clean cuts, colour, sound and titles for your website and YouTube." },
      { title: "Short vertical video", text: "Reels, Shorts and TikToks with a clear opening and easy captions." },
      { title: "Social graphics", text: "Carousels, launch posts and templates your team can use again." },
      { title: "Brand stories", text: "Scripts that explain who you are and why it matters." },
      { title: "AI-assisted media", text: "Voiceovers and visual ideas made faster, with a person checking them." },
      { title: "Campaign sets", text: "Several versions of one idea for ads, email and landing pages." },
    ],
    stepsTitle: "How a video gets made",
    steps: [
      { title: "Agree the message", text: "One video, one point. We write it in a single sentence." },
      { title: "Collect the material", text: "You send footage or a screen recording. We send a simple checklist." },
      { title: "Edit and review", text: "You comment on a draft with time stamps, and we refine it." },
      { title: "Export for each place", text: "You get wide, square and vertical files ready to post." },
    ],
    table: {
      title: "Which video format do you need?",
      caption: "Match the shape to the place where people will watch.",
      head: ["Format", "Shape", "Where it works"],
      rows: [
        ["Vertical short", "9:16", "Instagram Reels, TikTok, YouTube Shorts"],
        ["Wide video", "16:9", "Website, YouTube, sales calls"],
        ["Square video", "1:1", "LinkedIn and Facebook feeds"],
        ["Animated launch film", "16:9 and 9:16", "Product launch, home page, investor deck"],
      ],
    },
    note: {
      title: "See samples before you decide",
      text: "Our animated concept films are on the NexaMotion page. For edited footage, ask us for samples on a call. We do not fill this page with stock clips that we did not make.",
    },
    tools: "Adobe Premiere Pro, Runway, ElevenLabs, motion graphics, colour and audio tools",
    projects: [],
    links: [
      { label: "NexaMotion launch films", href: "/motion-studio" },
      { label: "SEO and digital marketing", href: "/services/seo-digital-marketing" },
      { label: "About the founder", href: "/about" },
    ],
    faqs: [
      {
        question: "Do I need to film the footage myself?",
        answer:
          "Not always. You can send phone videos, product demos, screen recordings or a finished script. We can also build a video from graphics, text and voiceover. If filming would give a better result, we send a short guide on light, sound and framing so you can record it well.",
      },
      {
        question: "How long should a marketing video be?",
        answer:
          "Make it as short as the message allows. For social feeds, 15 to 45 seconds is a good place to start. A product demo on your website can run one to two minutes. The first seconds matter most, so show the problem or the result before you show your logo.",
      },
      {
        question: "How do changes and revisions work?",
        answer:
          "We agree the number of review rounds before we start and write it in the scope. You leave comments at the exact time in the video, and we make the changes together. Extra rounds are possible. We tell you the added cost and the new date before we begin.",
      },
      {
        question: "What is the difference between this and NexaMotion?",
        answer:
          "This service edits footage and makes regular content for your channels. NexaMotion is our studio for animated product films, built scene by scene with motion graphics. Choose this one for weekly posts and customer stories. Choose NexaMotion when you launch a product and need to explain it fast.",
      },
    ],
    ctaTitle: "Tell us what you want people to see",
  },
};

export const SERVICE_ORDER = [
  "web-development", "software-development", "ai-automation", "ai-agents", "seo-digital-marketing", "ecommerce", "creative-content",
] as const;
