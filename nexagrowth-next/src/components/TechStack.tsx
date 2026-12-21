import React from "react";
import { MotionReveal, StaggerGrid, StaggerItem } from "./MotionPrimitives";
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

const STACK_ITEMS = [
  { name: "Next.js", category: "Framework", icon: <NextjsIcon className="w-5 h-5 text-[var(--band-fg)]" /> },
  { name: "React", category: "UI", icon: <ReactIcon className="w-5 h-5" /> },
  { name: "TypeScript", category: "Language", icon: <TypeScriptIcon className="w-5 h-5" /> },
  { name: "Tailwind CSS", category: "Styling", icon: <TailwindIcon className="w-5 h-5" /> },
  { name: "Node.js", category: "Runtime", icon: <NodejsIcon className="w-5 h-5" /> },
  { name: "MySQL", category: "Database", icon: <MySqlIcon className="w-5 h-5" /> },
  { name: "Shopify", category: "Commerce", icon: <ShopifyIcon className="w-5 h-5" /> },
  { name: "WordPress", category: "CMS", icon: <WordPressIcon className="w-5 h-5" /> },
  { name: "PHP", category: "Backend", icon: <PhpIcon className="w-5 h-5" /> },
  { name: "Cloudflare", category: "Edge & DNS", icon: <CloudflareIcon className="w-5 h-5" /> },
  { name: "Vercel", category: "Hosting", icon: <VercelIcon className="w-4 h-4 text-[var(--band-fg)]" /> },
  { name: "GitHub", category: "Source", icon: <GitHubIcon className="w-5 h-5 text-[var(--band-fg)]" /> },
];

export default function TechStack() {
  return (
    <section
      id="tech-stack"
      className="band-avionics w-full py-20 border-t border-[var(--band-border)]"
      aria-labelledby="stack-heading"
    >
      <div className="w-full max-w-[1320px] mx-auto px-5 md:px-8">
        <MotionReveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <div className="font-mono text-[12px] text-[var(--band-subtle)] mb-2">
                07 · Production stack
              </div>
              <h2
                id="stack-heading"
                className="font-sans text-[28px] sm:text-[36px] font-medium tracking-[-0.02em] text-[var(--band-fg)] m-0"
              >
                Core technologies in daily production
              </h2>
            </div>
            <p className="text-[14px] text-[var(--band-muted)] max-w-md m-0">
              Maintainable, widely supported tools selected for reliability, crawl performance, and straightforward client handover.
            </p>
          </div>
        </MotionReveal>

        <StaggerGrid stagger={0.04} className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
          {STACK_ITEMS.map((tech) => (
            <StaggerItem key={tech.name}>
              <div className="group glass-avionics hover-lift rounded-[6px] border border-[var(--band-border)] hover:border-[var(--band-accent)]/60 p-4 flex flex-col gap-3">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center justify-center w-8 h-8 rounded-[4px] bg-[var(--band-raised)] border border-[var(--band-border)] group-hover:border-[var(--band-accent)]/50 transition-transform duration-200 group-hover:scale-110">
                    {tech.icon}
                  </span>
                  <span className="font-mono text-[10.5px] text-[var(--band-subtle)]">
                    {tech.category}
                  </span>
                </div>
                <span className="text-[13.5px] font-medium text-[var(--band-fg)]">
                  {tech.name}
                </span>
              </div>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </div>
    </section>
  );
}
