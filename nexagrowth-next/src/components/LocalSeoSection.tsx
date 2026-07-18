"use client";
import React, { useState } from "react";
import Link from "next/link";
import { MapPin, CheckCircle2, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const cities = [
  {
    name: "Multan",
    emoji: "🏛️",
    desc: "Our home base. We help local businesses generate consistent leads through organic search presence, local SEO clusters, and custom dashboards.",
    points: ["Local search maps ranking", "Next.js performance sites", "Automated lead alerts"],
  },
  {
    name: "Lahore",
    emoji: "🏙️",
    desc: "For competitive Lahore businesses, we design high-converting e-commerce web portals, custom software platforms, and search SEO strategies.",
    points: ["Shopify & React e-commerce", "SaaS dashboard platforms", "High-conversion checkout design"],
  },
  {
    name: "Karachi",
    emoji: "🌊",
    desc: "We scale Karachi enterprises with custom web systems built for scale, workflow automation bots, and full-funnel search performance.",
    points: ["Bespoke API integrations", "AI chatbot assistants", "Technical speed optimization"],
  },
  {
    name: "Islamabad",
    emoji: "🏔️",
    desc: "For tech and B2B brands, we build custom SaaS MVPs, technical SEO architectures, and automated customer qualification pipelines.",
    points: ["MVP software engineering", "CRM database integrations", "SEO keyword authority plans"],
  },
];

export default function LocalSeoSection() {
  const [activeCity, setActiveCity] = useState(0);

  return (
    <section className="mx-auto max-w-[1100px] px-6 py-20 border-t border-glass-border" id="locations">
      <div className="text-center flex flex-col items-center mb-14">
        <div className="inline-flex items-center gap-2 text-[12px] font-medium text-accent px-4 py-1.5 rounded-full glass tracking-[0.06em] uppercase mb-4">
          <MapPin size={12} className="text-accent animate-pulse" />
          Nationwide Reach
        </div>
        <h2 className="font-serif text-4xl sm:text-5xl text-foreground font-normal mb-4">
          We Grow Brands Across Pakistan
        </h2>
        <p className="text-[14.5px] text-foreground/60 leading-relaxed max-w-[560px]">
          Based in Multan and trusted nationwide, NexaGrowth helps brands in Lahore, Karachi, Islamabad, and beyond grow through custom React code, AI systems, and technical SEO.
        </p>
      </div>

      {/* City Tabs */}
      <div className="flex justify-center gap-2 mb-8 flex-wrap">
        {cities.map((city, idx) => (
          <button
            key={city.name}
            onClick={() => setActiveCity(idx)}
            className={`px-5 py-2.5 rounded-full text-[13px] font-medium transition-all duration-300 border ${
              activeCity === idx
                ? "bg-accent/15 border-accent/40 text-accent shadow-[0_0_20px_rgba(32,210,190,0.15)]"
                : "border-glass-border text-foreground/60 hover:text-foreground hover:border-foreground/20 hover:bg-glass-hover glass"
            }`}
          >
            <span className="mr-1.5">{city.emoji}</span>
            {city.name}
          </button>
        ))}
      </div>

      {/* City Content */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeCity}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -16 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="glass p-8 md:p-10 rounded-[20px] border border-glass-border bg-glass-bg max-w-[700px] mx-auto"
        >
          <h3 className="text-2xl font-serif text-foreground font-normal mb-3">{cities[activeCity].name}</h3>
          <p className="text-[14.5px] text-foreground/70 leading-relaxed mb-6">
            {cities[activeCity].desc}
          </p>
          <div className="flex flex-col gap-2.5 mb-6">
            {cities[activeCity].points.map((point, i) => (
              <div key={i} className="flex items-center gap-2.5 text-[13.5px] text-foreground/80">
                <CheckCircle2 size={14} className="text-accent flex-shrink-0" />
                <span>{point}</span>
              </div>
            ))}
          </div>
          <div className="flex gap-3 flex-wrap">
            <Link
              href="/services"
              className="inline-flex items-center gap-1.5 text-[12.5px] font-medium text-accent hover:text-white transition-colors"
            >
              <span>Explore Services</span>
              <ArrowRight size={13} />
            </Link>
            <Link
              href="/blog"
              className="inline-flex items-center gap-1.5 text-[12.5px] font-medium text-foreground/45 hover:text-foreground transition-colors"
            >
              <span>Read Local SEO Guide</span>
              <ArrowRight size={13} />
            </Link>
          </div>
        </motion.div>
      </AnimatePresence>
    </section>
  );
}
