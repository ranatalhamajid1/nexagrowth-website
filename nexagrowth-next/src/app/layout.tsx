import type { Metadata, Viewport } from "next";
import { Mona_Sans } from "next/font/google";
import Script from "next/script";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "./globals.css";
import ThemeProvider from "../components/ThemeProvider";
import CookieConsent from "../components/CookieConsent";
import ChatLauncher from "../components/ChatLauncher";
import { SERVICES, SITE_CONFIG } from "../lib/siteConfig";
import { safeJsonLd } from "../lib/security";

const mona = Mona_Sans({
  variable: "--font-mona",
  subsets: ["latin"],
  axes: ["wdth"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#EEEBE6" },
    { media: "(prefers-color-scheme: dark)", color: "#141210" },
  ],
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.brand.domain),
  title: {
    default: "NexaGrowth | Web Development, AI Automation & SEO Agency",
    template: "%s | NexaGrowth",
  },
  description:
      "We build fast websites, AI workflows, online stores and launch films, and help people find you on Google and in AI answers.",
  alternates: {
    canonical: `${SITE_CONFIG.brand.domain}/`,
  },
  other: { "google-adsense-account": "ca-pub-6061397831292993" },
  icons: {
    icon: { url: "/icon-96.png", type: "image/png", sizes: "96x96" },
    apple: { url: "/apple-icon-180.png", sizes: "180x180" },
  },
  openGraph: {
    title: "NexaGrowth | Web Development, AI Automation & SEO Agency",
    description:
      "We build fast websites, AI workflows, online stores and launch films, and help people find you on Google and in AI answers.",
    url: `${SITE_CONFIG.brand.domain}/`,
    siteName: "NexaGrowth",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "NexaGrowth: websites, AI automation, SEO and launch films",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "NexaGrowth | Web Development, AI Automation & SEO Agency",
    description:
      "We build fast websites, AI workflows, online stores and launch films, and help people find you on Google and in AI answers.",
    images: ["/opengraph-image"],
  },
  robots:
    process.env.VERCEL_ENV && process.env.VERCEL_ENV !== "production"
      ? { index: false, follow: false }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            "max-image-preview": "large",
            "max-snippet": -1,
            "max-video-preview": -1,
          },
        },
};

// Runs synchronously before first paint so saved color mode applies with zero flash.
const themeInitScript = `(function(){try{var k='ng-theme';var s=window.localStorage.getItem(k);var t=(s==='light'||s==='notebook'||s==='field-guide')?'light':'dark';document.documentElement.setAttribute('data-theme',t);document.documentElement.style.colorScheme=t;}catch(e){document.documentElement.setAttribute('data-theme','dark');document.documentElement.style.colorScheme='dark';}})();`;

const schemaMarkup = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_CONFIG.brand.domain}/#organization`,
      name: SITE_CONFIG.brand.name,
      url: `${SITE_CONFIG.brand.domain}/`,
      description: SITE_CONFIG.brand.supportingText,
      address: { "@type": "PostalAddress", addressCountry: "PK" },
      email: SITE_CONFIG.contact.email.label,
      telephone: "+923390061165",
      logo: {
        "@type": "ImageObject",
        url: `${SITE_CONFIG.brand.domain}/logo.png`,
        caption: "NexaGrowth",
      },
      founder: {
        "@type": "Person",
        "@id": `${SITE_CONFIG.brand.domain}/#founder`,
        name: SITE_CONFIG.founder.name,
        jobTitle: SITE_CONFIG.founder.role,
        url: SITE_CONFIG.founder.website,
        image: `${SITE_CONFIG.brand.domain}${SITE_CONFIG.founder.photo}`,
        worksFor: { "@id": `${SITE_CONFIG.brand.domain}/#organization` },
        sameAs: [SITE_CONFIG.founder.linkedin, SITE_CONFIG.founder.website],
      },
      contactPoint: {
        "@type": "ContactPoint",
        telephone: "+923390061165",
        contactType: "sales",
        email: SITE_CONFIG.contact.email.label,
        availableLanguage: ["English", "Urdu"],
      },
      sameAs: [
        SITE_CONFIG.contact.instagram.href,
        SITE_CONFIG.contact.facebook.href,
        SITE_CONFIG.contact.linkedin.companyHref,
      ],
      knowsAbout: [
        "Next.js Web Development",
        "SaaS Software Engineering",
        "AI Workflow Automation",
        "Custom AI Agents",
        "Technical SEO",
        "Shopify E-commerce Development",
        "SaaS Product Launch Videos",
        "UI Motion Design",
        "Brand Identity Animation",
      ],
      areaServed: [
        { "@type": "Country", name: "United States" },
        { "@type": "Country", name: "United Kingdom" },
        { "@type": "Country", name: "Canada" },
        { "@type": "Country", name: "United Arab Emirates" },
        { "@type": "Country", name: "Pakistan" },
      ],
    },
    {
      "@type": "ProfessionalService",
      "@id": `${SITE_CONFIG.brand.domain}/#service`,
      name: "NexaGrowth Digital Engineering, SEO & Motion Studio",
      url: `${SITE_CONFIG.brand.domain}/`,
      provider: { "@id": `${SITE_CONFIG.brand.domain}/#organization` },
      telephone: "+923390061165",
      email: SITE_CONFIG.contact.email.label,
      priceRange: "$$",
      areaServed: [
        "United States",
        "United Kingdom",
        "Canada",
        "United Arab Emirates",
        "Pakistan",
      ],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Engineering, Growth & Motion Studio Services",
        itemListElement: [
          ...SERVICES.map((svc) => ({
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: svc.title,
              description: svc.summary,
              url: `${SITE_CONFIG.brand.domain}${svc.href}`,
            },
          })),
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "NexaMotion launch films and UI animation",
              description:
                "Bespoke 2D/2.5D SaaS product launch videos, UI motion design, brand identity reveals, and vertical 9:16 social video adaptations.",
              url: `${SITE_CONFIG.brand.domain}/motion-studio`,
            },
          },
        ],
      },
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_CONFIG.brand.domain}/#website`,
      url: `${SITE_CONFIG.brand.domain}/`,
      name: SITE_CONFIG.brand.name,
      description: "Websites, AI automation, SEO, online stores and launch films by NexaGrowth.",
      potentialAction: {
        "@type": "SearchAction",
        target: { "@type": "EntryPoint", urlTemplate: `${SITE_CONFIG.brand.domain}/tools?q={search_term_string}` },
        "query-input": "required name=search_term_string",
      },
      publisher: { "@id": `${SITE_CONFIG.brand.domain}/#organization` },
      inLanguage: "en",
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-theme="dark"
      suppressHydrationWarning
      className={`${mona.variable} h-full`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <link rel="sitemap" type="application/xml" title="Sitemap" href="/sitemap.xml" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: safeJsonLd(schemaMarkup),
          }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-background text-foreground selection:bg-accent/25 selection:text-foreground overflow-x-clip">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[120] focus:rounded-[12px] focus:bg-[var(--accent)] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-[var(--st-accent-ink)]"
        >
          Skip to main content
        </a>

        {/* Google Analytics (gtag.js) */}
        <Script src="/ga.js" strategy="lazyOnload" />
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-FVCXYCKEVN"
          strategy="lazyOnload"
        />

        {/* Google AdSense */}
        <Script
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-6061397831292993"
          crossOrigin="anonymous"
          strategy="lazyOnload"
        />

        <ThemeProvider>
          {children}
          <ChatLauncher />
          <CookieConsent />
        </ThemeProvider>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
