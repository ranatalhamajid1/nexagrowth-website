import React from "react";
import { SITE_CONFIG } from "../../lib/siteConfig";
import { safeJsonLd } from "../../lib/security";

interface JsonLdProps {
  data: Record<string, unknown>;
}

export function JsonLd({ data }: JsonLdProps) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: safeJsonLd(data) }}
    />
  );
}

export function buildBreadcrumbSchema(items: Array<{ name: string; path: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: `${SITE_CONFIG.brand.domain}${item.path}`,
    })),
  };
}

export function buildServiceSchema(params: {
  name: string;
  description: string;
  path: string;
  serviceType: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: params.name,
    serviceType: params.serviceType,
    description: params.description,
    url: `${SITE_CONFIG.brand.domain}${params.path}`,
    provider: {
      "@id": `${SITE_CONFIG.brand.domain}/#organization`,
    },
    areaServed: [
      { "@type": "Country", name: "United States" },
      { "@type": "Country", name: "United Kingdom" },
      { "@type": "Country", name: "Canada" },
      { "@type": "Country", name: "United Arab Emirates" },
      { "@type": "Country", name: "Pakistan" },
    ],
  };
}

export function buildVideoObjectSchema(params: {
  name: string;
  description: string;
  thumbnailPath: string;
  contentPath: string;
  pagePath: string;
  durationIso: string;
  uploadDate: string;
  width?: number;
  height?: number;
  clips?: Array<{ name: string; start: number; end: number }>;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    name: params.name,
    description: params.description,
    thumbnailUrl: [`${SITE_CONFIG.brand.domain}${params.thumbnailPath}`],
    contentUrl: `${SITE_CONFIG.brand.domain}${params.contentPath}`,
    embedUrl: `${SITE_CONFIG.brand.domain}${params.pagePath}`,
    uploadDate: params.uploadDate,
    duration: params.durationIso,
    encodingFormat: "video/mp4",
    ...(params.clips ? { hasPart: params.clips.map((c) => ({
      "@type": "Clip", name: c.name, startOffset: c.start, endOffset: c.end,
      url: `${SITE_CONFIG.brand.domain}${params.pagePath}?t=${c.start}`,
    })) } : {}),
    width: params.width ?? 1920,
    height: params.height ?? 1080,
    inLanguage: "en",
    isFamilyFriendly: true,
    publisher: {
      "@id": `${SITE_CONFIG.brand.domain}/#organization`,
    },
  };
}

export function buildFaqSchema(
  items: Array<{ question: string; answer: string }>,
  meta: { description?: string; dateCreated?: string } = {}
) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    ...(meta.description ? { description: meta.description } : {}),
    inLanguage: "en",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      text: item.question,
      ...(meta.dateCreated ? { dateCreated: meta.dateCreated } : {}),
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

/** WebPage node with author, dates and speakable sections (elements with the `speak` class). */
export function buildWebPageSchema(params: {
  path: string;
  name: string;
  description: string;
  datePublished: string;
  dateModified: string;
  type?: string;
}) {
  const url = `${SITE_CONFIG.brand.domain}${params.path}`;
  return {
    "@context": "https://schema.org",
    "@type": params.type ?? "WebPage",
    "@id": `${url}#webpage`,
    url,
    name: params.name,
    description: params.description,
    inLanguage: "en",
    datePublished: params.datePublished,
    dateModified: params.dateModified,
    isPartOf: { "@id": `${SITE_CONFIG.brand.domain}/#website` },
    about: { "@id": `${SITE_CONFIG.brand.domain}/#organization` },
    author: { "@id": `${SITE_CONFIG.brand.domain}/#founder` },
    publisher: { "@id": `${SITE_CONFIG.brand.domain}/#organization` },
    speakable: { "@type": "SpeakableSpecification", cssSelector: ["h1", ".speak"] },
  };
}
