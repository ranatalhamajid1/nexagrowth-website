import type { Metadata } from "next";

// ═══════════════════════════════════════════════════════════
// Centralized Site Configuration — Single Source of Truth
// ═══════════════════════════════════════════════════════════

export const SITE = {
  name: "NexaGrowth",
  url: "https://nexagrowth.xyz",
  logo: "/logo.png",
  locale: "en_US",
  twitter: "@nexagrowth",
  description:
    "Scale your business with Awwwards-level web development, e-commerce systems, high-converting SEO, digital marketing, and premium branding. Real results, no fluff.",
  phone: "+923390061165",
  email: "contact@nexagrowth.xyz",
  whatsapp: "https://wa.me/923390061165",
  address: {
    street: "Gulshan E Madina Colony, Near Razabad Chowk, A Block",
    city: "Multan",
    region: "Punjab",
    postalCode: "60000",
    country: "PK",
  },
  socials: [
    "https://www.linkedin.com/company/nexagrowth-agency/",
    "https://www.instagram.com/nexa_growthagency/",
    "https://www.facebook.com/profile.php?id=61575415000689",
  ],
  gtmId: "G-FVCXYCKEVN",
  adsensePub: "ca-pub-6061397831292993",
} as const;

// ═══════════════════════════════════════════════════════════
// Author Registry — Extensible for future team members
// ═══════════════════════════════════════════════════════════

export interface AuthorProfile {
  name: string;
  slug: string;
  role: string;
  initials: string;
  bio: string;
  shortBio: string;
  expertise: string[];
  socials: { platform: string; url: string; label: string }[];
  location: { city: string; region: string; country: string };
}

export const AUTHORS: Record<string, AuthorProfile> = {
  "talha-majid": {
    name: "Rana Talha Majid",
    slug: "talha-majid",
    role: "Founder & Digital Marketing Specialist",
    initials: "RTM",
    bio: "A Computer Science student and self-taught web developer turned digital growth strategist. Founded NexaGrowth to help Pakistani businesses grow through data-driven SEO, paid advertising, and conversion-focused web development.",
    shortBio:
      "CS student turned digital marketer, specializing in SEO, paid advertising, and conversion-focused web development for Pakistani businesses.",
    expertise: [
      "Search Engine Optimization",
      "Facebook & Meta Ads",
      "Google Ads",
      "Web Development",
      "Content Marketing",
      "Social Media Marketing",
      "Analytics & Data",
      "Influencer Management",
    ],
    socials: [
      {
        platform: "LinkedIn",
        url: "https://linkedin.com/in/rana-muhammad-talha-majid-25233228b",
        label: "LinkedIn",
      },
      {
        platform: "Instagram",
        url: "https://www.instagram.com/nexa_growthagency/",
        label: "Instagram",
      },
      {
        platform: "Facebook",
        url: "https://www.facebook.com/profile.php?id=61575415000689",
        label: "Facebook",
      },
    ],
    location: { city: "Multan", region: "Punjab", country: "PK" },
  },
};

/** Get the primary/default author. */
export function getPrimaryAuthor(): AuthorProfile {
  return AUTHORS["talha-majid"];
}

// ═══════════════════════════════════════════════════════════
// Dynamic Metadata Factory
// ═══════════════════════════════════════════════════════════

interface PageMetaOptions {
  title: string;
  description: string;
  path: string;
  ogType?: "website" | "article" | "profile";
  noIndex?: boolean;
}

/** Build Next.js Metadata object from page-level inputs + site config. */
export function buildPageMetadata({
  title,
  description,
  path,
  ogType = "website",
  noIndex = false,
}: PageMetaOptions): Metadata {
  const url = `${SITE.url}${path}`;
  const fullTitle = `${title} | ${SITE.name}`;

  return {
    title: fullTitle,
    description,
    ...(noIndex && { robots: { index: false, follow: false } }),
    alternates: { canonical: url },
    openGraph: {
      title: fullTitle,
      description,
      url,
      siteName: SITE.name,
      locale: SITE.locale,
      type: ogType,
      images: [
        {
          url: `${SITE.url}${SITE.logo}`,
          width: 800,
          height: 800,
          alt: `${SITE.name} Logo`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [`${SITE.url}${SITE.logo}`],
    },
  };
}

// ═══════════════════════════════════════════════════════════
// JSON-LD Schema Builders
// ═══════════════════════════════════════════════════════════

export type SchemaObject = Record<string, unknown>;

/** Build a BreadcrumbList schema from an ordered list of crumbs. */
export function buildBreadcrumbSchema(
  crumbs: { name: string; path: string }[]
): SchemaObject {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      item: `${SITE.url}${c.path}`,
    })),
  };
}

/** Build a ProfilePage schema from an author profile. */
export function buildProfilePageSchema(author: AuthorProfile): SchemaObject {
  return {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    mainEntity: {
      "@type": "Person",
      name: author.name,
      jobTitle: author.role,
      description: author.shortBio,
      url: `${SITE.url}/authors/${author.slug}`,
      worksFor: {
        "@type": "Organization",
        name: SITE.name,
        url: SITE.url,
      },
      sameAs: author.socials.map((s) => s.url),
      knowsAbout: author.expertise,
      address: {
        "@type": "PostalAddress",
        addressLocality: author.location.city,
        addressRegion: author.location.region,
        addressCountry: author.location.country,
      },
    },
  };
}

/** Build a ContactPage schema from site config. */
export function buildContactPageSchema(): SchemaObject {
  return {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: `Contact ${SITE.name}`,
    url: `${SITE.url}/contact`,
    description: `Contact ${SITE.name} for digital marketing services in Pakistan.`,
    mainEntity: {
      "@type": "Organization",
      name: SITE.name,
      url: SITE.url,
      telephone: SITE.phone,
      email: SITE.email,
      address: {
        "@type": "PostalAddress",
        streetAddress: SITE.address.street,
        addressLocality: SITE.address.city,
        addressRegion: SITE.address.region,
        postalCode: SITE.address.postalCode,
        addressCountry: SITE.address.country,
      },
      contactPoint: {
        "@type": "ContactPoint",
        telephone: SITE.phone,
        contactType: "Customer Service",
        areaServed: SITE.address.country,
        availableLanguage: ["English", "Urdu"],
      },
    },
  };
}

/** Build an Article schema from blog post data + author. */
export function buildArticleSchema(
  post: {
    title: string;
    description: string;
    headline: string;
    date: string;
    slug: string;
  },
  author: AuthorProfile
): SchemaObject {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.headline,
    description: post.description,
    url: `${SITE.url}/blog/${post.slug}`,
    datePublished: post.date,
    dateModified: new Date().toISOString().split("T")[0],
    author: {
      "@type": "Person",
      name: author.name,
      url: `${SITE.url}/authors/${author.slug}`,
    },
    publisher: {
      "@type": "Organization",
      name: SITE.name,
      url: SITE.url,
      logo: {
        "@type": "ImageObject",
        url: `${SITE.url}${SITE.logo}`,
      },
    },
  };
}

/** Inject a JSON-LD script tag (use in server components). */
export function JsonLd({ data }: { data: SchemaObject | SchemaObject[] }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
