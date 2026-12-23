import type { SceneKey } from "../components/scenes";

/** Plain-language home page copy. Each answer is 40 to 60 words so search and voice assistants can quote it whole. */
export const SITE_UPDATED = { iso: "2026-12-23", label: "23 December 2026" };
export const SITE_PUBLISHED = "2026-04-04";

export const DEFINITION =
  "NexaGrowth is a founder-led digital agency based in Pakistan. We build websites, online stores and custom software. We also set up AI workflows, improve SEO and make short launch films. You talk to the developer who does the work, and you own the code at the end. We work online with teams in the USA, UK, Canada, UAE and Pakistan.";

export const HOME_SERVICES: Array<{
  title: string; text: string; points: string[]; href: string; cta: string; scene: SceneKey;
}> = [
  {
    title: "Websites and custom software",
    text: "A fast site your customers understand, or a web app built around how your team works. We build in Next.js and React, and you own all the code.",
    points: ["Business websites and redesigns", "Web apps, dashboards and APIs", "Built to load fast on phones"],
    href: "/services/web-development", cta: "See web development", scene: "website",
  },
  {
    title: "AI automation that asks first",
    text: "Let AI sort enquiries, draft replies and move data between your tools. A person on your team approves the steps that matter.",
    points: ["Lead sorting and CRM updates", "AI assistants trained on your documents", "Clear limits, logs and approvals"],
    href: "/services/ai-automation", cta: "See AI automation", scene: "workflow",
  },
  {
    title: "SEO that people and AI can read",
    text: "We fix what stops Google from reading your site. Then we write clear answers that search engines and AI assistants can quote.",
    points: ["Technical SEO and site speed", "Content plans built on real searches", "Local SEO and Google Maps"],
    href: "/services/seo-digital-marketing", cta: "See SEO services", scene: "search",
  },
  {
    title: "Online stores that are easy to buy from",
    text: "Shopify and custom stores with clear product pages and a short path to checkout. Easy for shoppers on a phone, and easy for you to update.",
    points: ["Shopify setup and custom themes", "Product pages and checkout flow", "Tracking you can trust"],
    href: "/services/ecommerce", cta: "See store services", scene: "store",
  },
];

/** Short answers under the home page headings, 40 to 60 words each. */
export const HOME_ANSWERS = {
  services:
    "NexaGrowth builds four things: websites and custom software, AI automation, SEO, and online stores. Pick one, or let them work together. A good site needs search, and good search needs a good site. We plan each job with you first, build it in stages you can see, and hand over everything at the end.",
  start:
    "Starting takes one short message. Tell us your goal, and we look at what you have now before we suggest anything. You get a written scope with the price and dates, and work begins only after you agree. The four steps below are the same for a website, a store, an automation or a film.",
  which:
    "The right service depends on the problem you want to fix first. If people visit and leave, start with the website. If nobody finds you, start with SEO. If your day goes into copying data and replying to the same questions, start with AI automation. The table below matches common goals to a service.",
  cost:
    "A website from NexaGrowth starts at PKR 45,000 for one landing page. Monthly plans with a website and SEO start at PKR 95,000. Stores, web apps and AI workflows are priced after we agree the features, because the work differs each time. Every price is confirmed in writing before we begin.",
};

export const NEEDS = [
  { need: "Get more enquiries from my site", service: "Web development", href: "/services/web-development", get: "A new or rebuilt website with clear pages, fast loading and tracking" },
  { need: "Stop copying data by hand", service: "AI automation", href: "/services/ai-automation", get: "A workflow that links your forms, email and CRM, with your approval" },
  { need: "Show up on Google and in AI answers", service: "SEO", href: "/services/seo-digital-marketing", get: "A technical fix list, a content plan and pages that answer real questions" },
  { need: "Sell products online", service: "Shopify and e-commerce", href: "/services/ecommerce", get: "A mobile-first store with clean product pages and checkout" },
  { need: "Explain my product in seconds", service: "NexaMotion films", href: "/motion-studio", get: "A 15 to 45 second launch film in wide and vertical formats" },
];

export const PLANS = [
  { name: "Starter", price: "PKR 45,000 once", best: "New businesses", get: "One landing page, basic SEO setup and analytics" },
  { name: "Growth", price: "PKR 95,000 a month", best: "Growing businesses", get: "Website of up to 5 pages, local SEO and regular review calls" },
  { name: "Business", price: "PKR 185,000 a month", best: "Established brands", get: "Web app or store, SEO content and AI workflows" },
  { name: "Enterprise", price: "Custom quote", best: "Large or multi-country teams", get: "Custom software, automation and international SEO" },
];

export const START_STEPS = [
  { title: "Send your goal", text: "Tell us what you want to change. A few lines and a link to your site are enough." },
  { title: "Agree the plan", text: "We check what you have now. Then we send a clear scope, a price and the key dates." },
  { title: "Watch it take shape", text: "You see real work at each stage and give feedback before we move on." },
  { title: "Launch and improve", text: "We go live, check speed and search health, and fix what the data shows." },
];

export const HOME_FAQS = [
  {
    question: "How much does a website cost with NexaGrowth?",
    answer:
      "A single landing page starts at PKR 45,000 as a one-time price. Monthly plans that include a website and SEO start at PKR 95,000. Larger builds, such as web apps and online stores, get a custom quote. We agree the price and the scope with you before any work starts.",
  },
  {
    question: "What is AI automation, and is it safe for my business?",
    answer:
      "AI automation is software that does repeat tasks for you, such as sorting leads or drafting replies. We keep it safe with clear limits. The AI only sees the data it needs, each step is logged, and a person on your team approves the important actions before they happen.",
  },
  {
    question: "How long does it take to see SEO results?",
    answer:
      "Technical fixes can help search engines read your site soon after they go live. Growth in rankings and traffic takes longer, often three to six months, and it depends on your market. No honest agency can promise a first place. We show you what changed and what we will do next.",
  },
  {
    question: "What are AEO and GEO, and do I need them?",
    answer:
      "AEO is answer engine optimization: writing pages that search and voice assistants can quote. GEO is generative engine optimization: helping tools like ChatGPT, Gemini and Google AI Overviews find and trust your pages. You need both if your buyers ask AI for advice. The work is clear answers and facts that match everywhere.",
  },
  {
    question: "Will I own my website and code?",
    answer:
      "Yes. You own the code, the domain, the content and the accounts. We build in common tools like Next.js, React and Shopify, so another developer can take over at any time. When the project ends, we hand over the files, the logins and short notes on how it all works.",
  },
  {
    question: "Which countries does NexaGrowth work with?",
    answer:
      "NexaGrowth is based in Pakistan and works online with clients in the United States, United Kingdom, Canada, the United Arab Emirates and Pakistan. We plan calls around your time zone and share progress in writing, so you always know what is done and what comes next.",
  },
];

export const JOURNAL = [
  { title: "Digital marketing strategies in Pakistan for 2026", text: "SEO, paid search, content and tracking that work together.", href: "/blog/digital-marketing-strategies-pakistan-2026" },
  { title: "SEO or paid ads: which is better?", text: "How to split your budget between quick reach and lasting growth.", href: "/blog/seo-vs-paid-ads-pakistan-2026" },
  { title: "How to choose a digital marketing agency", text: "Questions to ask and warning signs to spot before you sign.", href: "/blog/how-to-choose-digital-marketing-agency-pakistan-2026" },
];

export const TOOL_LINKS = [
  { title: "Meta tag generator", text: "Write title, description and social tags, then copy the code.", href: "/tools/meta-tag-generator" },
  { title: "QR code generator", text: "Make a QR code for a link or a business card.", href: "/tools/qr-code-generator" },
  { title: "CSS gradient generator", text: "Pick colours, preview the blend and copy the CSS.", href: "/tools/css-gradient-generator" },
];
