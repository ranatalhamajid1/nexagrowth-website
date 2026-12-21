import React from "react";
import type { Metadata } from "next";
import ServiceDetailLayout, {
  type ServiceDetailConfig,
} from "../../../components/services/ServiceDetailLayout";
import { SITE_CONFIG } from "../../../lib/siteConfig";
import { ArchiveFrame } from "../../../components/studio/ArchiveFrame";

export const metadata: Metadata = {
  title: "E-commerce & Shopify Development Services",
  description:
    "Custom Shopify storefront setup, theme customization, product experience design, checkout UX refinement, store speed optimization, and e-commerce integrations.",
  alternates: {
    canonical: `${SITE_CONFIG.brand.domain}/services/ecommerce`,
  },
  openGraph: {
    title: "E-commerce & Shopify Development Services | NexaGrowth",
    description:
      "Clean Shopify storefronts and e-commerce product experiences engineered for mobile clarity and conversion.",
    url: `${SITE_CONFIG.brand.domain}/services/ecommerce`,
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "NexaGrowth Shopify & E-commerce" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "E-commerce & Shopify Development Services | NexaGrowth",
    description:
      "Clean Shopify storefronts and e-commerce product experiences engineered for mobile clarity and conversion.",
    images: ["/opengraph-image"],
  },
};

const CONFIG: ServiceDetailConfig = {
  slug: "ecommerce",
  breadcrumb: "E-commerce & Shopify",
  badge: "Storefront Engineering & UX",
  serviceType: "E-commerce & Shopify Development",
  layoutVariant: "editorial-showcase",
  customVisual: (
    <div className="grid grid-cols-1 gap-8 border border-[var(--st-rule)] bg-[var(--st-surface)] p-6 sm:p-8 lg:grid-cols-12 lg:items-center">
      <div className="lg:col-span-6">
        <ArchiveFrame
          imageSrc="/assets/services/ecommerce-solutions.webp"
          imageAlt="Modern storefront composition representing clean product discovery and checkout clarity"
          aspectClass="aspect-[16/10]"
          captionLeft="Storefront UX architecture · Shopify 2.0"
          captionRight="Mobile-first flow"
        />
      </div>
      <div className="space-y-5 lg:col-span-6">
        <p className="font-mono text-[11.5px] text-[var(--st-accent)]">
          Four-stage buyer journey audit
        </p>
        <h2 className="font-serif text-[28px] font-normal leading-[1.12] text-[var(--st-ink)] sm:text-[32px]">
          Every second removed before checkout protects paid acquisition spend.
        </h2>
        <ol className="grid list-none grid-cols-1 gap-3 border-t border-[var(--st-rule)] pt-5 sm:grid-cols-2">
          {[
            ["01 Discovery", "Clean collection hierarchy & thumb-friendly filtering"],
            ["02 Product page", "Clear specs, shipping cues, and variant switches"],
            ["03 Cart drawer", "Zero surprise costs and lean script weight"],
            ["04 Checkout & COD", "Streamlined regional delivery & order confirmation"],
          ].map(([step, note]) => (
            <li key={step} className="border border-[var(--st-rule)] bg-[var(--st-elevated)] p-3.5">
              <span className="block font-mono text-[11px] text-[var(--st-accent)]">{step}</span>
              <span className="mt-1 block text-[13px] text-[var(--st-ink-muted)]">{note}</span>
            </li>
          ))}
        </ol>
      </div>
    </div>
  ),
  headline: "Online Storefronts Built for Clear Discovery and",
  headlineItalic: "Smooth Checkout.",
  supportingCopy:
    "We build and refine Shopify storefronts and custom e-commerce experiences—focusing on mobile product navigation, fast page loading, clean theme customization, and reliable store integrations.",
  primaryCtaLabel: "Plan Your Storefront",
  contactServiceParam: "E-commerce & Shopify",
  secondaryCtaLabel: "Explore AI Support Automation",
  secondaryCtaHref: "/services/ai-automation",
  principlesTitle: "Storefront Engineering Focus",
  principles: [
    "Mobile-first product discovery, filtering, and clear variant selection",
    "Lean theme customization without bloating storefronts with redundant apps",
    "Structured product metadata, clean URLs, and fast media loading",
    "Practical alignment with your shipping, payment, and customer support workflows",
  ],
  honestNote:
    "Transparency note: NexaGrowth provides independent Shopify storefront development and customization (backed by hands-on Shopify Liquid and frontend experience), and does not claim official Shopify Partner certification.",
  capabilitiesTitle: "E-commerce Capabilities",
  capabilitiesSubtitle:
    "Focused on removing friction across product browsing, cart behavior, and store performance.",
  capabilities: [
    {
      title: "Shopify Store Setup & Launch",
      description:
        "Complete storefront structure covering collections, product templates, navigation, policies, and responsive polish.",
    },
    {
      title: "Theme & Storefront Customization",
      description:
        "Custom Liquid, CSS, and JavaScript sections tailored to your brand without fragile third-party page builders.",
    },
    {
      title: "Product Experience Design",
      description:
        "Clear product detail layouts with crisp hierarchy for imagery, sizing/specs, shipping clarity, and calls to action.",
    },
    {
      title: "Checkout & Cart UX Refinement",
      description:
        "Streamlined cart drawers, transparent shipping/cost cues, and reduced mobile friction prior to checkout.",
    },
    {
      title: "Store Performance Optimization",
      description:
        "Audit heavy apps, oversized media, and render-blocking scripts to improve storefront responsiveness.",
    },
    {
      title: "Integrations & Support Automation",
      description:
        "Connect analytics, email workflows, or AI-assisted customer FAQ/order-enquiry flows alongside your storefront.",
    },
  ],
  sectionsTitle: "Where E-commerce Brands Lose Buyers",
  sectionsSubtitle:
    "Most store leaks come from basic usability and speed issues rather than missing flashy gimmicks.",
  deepSections: [
    {
      title: "Mobile Browsing Clarity",
      summary: "Most consumer traffic arrives on mobile—navigation and filters must be effortless.",
      points: [
        "Thumb-friendly collection filters and clean search",
        "Readable variant selectors and immediate add-to-cart clarity",
        "Fast-loading responsive product imagery",
      ],
    },
    {
      title: "App Hygiene & Speed",
      summary: "Piling on overlapping plugins slows every page view and hurts conversion.",
      points: [
        "Replace heavy scripts with lean native theme sections where practical",
        "Clean up leftover app code after uninstalls",
        "Prioritize above-the-fold product media loading",
      ],
    },
    {
      title: "Search & Merchandising Foundations",
      summary: "Make collections and products easy for both shoppers and search engines to parse.",
      points: [
        "Clean collection hierarchy and internal linking",
        "Structured product titles, descriptions, and alt text",
        "Alignment with technical SEO and short-form product video",
      ],
    },
  ],
  stackCategories: [
    {
      label: "Commerce Platforms",
      items: ["Shopify & Liquid Themes", "Custom Next.js Storefront Frontends", "Responsive Store UI"],
    },
    {
      label: "UX & Optimization",
      items: ["Collection & PDP architecture", "Cart & mobile flow audits", "Image & asset optimization"],
    },
    {
      label: "Growth & Operations",
      items: ["Technical e-commerce SEO", "Analytics & event tracking setup", "AI FAQ & support workflows"],
    },
  ],
  relatedLinks: [
    { label: "SEO & Digital Marketing Services", href: "/services/seo-digital-marketing" },
    { label: "Creative & Short-Form Video Production", href: "/services/creative-content" },
    { label: "E-commerce Industry Solutions", href: "/industries#ecommerce" },
  ],
  faqs: [
    {
      question: "Can you customize our existing Shopify theme instead of rebuilding from scratch?",
      answer:
        "Yes. If your current theme foundation is solid, we audit bottlenecks, clean up unused scripts, and upgrade product/collection templates without disrupting live operations.",
    },
    {
      question: "Do you support stores selling in the US, UK, Canada, or Pakistan?",
      answer:
        "Yes. We configure storefront structure, copy clarity, currency/shipping displays, and regional payment integrations supported by your chosen commerce platform.",
    },
    {
      question: "Can you pair Shopify development with AI support or SEO?",
      answer:
        "Yes—many stores combine storefront refinement with technical SEO cleanup and a grounded AI assistant for recurring shipping, return, and product questions.",
    },
  ],
  ctaTitle: "Ready to Launch or Refine Your Online Store?",
  ctaDescription:
    "Share your store URL or launch plan. We will review storefront UX, speed bottlenecks, and scope next steps clearly.",
  ctaLabel: "Discuss Your Storefront",
};

export default function EcommercePage() {
  return <ServiceDetailLayout config={CONFIG} />;
}
