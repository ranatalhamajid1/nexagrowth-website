"use client";
import React from "react";
import { Code2 } from "lucide-react";
import {
  ReactIcon,
  NextjsIcon,
  TypeScriptIcon,
  TailwindIcon,
  NodejsIcon,
  PhpIcon,
  MySqlIcon,
  ShopifyIcon,
  WordPressIcon,
  CloudflareIcon,
  VercelIcon,
  GitHubIcon,
} from "./BrandIcons";

const techStack = [
  { name: "React", icon: <ReactIcon className="w-6 h-6" /> },
  { name: "Next.js", icon: <NextjsIcon className="w-6 h-6 text-foreground" /> },
  { name: "TypeScript", icon: <TypeScriptIcon className="w-6 h-6" /> },
  { name: "Tailwind CSS", icon: <TailwindIcon className="w-6 h-6" /> },
  { name: "Node.js", icon: <NodejsIcon className="w-6 h-6" /> },
  { name: "PHP", icon: <PhpIcon className="w-7 h-7" /> },
  { name: "MySQL", icon: <MySqlIcon className="w-6 h-6" /> },
  { name: "Shopify", icon: <ShopifyIcon className="w-6 h-6" /> },
  { name: "WordPress", icon: <WordPressIcon className="w-6 h-6" /> },
  { name: "Cloudflare", icon: <CloudflareIcon className="w-6 h-6" /> },
  { name: "Vercel", icon: <VercelIcon className="w-5 h-5 text-foreground" /> },
  { name: "GitHub", icon: <GitHubIcon className="w-6 h-6 text-foreground" /> },
];

export default function TechStack() {
  return (
    <section className="mx-auto max-w-[1100px] px-6 py-20 border-t border-glass-border" id="tech-stack">
      <div className="text-center flex flex-col items-center mb-14">
        <div className="inline-flex items-center gap-2 text-[12px] font-medium text-accent px-4 py-1.5 rounded-full glass tracking-[0.06em] uppercase mb-4">
          <Code2 size={12} className="text-accent" />
          Our Stack
        </div>
        <h2 className="font-serif text-4xl sm:text-5xl text-foreground font-normal mb-4">
          Technologies We Use
        </h2>
        <p className="text-[14.5px] text-foreground/60 leading-relaxed max-w-[500px]">
          Modern, battle-tested technologies powering every project we deliver.
        </p>
      </div>

      <div className="relative w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,white_15%,white_85%,transparent)] py-4">
        <div
          className="flex gap-4 w-max whitespace-nowrap hover:[animation-play-state:paused]"
          style={{
            animation: "marqueeScroll 35s linear infinite",
          }}
        >
          {[...techStack, ...techStack, ...techStack].map((tech, idx) => (
            <div
              key={`${tech.name}-${idx}`}
              className="glass p-5 rounded-[16px] border border-glass-border hover:border-accent/40 bg-glass-bg flex flex-col items-center gap-3 group hover:-translate-y-0.5 transition-[transform,border-color] duration-300 cursor-default w-[124px] sm:w-[144px] flex-shrink-0"
            >
              <div className="w-11 h-11 rounded-xl bg-glass-hover border border-glass-border flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                {tech.icon}
              </div>
              <span className="text-[11.5px] font-medium text-foreground/75 group-hover:text-foreground transition-colors text-center leading-tight">
                {tech.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
