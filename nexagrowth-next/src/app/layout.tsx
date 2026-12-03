import type { Metadata, Viewport } from "next";
import { Instrument_Serif, Inter, JetBrains_Mono } from "next/font/google";
import Script from "next/script";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "./globals.css";
import ThemeProvider from "../components/ThemeProvider";
import ScrollProgress from "../components/ScrollProgress";
import CookieConsent from "../components/CookieConsent";
import FloatingContactWidget from "../components/FloatingContactWidget";
import { SITE_CONFIG } from "../lib/siteConfig";
import { safeJsonLd } from "../lib/security";

const instrumentSerif = Instrument_Serif({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FAF8F5" },
    { media: "(prefers-color-scheme: dark)", color: "#07080B" },
  ],
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.brand.domain),
  title: {
    default: "NexaGrowth — AI Automation, Web Development & Digital Growth Partner",
    template: "%s | NexaGrowth",
  },
  description:
    "Custom Next.js web development, SaaS software engineering, AI automation & AI agents, Shopify e-commerce, and technical SEO for ambitious businesses in Pakistan, USA, UK, and Canada.",
  alternates: {
    canonical: `${SITE_CONFIG.brand.domain}/`,
  },
  icons: {
    icon: "/logo.png",
    shortcut: "/logo.png",
    apple: "/logo.png",
  },
  openGraph: {
    title: "NexaGrowth — AI Automation, Web Development & Digital Growth Partner",
    description:
      "We engineer high-performance custom websites, production SaaS applications, AI workflow automations, Shopify storefronts, and technical SEO systems.",
    url: `${SITE_CONFIG.brand.domain}/`,
    siteName: "NexaGrowth",
    images: [
      {
        url: "/logo.png",
        width: 800,
        height: 800,
        alt: "NexaGrowth Logo",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "NexaGrowth — AI Automation, Web Development & Digital Growth Partner",
    description:
      "Custom websites, SaaS platforms, AI automation, Shopify e-commerce, and technical SEO built for measurable growth.",
    images: ["/logo.png"],
  },
  robots:
    process.env.VERCEL_ENV && process.env.VERCEL_ENV !== "production"
      ? { index: false, follow: false }
      : { index: true, follow: true },
};

// Runs synchronously before first paint so saved or dark-default theme applies with zero flash.
const themeInitScript = `(function(){try{var k='ng-theme';var s=window.localStorage.getItem(k);var t=(s==='light'||s==='dark')?s:'dark';document.documentElement.setAttribute('data-theme',t);document.documentElement.style.colorScheme=t;}catch(e){document.documentElement.setAttribute('data-theme','dark');}})();`;

const schemaMarkup = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_CONFIG.brand.domain}/#organization`,
      name: SITE_CONFIG.brand.name,
      url: `${SITE_CONFIG.brand.domain}/`,
      description: SITE_CONFIG.brand.supportingText,
      email: SITE_CONFIG.contact.email.label,
      telephone: "+923390061165",
      logo: {
        "@type": "ImageObject",
        url: `${SITE_CONFIG.brand.domain}/logo.png`,
        caption: "NexaGrowth",
      },
      sameAs: [
        SITE_CONFIG.contact.instagram.href,
        SITE_CONFIG.contact.facebook.href,
        SITE_CONFIG.contact.linkedin.companyHref,
      ],
      areaServed: [
        { "@type": "Country", name: "Pakistan" },
        { "@type": "Country", name: "United States" },
        { "@type": "Country", name: "United Kingdom" },
        { "@type": "Country", name: "Canada" },
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_CONFIG.brand.domain}/#website`,
      url: `${SITE_CONFIG.brand.domain}/`,
      name: SITE_CONFIG.brand.name,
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
      className={`${inter.variable} ${instrumentSerif.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: safeJsonLd(schemaMarkup),
          }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-background text-foreground selection:bg-accent/30 selection:text-foreground overflow-x-clip">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[120] focus:rounded-full focus:bg-[var(--accent)] focus:px-5 focus:py-2.5 focus:text-sm focus:font-medium focus:text-white focus:shadow-lg"
        >
          Skip to main content
        </a>

        {/* Google Analytics (gtag.js) */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-FVCXYCKEVN"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-FVCXYCKEVN');
          `}
        </Script>

        {/* Google AdSense */}
        <Script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-6061397831292993"
          crossOrigin="anonymous"
          strategy="afterInteractive"
        />

        <ThemeProvider>
          <ScrollProgress />
          <div className="noise-overlay" aria-hidden="true" />
          {children}
          <FloatingContactWidget />
          <CookieConsent />
        </ThemeProvider>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
