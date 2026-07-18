import React from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import type { Metadata } from "next";
import { 
  Wrench, 
  MapPin, 
  TrendingUp, 
  Sparkles, 
  ArrowRight, 
  Target, 
  BookOpen, 
  Clock, 
  Search, 
  QrCode, 
  ChevronRight, 
  Code,
  FileText,
  Camera,
  Send,
  Zap,
  MessageSquare
} from "lucide-react";
import Background from "../components/Background";
import Navigation from "../components/Navigation";
import Footer from "../components/Footer";
import Trust from "../components/Trust";
import Services from "../components/Services";
import PricingPreview from "../components/PricingPreview";
import TechStack from "../components/TechStack";
import ServiceMarquee from "../components/ServiceMarquee";
import MagneticButton from "../components/MagneticButton";
import { buildPageMetadata } from "../lib/seo";

// Lazy loaded below-the-fold components
const LocalSeoSection = dynamic(() => import("../components/LocalSeoSection"));
const HomeContactForm = dynamic(() => import("../components/HomeContactForm"));
const NewsletterForm = dynamic(() => import("../components/NewsletterForm"));
const Portfolio = dynamic(() => import("../components/Portfolio"));
const Testimonials = dynamic(() => import("../components/Testimonials"));
const AboutOrbit = dynamic(() => import("../components/AboutOrbit"));

export const runtime = "edge";

export const metadata: Metadata = buildPageMetadata({
  title: "Premium Web, SaaS, AI Automation & SEO Agency",
  description: "Scale your business with Awwwards-level web development, e-commerce systems, high-converting SEO, digital marketing, and premium branding.",
  path: "/",
});

export default function Home() {
  return (
    <div className="relative z-10 min-h-screen flex flex-col scroll-smooth">
      <Background />
      <Navigation activeRoute="home" />

      {/* ── Section 1: Cinematic Hero ── */}
      <main className="w-full relative z-20">
        <section className="mx-auto max-w-[1100px] min-h-[85vh] px-6 py-16 md:py-24 flex flex-col items-center justify-center text-center">
          {/* Eyebrow Pill */}
          <div 
            className="inline-flex items-center gap-2 text-[12px] font-semibold text-accent px-4 py-1.5 rounded-full glass tracking-[0.06em] uppercase mb-7 fade-rise-eyebrow"
            role="text"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" aria-hidden="true" />
            Pakistan&apos;s Technology & Growth Partner
          </div>

          {/* Editorial Display Headline */}
          <h1 className="font-serif text-[48px] sm:text-[68px] md:text-[90px] font-normal leading-[1.0] tracking-[-2px] text-foreground mb-6 max-w-[900px] fade-rise-headline">
            We build software.<br />
            <span className="font-serif italic text-foreground/60">We scale your growth.</span>
          </h1>

          {/* Subheadline description */}
          <p className="text-[15px] sm:text-[17px] md:text-[18px] font-normal text-foreground/60 leading-[1.7] max-w-[680px] mb-11 fade-rise-subheadline">
            We design high-performance custom websites, scale production SaaS applications, deploy custom AI chatbot automations, and drive organic traffic through technical SEO. Built to convert.
          </p>

          {/* Actions Button Panel */}
          <div className="flex items-center justify-center gap-3.5 flex-wrap mb-18 fade-rise-ctas">
            <MagneticButton strength={0.25}>
              <a 
                href="#contact"
                className="font-sans text-[14.5px] font-semibold text-[#001f3d] bg-white px-7 py-3.5 rounded-full flex items-center gap-2 hover:scale-[1.04] hover:translate-y-[-1px] hover:shadow-[0_12px_40px_rgba(255,255,255,0.18)] active:scale-100 transition-all duration-300"
              >
                <span>Get Free Growth Audit</span>
                <svg className="w-[15px] h-[15px] transition-transform duration-300 transform group-hover:translate-x-0.5" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M3 8h10M9 4l4 4-4 4" />
                </svg>
              </a>
            </MagneticButton>

            <Link 
              href="/portfolio" 
              className="font-sans text-[14.5px] font-normal text-foreground px-7 py-3.5 rounded-full flex items-center gap-2 glass border border-glass-border hover:bg-glass-hover hover:scale-[1.03] transition-all duration-300"
            >
              <svg width="15" height="15" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <circle cx="8" cy="8" r="6" />
                <path d="M8 5v3l2 2" />
              </svg>
              <span>See Selected Works</span>
            </Link>
          </div>

          {/* Metrics Cards grid */}
          <div className="flex gap-3.5 justify-center flex-wrap fade-rise-metrics" role="list" aria-label="Key highlights">
            <div className="metric-card glass" role="listitem">
              <div className="metric-icon teal" aria-hidden="true">
                <Wrench size={18} />
              </div>
              <div className="metric-text text-left">
                <strong>50+ Free Tools</strong>
                <span>SEO, developers, calculations</span>
              </div>
            </div>

            <div className="metric-card glass" role="listitem">
              <div className="metric-icon gold" aria-hidden="true">
                <MapPin size={18} />
              </div>
              <div className="metric-text text-left">
                <strong>Nationwide Reach</strong>
                <span>Lahore, Karachi, Islamabad</span>
              </div>
            </div>

            <div className="metric-card glass" role="listitem">
              <div className="metric-icon blue" aria-hidden="true">
                <TrendingUp size={18} />
              </div>
              <div className="metric-text text-left">
                <strong>95+ PageSpeed</strong>
                <span>Speed guarantee commitment</span>
              </div>
            </div>
          </div>
        </section>

        {/* ── Section 2: Trust Strip & Logos ── */}
        <Trust />

        {/* ── Section 3: City-Specific Local SEO ── */}
        <LocalSeoSection />

        {/* ── Section 4: Services Architecture ── */}
        <Services />

        {/* ── Section 5: Portfolio Showcase ── */}
        <Portfolio />

        {/* ── Section 6: Case Studies Mockups ── */}
        <section className="mx-auto max-w-[900px] px-6 py-20 border-t border-glass-border" id="case-studies">
          <div className="text-center flex flex-col items-center mb-16">
            <div className="inline-flex items-center gap-2 text-[12px] font-medium text-accent px-4 py-1.5 rounded-full glass tracking-[0.06em] uppercase mb-4">
              <Sparkles size={12} className="text-accent animate-pulse" />
              Verified Metrics
            </div>
            <h2 className="font-serif text-4xl sm:text-5xl text-foreground font-normal mb-4">
              Detailed Case Studies
            </h2>
            <p className="text-[14.5px] text-foreground/60 leading-relaxed max-w-[500px]">
              Actual business reports featuring real problems, tailored growth strategies, timelines, and measurable outcomes.
            </p>
          </div>

          <div className="flex flex-col gap-12">
            {[
              {
                title: "LuxeVibe Fashion: From Low ROAS to 280% Growth",
                catBadge: "E-Commerce · Paid Ads",
                problem: "LuxeVibe Fashion was spending PKR 50,000/month on Facebook boosted posts but only generating PKR 70,000 in monthly revenue (1.4x ROAS). They had no retargeting funnels or clean photography.",
                results: [
                  { val: "+280%", lbl: "ROAS Improvement" },
                  { val: "PKR 550K", lbl: "Monthly Revenue" },
                  { val: "-42%", lbl: "Cost Per Purchase" },
                ],
              },
              {
                title: "Karachi Restaurant Chain: 45% More Walk-Ins in 60 Days",
                catBadge: "Local SEO & Social",
                problem: "A popular food brand with three branches was struggling with local foot traffic. They lacked Google My Business profiles, active branch maps reviews, or consistent reels content.",
                results: [
                  { val: "+45%", lbl: "Walk-In Traffic" },
                  { val: "320+", lbl: "Google Reviews" },
                  { val: "#1 Rank", lbl: "Maps Placement" },
                ],
              },
            ].map((cs, idx) => (
              <div 
                key={idx}
                className="glass rounded-[20px] overflow-hidden border border-glass-border bg-glass-bg shadow-md transition-all duration-300 hover:border-accent/20"
              >
                <div className="px-5 py-3.5 flex items-center gap-1.5 bg-glass-hover border-b border-glass-border select-none">
                  <div className="w-2 h-2 rounded-full bg-[#f43f5e]" />
                  <div className="w-2 h-2 rounded-full bg-[#fbbf24]" />
                  <div className="w-2 h-2 rounded-full bg-[#10b981]" />
                </div>
                <div className="p-8">
                  <span className="inline-block text-[10px] font-bold text-accent tracking-wider uppercase bg-accent/10 border border-accent/20 px-3 py-1 rounded-full mb-4">
                    {cs.catBadge}
                  </span>
                  <h3 className="text-xl md:text-2xl font-serif text-foreground font-normal mb-4 tracking-tight">
                    {cs.title}
                  </h3>
                  <p className="text-[14.5px] text-foreground/60 leading-relaxed mb-6">
                    <strong>The Challenge:</strong> {cs.problem}
                  </p>

                  <div className="grid grid-cols-3 gap-4 border-t border-glass-border pt-6">
                    {cs.results.map((r, i) => (
                      <div key={i} className="text-center">
                        <div className="text-xl md:text-2xl font-bold font-serif bg-gradient-to-r from-accent to-accent-glow bg-clip-text text-transparent">
                          {r.val}
                        </div>
                        <div className="text-[9px] text-foreground/40 tracking-wider uppercase mt-1 leading-tight">
                          {r.lbl}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link 
              href="/case-studies"
              className="inline-flex items-center gap-2 text-[14px] font-medium text-foreground px-7 py-3 rounded-full glass border border-glass-border hover:bg-glass-hover hover:scale-[1.02] transition-all duration-300"
            >
              <span>See All Case Studies</span>
              <ArrowRight size={14} />
            </Link>
          </div>
        </section>

        {/* ── Section 7: Founder Panel ── */}
        <section className="mx-auto max-w-[820px] px-6 py-20 border-t border-glass-border" id="about">
          <div className="text-center flex flex-col items-center mb-16">
            <div className="inline-flex items-center gap-2 text-[12px] font-medium text-accent px-4 py-1.5 rounded-full glass tracking-[0.06em] uppercase mb-4">
              <Sparkles size={12} className="text-accent animate-pulse" />
              The Founder
            </div>
            <h2 className="font-serif text-4xl sm:text-5xl text-foreground font-normal mb-4">
              Meet Head of Growth
            </h2>
          </div>

          <div
            className="glass p-8 md:p-12 rounded-[24px] border border-accent/20 relative overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.3)]"
            style={{
              background: "linear-gradient(135deg, rgba(32, 210, 190, 0.05) 0%, rgba(139, 92, 246, 0.03) 100%)",
            }}
          >
            {/* Glow border top */}
            <div className="absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-accent to-accent-glow" />

            <div className="flex-shrink-0 flex items-center justify-center overflow-visible">
              <AboutOrbit />
            </div>

            <div className="flex-grow text-center md:text-left mt-8 md:mt-12 flex flex-col justify-center items-center">
              <span className="text-[10px] font-bold text-accent tracking-[0.15em] uppercase block mb-1">
                Founder & Head of Growth
              </span>
              <h3 className="text-2xl md:text-3xl font-serif font-normal text-foreground mb-4">
                Rana Talha Majid
              </h3>
              <p className="text-[14.5px] text-foreground/80 leading-relaxed mb-6 italic text-center max-w-[560px]">
                &ldquo;Generic code and slow page loads kill conversions. We build modular Next.js platforms, secure databases, and AI chatbots to convert cold search traffic into high-value clients.&rdquo;
              </p>
              <div className="flex flex-wrap justify-center gap-3">
                <a
                  href="https://linkedin.com/in/rana-muhammad-talha-majid-25233228b"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[12.5px] font-medium text-foreground bg-glass-bg border border-glass-border hover:border-foreground/20 px-5 py-2.5 rounded-full transition-all hover:bg-glass-hover"
                >
                  <svg className="w-3 h-3 text-sky-400 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                  </svg>
                  <span>LinkedIn Profile</span>
                </a>
                <Link 
                  href="/about"
                  className="inline-flex items-center gap-1.5 text-[12.5px] font-medium text-accent bg-accent/10 border border-accent/20 hover:border-accent/40 px-5 py-2.5 rounded-full transition-all"
                >
                  <span>Learn Our Story</span>
                  <ArrowRight size={13} />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* ── Section 8: 7-Step Process ── */}
        <section className="mx-auto max-w-[1100px] px-6 py-20 border-t border-glass-border" id="process">
          <div className="text-center flex flex-col items-center mb-16">
            <div className="inline-flex items-center gap-2 text-[12px] font-medium text-accent px-4 py-1.5 rounded-full glass tracking-[0.06em] uppercase mb-4">
              <Target size={12} className="text-accent animate-pulse" />
              Our Methodology
            </div>
            <h2 className="font-serif text-4xl sm:text-5xl text-foreground font-normal mb-4">
              Your Growth Is Our Mission
            </h2>
            <p className="text-[14.5px] text-foreground/60 leading-relaxed max-w-[500px]">
              A proven, systematic 7-step engineering roadmap to scale your brand with confidence.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4 relative">
            {[
              {
                step: "01",
                title: "Discovery",
                desc: "Deep-dive audit of technical speeds, keywords, and CAC.",
                icon: <Search size={18} />,
              },
              {
                step: "02",
                title: "Strategy",
                desc: "Custom roadmap planning APIs, clusters, and funnels.",
                icon: <FileText size={18} />,
              },
              {
                step: "03",
                title: "Design",
                desc: "High-fidelity wireframes and functional UX concepts.",
                icon: <Camera size={18} />,
              },
              {
                step: "04",
                title: "Development",
                desc: "Senior engineering writing scalable React/Shopify code.",
                icon: <Code size={18} />,
              },
              {
                step: "05",
                title: "Testing",
                desc: "Lighthouse audit and strict core web vitals check.",
                icon: <Zap size={18} />,
              },
              {
                step: "06",
                title: "Launch",
                desc: "Secure SSL deployment with tracking analytics.",
                icon: <Send size={18} />,
              },
              {
                step: "07",
                title: "Growth",
                desc: "Compounding SEO authority and A/B campaign checks.",
                icon: <TrendingUp size={18} />,
              },
            ].map((item, idx) => (
              <div
                key={idx}
                className="glass p-5 rounded-[20px] border border-glass-border hover:border-accent/30 bg-glass-bg text-center flex flex-col items-center group hover:translate-y-[-2px] transition-all duration-300 relative"
              >
                <div className="w-10 h-10 rounded-xl bg-accent/15 border border-accent/25 text-accent flex items-center justify-center mb-3 group-hover:scale-105 transition-transform duration-300">
                  {item.icon}
                </div>
                <div className="text-[9px] font-bold text-accent tracking-widest uppercase mb-1">
                  Step {item.step}
                </div>
                <h3 className="text-[15px] font-serif text-foreground font-semibold mb-1 group-hover:text-accent transition-colors">
                  {item.title}
                </h3>
                <p className="text-[11px] text-foreground/50 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* ── Section 9: Online Tools Showcase Banner ── */}
        <section className="mx-auto max-w-[1100px] px-6 py-20 border-t border-glass-border" id="tools">
          <div className="text-center flex flex-col items-center mb-16">
            <div className="inline-flex items-center gap-2 text-[12px] font-medium text-accent px-4 py-1.5 rounded-full glass tracking-[0.06em] uppercase mb-4">
              <Wrench size={12} className="text-accent animate-pulse" />
              100% Free Utilities
            </div>
            <h2 className="font-serif text-4xl sm:text-5xl text-foreground font-normal mb-4">
              Free Marketing Tools
            </h2>
            <p className="text-[14.5px] text-foreground/60 leading-relaxed max-w-[500px]">
              No credit card, no signups. Instant utility web tools for SEO metrics, copy creation, design grids, and calculations.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                title: "Meta Tag Generator",
                desc: "Generate perfect SEO meta tags, Open Graph, and Twitter cards for any page.",
                icon: <Search size={18} />,
                url: "/tools/meta-tag-generator",
                emoji: "🏷️",
              },
              {
                title: "QR Code Generator",
                desc: "Create and download QR codes for URLs, text, or any data instantly.",
                icon: <QrCode size={18} />,
                url: "/tools/qr-code-generator",
                emoji: "📱",
              },
              {
                title: "CSS Gradient Generator",
                desc: "Build beautiful gradients visually and copy production-ready CSS code.",
                icon: <Sparkles size={18} />,
                url: "/tools/css-gradient-generator",
                emoji: "🌈",
              },
            ].map((t, idx) => (
              <div 
                key={idx}
                className="glass p-6 rounded-[20px] border border-glass-border hover:border-accent/40 bg-glass-bg flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-9 h-9 rounded-lg bg-accent/15 border border-accent/25 text-accent flex items-center justify-center">
                      {t.icon}
                    </div>
                    <span className="text-lg">{t.emoji}</span>
                  </div>
                  <h3 className="text-lg font-serif text-foreground font-normal mb-2 tracking-tight group-hover:text-accent transition-colors">
                    {t.title}
                  </h3>
                  <p className="text-[12.5px] text-foreground/60 leading-relaxed mb-5">
                    {t.desc}
                  </p>
                </div>
                <Link 
                  href={t.url}
                  className="inline-flex items-center gap-1.5 text-[12.5px] font-medium text-accent hover:text-foreground transition-colors self-start"
                >
                  <span>Use Free Tool →</span>
                </Link>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link 
              href="/tools"
              className="inline-flex items-center gap-2 text-[14px] font-medium text-foreground px-7 py-3 rounded-full glass border border-glass-border hover:bg-glass-hover hover:scale-[1.02] transition-all duration-300"
            >
              <span>Explore All 50+ Tools</span>
              <ArrowRight size={14} />
            </Link>
          </div>
        </section>

        {/* ── Section 10: Blogs Hub Preview ── */}
        <section className="mx-auto max-w-[1100px] px-6 py-20 border-t border-glass-border" id="blog">
          <div className="text-center flex flex-col items-center mb-16">
            <div className="inline-flex items-center gap-2 text-[12px] font-medium text-accent px-4 py-1.5 rounded-full glass tracking-[0.06em] uppercase mb-4">
              <BookOpen size={12} className="text-accent animate-pulse" />
              SEO Growth Journal
            </div>
            <h2 className="font-serif text-4xl sm:text-5xl text-foreground font-normal mb-4">
              Latest Growth Insights
            </h2>
            <p className="text-[14.5px] text-foreground/60 leading-relaxed max-w-[500px]">
              Expert insights on SEO, paid campaigns, and digital growth strategies.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: "Digital Marketing Strategies in Pakistan 2026",
                desc: "Practical tactics for SEO, Facebook Ads, content, and lead generation that work in the Pakistani market.",
                cat: "Strategy",
                time: "10 min read",
                url: "/blog/digital-marketing-strategies-pakistan-2026",
              },
              {
                title: "What Is Growth Marketing in Pakistan?",
                desc: "Learn how growth marketing connects acquisition, activation, retention, and referrals for compounding results.",
                cat: "Growth",
                time: "8 min read",
                url: "/blog/what-is-growth-marketing-pakistan-2026",
              },
              {
                title: "How to Choose a Digital Marketing Agency",
                desc: "Red flags, smart questions, and a practical framework for hiring the right agency with confidence.",
                cat: "Guide",
                time: "7 min read",
                url: "/blog/how-to-choose-digital-marketing-agency-pakistan-2026",
              },
              {
                title: "SEO vs Paid Ads: Which Is Better?",
                desc: "Compare speed, cost, and long-term value to decide where your marketing budget should go first.",
                cat: "SEO",
                time: "9 min read",
                url: "/blog/seo-vs-paid-ads-pakistan-2026",
              },
            ].map((post, idx) => (
              <div 
                key={idx}
                className="glass p-6 rounded-[20px] border border-glass-border hover:border-accent/40 bg-glass-bg flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between gap-4 mb-4">
                    <span className="text-[9px] font-bold text-accent tracking-wider uppercase bg-accent/10 border border-accent/20 px-2.5 py-0.5 rounded-md">
                      {post.cat}
                    </span>
                    <div className="flex items-center gap-1 text-[10px] text-foreground/45">
                      <Clock size={10} />
                      <span>{post.time}</span>
                    </div>
                  </div>
                  <h3 className="text-[16px] font-serif text-foreground font-semibold mb-2 tracking-tight group-hover:text-accent transition-colors leading-tight">
                    {post.title}
                  </h3>
                  <p className="text-[12.5px] text-foreground/60 leading-relaxed mb-5">
                    {post.desc}
                  </p>
                </div>
                <Link 
                  href={post.url}
                  className="inline-flex items-center gap-1.5 text-[12.5px] font-medium text-accent hover:text-foreground transition-colors self-start"
                >
                  <span>Read Article</span>
                  <ArrowRight size={13} />
                </Link>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link 
              href="/blog"
              className="inline-flex items-center gap-2 text-[14px] font-medium text-foreground px-7 py-3 rounded-full glass border border-glass-border hover:bg-glass-hover hover:scale-[1.02] transition-all duration-300"
            >
              <span>View All Articles</span>
              <ArrowRight size={14} />
            </Link>
          </div>
        </section>

        {/* ── Pricing Preview Section ── */}
        <PricingPreview />

        {/* ── Testimonials Section ── */}
        <Testimonials />

        {/* ── Tech Stack Section ── */}
        <TechStack />

        {/* ── Section 11: Newsletter Subscription ── */}
        <NewsletterForm />

        {/* ── Section 12: Partners Logo Strip ── */}
        <section className="mx-auto max-w-[1100px] px-6 py-16 border-t border-glass-border overflow-hidden">
          <div className="text-center mb-10">
            <h2 className="text-[12px] font-semibold text-foreground/40 tracking-[0.2em] uppercase">
              Our Partners & Platforms
            </h2>
          </div>
          <div className="opacity-40 hover:opacity-75 transition-opacity duration-500">
            <ServiceMarquee
              items={["GOOGLE ADS", "META ADS", "TIKTOK ADS", "SHOPIFY DEVELOPMENT", "CLOUDFLARE SYSTEMS", "SEMRUSH METRICS", "SEO OUTREACH"]}
              speed={22}
              className="text-[13px] md:text-[14px] font-sans font-bold tracking-[0.12em] text-foreground py-3 border-y border-glass-border"
            />
          </div>
        </section>

        {/* ── Section 13: FAQ Preview ── */}
        <section className="mx-auto max-w-[800px] px-6 py-20 border-t border-glass-border" id="faq">
          <div className="text-center flex flex-col items-center mb-12">
            <div className="inline-flex items-center gap-2 text-[12px] font-medium text-accent px-4 py-1.5 rounded-full glass tracking-[0.06em] uppercase mb-4">
              <MessageSquare size={12} className="text-accent animate-pulse" />
              Quick Answers
            </div>
            <h2 className="font-serif text-4xl sm:text-5xl text-foreground font-normal mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-[14.5px] text-foreground/60 leading-relaxed max-w-[500px]">
              Quick answers to common questions about NexaGrowth&apos;s tools, services, and platform.
            </p>
          </div>

          <div className="flex flex-col gap-4">
            {[
              {
                q: "Are all NexaGrowth tools really free?",
                a: "Yes! All tools on NexaGrowth are 100% free to use with no signup, no limits, and no hidden charges. Every tool runs entirely in your browser — we never store or send your data anywhere.",
              },
              {
                q: "What types of tools does NexaGrowth offer?",
                a: "We offer tools across 7 categories: SEO tools (meta tag generator, slug generator), AI tools (caption generator), text tools (word counter, case converter), developer tools (password generator, QR code maker), finance calculators, health calculators, and utility tools.",
              },
              {
                q: "Is my data safe when using your tools?",
                a: "Absolutely. All NexaGrowth tools process data 100% client-side in your browser. We never send, store, or log any data you enter. Your passwords, texts, and calculations stay on your device — always.",
              },
              {
                q: "Does NexaGrowth offer software & growth services too?",
                a: "Yes! Beyond our free tools, NexaGrowth is a premium growth and technology agency. We offer custom web development, scalable SaaS application builds, AI chatbot integrations, and technical SEO growth services.",
              },
            ].map((faq, idx) => (
              <details
                key={idx}
                className="glass rounded-[16px] border border-glass-border hover:border-accent/20 transition-all duration-300 group"
              >
                <summary className="px-6 py-5 cursor-pointer text-[15px] font-medium text-foreground/90 flex items-center justify-between gap-4 list-none [&::-webkit-details-marker]:hidden">
                  <span>{faq.q}</span>
                  <ChevronRight size={16} className="text-foreground/35 group-open:rotate-90 transition-transform duration-300 flex-shrink-0" />
                </summary>
                <div className="px-6 pb-5 text-[14px] text-foreground/60 leading-relaxed border-t border-glass-border pt-4">
                  {faq.a}
                </div>
              </details>
            ))}
          </div>

          <div className="text-center mt-8">
            <Link
              href="/faq"
              className="inline-flex items-center gap-2 text-[13px] font-medium text-accent hover:text-foreground transition-colors"
            >
              <span>View All FAQs</span>
              <ArrowRight size={13} />
            </Link>
          </div>
        </section>

        {/* ── Section 14: High-Converting Contact Strategy Form ── */}
        <HomeContactForm />

        {/* ── Services Keyword Marquee Banner ── */}
        <div className="w-full bg-accent/5 py-4 border-y border-accent/20 select-none overflow-hidden mt-6 mb-12">
          <ServiceMarquee
            items={[
              "WEB DEVELOPMENT", 
              "SAAS ARCHITECTURE", 
              "AI AUTOMATION", 
              "SEARCH ENGINE OPTIMIZATION", 
              "FREE UTILITY TOOLS", 
              "EXPERT INSIGHT ARTICLES", 
              "SPEED PERFORMANCE GUARANTEE", 
              "ZERO BACKEND BLOCKAGES"
            ]}
            speed={35}
            separator="✦"
            className="text-[13px] md:text-[14px] font-sans font-black tracking-widest text-accent uppercase"
          />
        </div>
      </main>

      <Footer />
    </div>
  );
}
