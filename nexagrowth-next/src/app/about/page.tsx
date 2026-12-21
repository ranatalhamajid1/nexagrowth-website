import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight, Shield, Heart, Award } from "lucide-react";
import Navigation from "../../components/Navigation";
import Footer from "../../components/Footer";
import PageHeader from "../../components/PageHeader";
import { MotionReveal, StaggerGrid, StaggerItem, Tilt3DCard, MagneticAction } from "../../components/MotionPrimitives";
import { JsonLd, buildBreadcrumbSchema } from "../../components/seo/JsonLd";
import { SITE_CONFIG } from "../../lib/siteConfig";

const TEAM_MEMBERS = [
  {
    initials: "RT",
    name: "Rana Talha Majid",
    role: "Founder & Principal Systems Developer",
    expertise: ["Next.js & TypeScript", "AI Workflows", "Technical SEO"],
  },
  {
    initials: "ZS",
    name: "Zain Shabbir",
    role: "Lead Full-Stack Engineer",
    expertise: ["React", "Cloud Architecture", "API Engineering"],
  },
  {
    initials: "AN",
    name: "Ayesha Noor",
    role: "AI Automation Architect",
    expertise: ["LLM Integrations", "Workflow Routing", "Guardrails"],
  },
  {
    initials: "HK",
    name: "Hamza Khan",
    role: "Senior Search Architect",
    expertise: ["Technical SEO", "Local Search", "Topic Clusters"],
  },
];

const VALUES = [
  {
    icon: Shield,
    title: "Full client ownership",
    desc: "No hidden fees or locked accounts. Clients keep direct administrative ownership of repositories, domains, storefronts, and analytics.",
  },
  {
    icon: Heart,
    title: "Direct engineering access",
    desc: "You speak with the developers and search strategists shipping the work—not layers of account managers.",
  },
  {
    icon: Award,
    title: "Measurable fundamentals",
    desc: "Clean code, fast Core Web Vitals, accurate conversion tracking, and transparent search reporting over vanity impressions.",
  },
];

export default function AboutPage() {
  const aboutPageSchema = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    name: "About NexaGrowth",
    url: `${SITE_CONFIG.brand.domain}/about`,
    description:
      "Independent digital engineering, AI automation, technical SEO, and motion design studio based in Pakistan serving international teams remotely.",
    mainEntity: {
      "@id": `${SITE_CONFIG.brand.domain}/#organization`,
    },
  };

  const founderSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${SITE_CONFIG.brand.domain}/#founder`,
    name: SITE_CONFIG.founder.name,
    jobTitle: SITE_CONFIG.founder.role,
    url: SITE_CONFIG.founder.website,
    image: `${SITE_CONFIG.brand.domain}${SITE_CONFIG.founder.photo}`,
    worksFor: {
      "@id": `${SITE_CONFIG.brand.domain}/#organization`,
    },
    sameAs: [SITE_CONFIG.founder.linkedin, SITE_CONFIG.founder.website],
    knowsAbout: [
      "Next.js",
      "TypeScript",
      "SaaS Architecture",
      "AI Workflow Automation",
      "Technical SEO",
      "Motion Design",
    ],
  };

  return (
    <div className="min-h-screen flex flex-col">
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "About", path: "/about" },
        ])}
      />
      <JsonLd data={aboutPageSchema} />
      <JsonLd data={founderSchema} />
      <Navigation activeRoute="about" />

      <main id="main-content" className="flex-1 w-full">
        <PageHeader
          breadcrumb="About"
          title="Software engineering and technical SEO under one roof"
          description="NexaGrowth bridges the gap between developers who ship sites nobody finds and marketers who run campaigns on slow, unmaintainable templates."
        />

        {/* Notebook Register: Founder Portrait & Story */}
        <section className="band-notebook w-full py-16 md:py-24">
          <div className="mx-auto max-w-[1100px] px-5 md:px-8 flex flex-col gap-12">
            <MotionReveal>
              <div className="glass-notebook border border-[var(--band-border)] rounded-[10px] p-6 md:p-10 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
                <div className="md:col-span-4">
                  <Tilt3DCard
                    maxTilt={7}
                    sheenTone="light"
                    className="rounded-[8px] border border-[var(--band-border)] bg-[var(--band-raised)] overflow-hidden max-w-[260px] mx-auto md:mx-0"
                  >
                    <div className="relative aspect-square w-full overflow-hidden">
                      <Image
                        src="/founder-talha.jpg"
                        alt="Rana Muhammad Talha Majid — Founder of NexaGrowth"
                        fill
                        sizes="260px"
                        className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                      />
                    </div>
                  </Tilt3DCard>
                </div>

                <div className="md:col-span-8">
                  <div className="font-mono text-[12px] text-[var(--band-accent)] mb-2">
                    Founder &amp; Principal Systems Developer
                  </div>
                  <h2 className="font-serif text-[32px] font-normal text-[var(--band-fg)] mb-4">
                    Rana Muhammad Talha Majid
                  </h2>
                  <p className="font-serif text-[20px] leading-[1.45] text-[var(--band-fg)] mb-6">
                    &ldquo;I started NexaGrowth after watching businesses pay twice—once for slow template sites and again for untargeted ads. Combining clean Next.js engineering, technical SEO, and guarded AI workflows solves both problems together.&rdquo;
                  </p>
                  <div className="flex flex-wrap gap-3">
                    <MagneticAction strength={0.12}>
                      <a
                        href={SITE_CONFIG.founder.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-motion group inline-flex items-center gap-1.5 h-10 px-4 rounded-[6px] bg-[var(--band-btn-bg)] text-[var(--band-btn-fg)] text-[13px] font-medium"
                      >
                        <span>LinkedIn profile</span>
                        <ArrowUpRight size={14} strokeWidth={1.5} className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </a>
                    </MagneticAction>
                    <Link
                      href="/contact"
                      className="btn-motion group inline-flex items-center gap-1.5 h-10 px-4 rounded-[6px] glass-notebook border border-[var(--band-border-strong)] text-[var(--band-fg)] text-[13px] font-medium hover:border-[var(--band-accent)]"
                    >
                      <span>Start a conversation</span>
                      <ArrowRight size={14} strokeWidth={1.5} className="transition-transform duration-200 group-hover:translate-x-1" />
                    </Link>
                  </div>
                </div>
              </div>
            </MotionReveal>

            <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <StaggerItem className="h-full">
                <Tilt3DCard
                  maxTilt={4.5}
                  sheenTone="light"
                  className="glass-notebook border border-[var(--band-border)] hover:border-[var(--band-border-strong)] rounded-[10px] p-6 md:p-8"
                >
                  <div>
                    <div className="font-mono text-[12px] text-[var(--band-subtle)] mb-2">01 · Origin</div>
                    <h2 className="font-serif text-[26px] font-normal text-[var(--band-fg)] mb-4">
                      Why we built NexaGrowth
                    </h2>
                    <p className="text-[14.5px] text-[var(--band-muted)] leading-relaxed mb-4">
                      Starting from full-stack software engineering, we saw founders repeatedly stuck with websites that could not rank, storefronts that stalled on mobile, and manual intake workflows that leaked leads.
                    </p>
                    <p className="text-[14.5px] text-[var(--band-muted)] leading-relaxed m-0">
                      NexaGrowth unites web engineering, structured SEO, and practical AI automation so every technical decision serves measurable business demand.
                    </p>
                  </div>
                </Tilt3DCard>
              </StaggerItem>

              <StaggerItem className="h-full">
                <Tilt3DCard
                  maxTilt={4.5}
                  sheenTone="light"
                  className="glass-notebook border border-[var(--band-border)] hover:border-[var(--band-border-strong)] rounded-[10px] p-6 md:p-8"
                >
                  <div>
                    <div className="font-mono text-[12px] text-[var(--band-subtle)] mb-2">02 · Mission</div>
                    <h2 className="font-serif text-[26px] font-normal text-[var(--band-fg)] mb-4">
                      Real metrics over vanity noise
                    </h2>
                    <p className="text-[14.5px] text-[var(--band-muted)] leading-relaxed mb-4">
                      Impressions and generic checklists do not grow revenue. We anchor every project on Core Web Vitals, indexable search architecture, conversion clarity, and audited automation logs.
                    </p>
                    <div className="notebook-callout p-3.5 text-[13px]">
                      <strong className="font-medium text-[var(--band-fg)]">Working standard:</strong> Real results, plain reporting, and direct code ownership.
                    </div>
                  </div>
                </Tilt3DCard>
              </StaggerItem>
            </StaggerGrid>
          </div>
        </section>

        {/* Field Guide Register: Values & Core Team */}
        <section className="band-field-guide w-full py-16 md:py-24 border-t border-[var(--band-border)]">
          <div className="mx-auto max-w-[1100px] px-5 md:px-8 flex flex-col gap-14">
            <div>
              <MotionReveal>
                <div className="font-mono text-[12px] text-[var(--band-subtle)] mb-2">03 · Principles</div>
                <h2 className="font-sans text-[28px] sm:text-[34px] font-semibold tracking-[-0.02em] text-[var(--band-fg)] mb-6">
                  How we operate
                </h2>
              </MotionReveal>
              <StaggerGrid className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {VALUES.map((v) => {
                  const Icon = v.icon;
                  return (
                    <StaggerItem key={v.title} className="h-full">
                      <Tilt3DCard
                        maxTilt={5.5}
                        sheenTone="light"
                        className="glass-field border border-[var(--band-border)] hover:border-[var(--band-accent)]/50 rounded-[8px] p-6"
                      >
                        <div>
                          <Icon size={18} strokeWidth={1.5} className="text-[var(--band-accent)] mb-4 transition-transform duration-200 group-hover:scale-110" aria-hidden="true" />
                          <h3 className="font-sans text-[17px] font-semibold text-[var(--band-fg)] mb-2">
                            {v.title}
                          </h3>
                          <p className="text-[13.5px] text-[var(--band-muted)] leading-relaxed m-0">
                            {v.desc}
                          </p>
                        </div>
                      </Tilt3DCard>
                    </StaggerItem>
                  );
                })}
              </StaggerGrid>
            </div>

            <div>
              <MotionReveal>
                <div className="font-mono text-[12px] text-[var(--band-subtle)] mb-2">04 · Core team</div>
                <h2 className="font-sans text-[28px] sm:text-[34px] font-semibold tracking-[-0.02em] text-[var(--band-fg)] mb-6">
                  Engineers and search specialists
                </h2>
              </MotionReveal>
              <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {TEAM_MEMBERS.map((member) => (
                  <StaggerItem key={member.name} className="h-full">
                    <Tilt3DCard
                      maxTilt={5}
                      sheenTone="light"
                      className="glass-field border border-[var(--band-border)] hover:border-[var(--band-accent)]/50 rounded-[8px] p-5"
                    >
                      <div className="flex items-start gap-4">
                        <div className="w-11 h-11 rounded-[6px] bg-[var(--band-raised)] border border-[var(--band-border-strong)] flex items-center justify-center font-mono text-[12.5px] font-medium text-[var(--band-fg)] shrink-0">
                          {member.initials}
                        </div>
                        <div>
                          <h3 className="text-[15.5px] font-semibold text-[var(--band-fg)] m-0">
                            {member.name}
                          </h3>
                          <div className="text-[12.5px] text-[var(--band-accent)] mt-0.5">
                            {member.role}
                          </div>
                          <div className="flex flex-wrap gap-1.5 mt-3">
                            {member.expertise.map((exp) => (
                              <span
                                key={exp}
                                className="font-mono text-[11px] text-[var(--band-muted)] bg-[var(--band-raised)] border border-[var(--band-border)] px-2 py-0.5 rounded-[4px]"
                              >
                                {exp}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </Tilt3DCard>
                  </StaggerItem>
                ))}
              </StaggerGrid>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
