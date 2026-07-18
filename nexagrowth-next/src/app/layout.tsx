import type { Metadata } from "next";
import { Instrument_Serif, Inter } from "next/font/google";
import "./globals.css";
import PageLoader from "../components/PageLoader";
import CustomCursor from "../components/CustomCursor";
import ScrollProgress from "../components/ScrollProgress";
import CookieConsent from "../components/CookieConsent";
import ThemeProvider from "../components/ThemeProvider";
import FloatingContactWidget from "../components/FloatingContactWidget";
import Script from "next/script";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { SITE } from "../lib/seo";

const instrumentSerif = Instrument_Serif({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
});

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: `${SITE.name} — Pakistan's Premium Digital Growth Partner`,
  description: SITE.description,
  metadataBase: new URL(SITE.url),
  icons: {
    icon: SITE.logo,
    shortcut: SITE.logo,
    apple: SITE.logo,
  },
  openGraph: {
    title: `${SITE.name} — Pakistan's Premium Digital Growth Partner`,
    description: "Scale your business with premium web development, high-converting SEO, and digital marketing strategies designed for serious results.",
    url: SITE.url,
    siteName: SITE.name,
    images: [
      {
        url: SITE.logo,
        width: 800,
        height: 800,
        alt: `${SITE.name} Logo`,
      },
    ],
    locale: SITE.locale,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE.name} — Pakistan's Premium Digital Growth Partner`,
    description: "Scale your business with premium web development, high-converting SEO, and digital marketing strategies designed for serious results.",
    images: [SITE.logo],
  },
};

const schemaMarkup = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE.url}/#organization`,
      "name": SITE.name,
      "url": SITE.url,
      "logo": {
        "@type": "ImageObject",
        "url": `${SITE.url}${SITE.logo}`,
        "caption": `${SITE.name} Logo`
      },
      "sameAs": SITE.socials
    },
    {
      "@type": "LocalBusiness",
      "@id": `${SITE.url}/#localbusiness`,
      "name": SITE.name,
      "image": `${SITE.url}${SITE.logo}`,
      "url": SITE.url,
      "telephone": SITE.phone,
      "priceRange": "$$",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": SITE.address.street,
        "addressLocality": SITE.address.city,
        "addressRegion": SITE.address.region,
        "postalCode": SITE.address.postalCode,
        "addressCountry": SITE.address.country
      },
      "openingHoursSpecification": {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        "opens": "09:00",
        "closes": "18:00"
      }
    }
  ]
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${instrumentSerif.variable} h-full antialiased`}
    >
      <head>
        {/* Inline Theme Initializer — sets theme before first paint to prevent flashes without hiding content */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var theme = localStorage.getItem('ng-theme') || 'dark';
                  document.documentElement.setAttribute('data-theme', theme);
                } catch(e) {}
              })();
            `
          }}
        />
        {/* Google Consent Mode V2 — must execute before any gtag/ads scripts */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              (function(){
                var cs = {
                  ad_storage: 'denied',
                  ad_user_data: 'denied',
                  ad_personalization: 'denied',
                  analytics_storage: 'denied'
                };
                try {
                  if (localStorage.getItem('ng-cookie-consent') === 'accepted') {
                    cs.ad_storage = 'granted';
                    cs.ad_user_data = 'granted';
                    cs.ad_personalization = 'granted';
                    cs.analytics_storage = 'granted';
                  }
                } catch(e) {}
                gtag('consent', 'default', cs);
              })();
            `
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(schemaMarkup)
          }}
        />
        {/* Google AdSense — Must be statically in <head> for AdSense Crawler Verification */}
        <script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-6061397831292993"
          crossOrigin="anonymous"
          dangerouslySetInnerHTML={{
            __html: "/* AdSense Verification */"
          }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-background text-foreground selection:bg-accent-teal/30 selection:text-white overflow-x-hidden">
        {/* Google Analytics (gtag.js) */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-FVCXYCKEVN"
          strategy="lazyOnload"
        />
        <Script id="google-analytics" strategy="lazyOnload">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-FVCXYCKEVN');
          `}
        </Script>

        <ThemeProvider>
          <PageLoader />
          <CustomCursor />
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
