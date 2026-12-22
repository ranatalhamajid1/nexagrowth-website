import React from "react";
import Link from "next/link";
import { Brand } from "./Navigation";
import CopyrightYear from "./CopyrightYear";
import { SITE_CONFIG } from "../lib/siteConfig";

const GROUPS = [
  {
    title: "Services",
    links: [
      ["AI automation", "/services/ai-automation"],
      ["AI agents", "/services/ai-agents"],
      ["Web development", "/services/web-development"],
      ["Custom software", "/services/software-development"],
      ["Shopify and e-commerce", "/services/ecommerce"],
      ["SEO and marketing", "/services/seo-digital-marketing"],
      ["Video and creative", "/services/creative-content"],
      ["NexaMotion films", "/motion-studio"],
    ],
  },
  {
    title: "Company",
    links: [
      ["Our work", "/work"],
      ["About us", "/about"],
      ["Pricing", "/pricing"],
      ["Industries", "/industries"],
      ["Partnerships", "/partnership"],
      ["Careers", "/careers"],
      ["Contact", "/contact"],
    ],
  },
  {
    title: "Learn",
    links: [
      ["Journal", "/blog"],
      ["Free browser tools", "/tools"],
      ["Questions and answers", "/faq"],
      ["Resources", "/resources"],
    ],
  },
] as const;

export default function Footer() {
  const { whatsapp, email, linkedin, instagram, facebook } = SITE_CONFIG.contact;
  return (
    <footer className="foot">
      <div className="wrap">
        <div className="foot-grid">
          <div className="foot-about">
            <Brand />
            <p className="body">Websites, AI workflows, SEO and product films. Based in Pakistan, working online with teams worldwide.</p>
            <ul>
              <li><a href={whatsapp.href} target="_blank" rel="noopener noreferrer">WhatsApp {whatsapp.label}</a></li>
              <li><a href={email.href}>{email.label}</a></li>
            </ul>
          </div>
          {GROUPS.map((g) => (
            <div key={g.title}>
              <h2 id={`footer-${g.title.toLowerCase()}`}>{g.title}</h2>
              <ul>
                {g.links.map(([label, href]) => (
                  <li key={href}><Link href={href}>{label}</Link></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="foot-base">
          <span>© <CopyrightYear /> NexaGrowth</span>
          <ul>
            <li><a href={linkedin.companyHref} target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
            <li><a href={instagram.href} target="_blank" rel="noopener noreferrer">Instagram</a></li>
            <li><a href={facebook.href} target="_blank" rel="noopener noreferrer">Facebook</a></li>
            <li><Link href="/privacy">Privacy</Link></li>
            <li><Link href="/terms">Terms</Link></li>
            <li><Link href="/disclaimer">Disclaimer</Link></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
