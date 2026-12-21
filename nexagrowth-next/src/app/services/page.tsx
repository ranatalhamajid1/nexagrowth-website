import React from "react";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import Navigation from "../../components/Navigation";
import Footer from "../../components/Footer";
import PageHeader from "../../components/PageHeader";
import { MotionReveal, StaggerGrid, StaggerItem, MagneticAction } from "../../components/MotionPrimitives";
import { JsonLd, buildBreadcrumbSchema } from "../../components/seo/JsonLd";
import { SERVICES } from "../../lib/siteConfig";

const SERVICE_HUB_LINKS = [
  { label: "AI automation", href: "/services/ai-automation" },
  { label: "AI agents", href: "/services/ai-agents" },
  { label: "Web development", href: "/services/web-development" },
  { label: "Software engineering", href: "/services/software-development" },
  { label: "E-commerce & Shopify", href: "/services/ecommerce" },
  { label: "Technical SEO", href: "/services/seo-digital-marketing" },
  { label: "Creative & video", href: "/services/creative-content" },
];

export default function ServicesPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
        ])}
      />
      <Navigation activeRoute="services" />

      <main id="main-content" className="flex-1 w-full">
        <PageHeader
          breadcrumb="Services"
          title="Engineering, AI automation, and technical SEO built for ownership"
          description="Every engagement combines clean architecture, direct engineer access, and honest technical reporting—tailored for teams in the USA, UK, Canada, UAE, and Pakistan."
        />

        {/* Field Guide Quick-Nav & Service Catalog */}
        <section className="band-field-guide w-full py-16 md:py-24">
          <div className="mx-auto max-w-[1320px] px-5 md:px-8">
            <MotionReveal>
              <nav
                aria-label="Dedicated service pages"
                className="flex flex-wrap gap-2 pb-10 mb-10 border-b border-[var(--band-border)]"
              >
                {SERVICE_HUB_LINKS.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="glass-field hover-lift h-9 px-3.5 rounded-[6px] inline-flex items-center border border-[var(--band-border)] hover:border-[var(--band-accent)] text-[13px] font-medium text-[var(--band-fg)]"
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>
            </MotionReveal>

            <StaggerGrid className="flex flex-col gap-6">
              {SERVICES.map((svc) => (
                <StaggerItem key={svc.id}>
                  <article className="glass-field hover-lift border border-[var(--band-border)] hover:border-[var(--band-accent)]/50 rounded-[8px] p-6 md:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8">
                    <div className="lg:col-span-4 flex flex-col justify-between gap-4 border-b lg:border-b-0 lg:border-r border-[var(--band-border)] pb-6 lg:pb-0 lg:pr-8">
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-3">
                          <span className="font-mono text-[13px] text-[var(--band-accent)] tabular-nums">
                            {svc.number}
                          </span>
                          {svc.priorityTag && (
                            <span className="font-mono text-[11px] text-[var(--band-subtle)] bg-[var(--band-raised)] border border-[var(--band-border)] px-2 py-0.5 rounded-[4px]">
                              {svc.priorityTag}
                            </span>
                          )}
                        </div>
                        <h2 className="font-sans text-[24px] sm:text-[28px] font-semibold tracking-[-0.02em] text-[var(--band-fg)] mb-3">
                          {svc.title}
                        </h2>
                        <p className="text-[14px] text-[var(--band-muted)] leading-relaxed m-0">
                          {svc.summary}
                        </p>
                      </div>

                      <div className="flex flex-wrap gap-2.5 pt-2">
                        <Link
                          href={svc.href}
                          className="btn-motion group inline-flex items-center gap-1.5 h-10 px-4 rounded-[6px] bg-[var(--band-btn-bg)] text-[var(--band-btn-fg)] text-[13px] font-medium"
                        >
                          <span>{svc.ctaLabel}</span>
                          <ArrowRight size={14} strokeWidth={1.5} className="transition-transform duration-200 group-hover:translate-x-1" />
                        </Link>
                      </div>
                    </div>

                    <div className="lg:col-span-8 flex flex-col justify-between gap-6">
                      <p className="text-[15px] text-[var(--band-fg)] leading-relaxed m-0">
                        {svc.description}
                      </p>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-5 border-t border-[var(--band-border)]">
                        <div>
                          <h3 className="font-mono text-[11.5px] text-[var(--band-subtle)] mb-3">
                            Capabilities
                          </h3>
                          <ul className="flex flex-col gap-2 list-none m-0 p-0">
                            {svc.capabilities.map((cap) => (
                              <li key={cap} className="flex items-start gap-2 text-[13.5px] text-[var(--band-fg)]">
                                <Check size={14} strokeWidth={1.5} className="text-[var(--band-accent)] shrink-0 mt-1" aria-hidden="true" />
                                <span>{cap}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div>
                          <h3 className="font-mono text-[11.5px] text-[var(--band-subtle)] mb-3">
                            Engineering standards
                          </h3>
                          <ul className="flex flex-col gap-2 list-none m-0 p-0">
                            {svc.benefits.map((ben) => (
                              <li key={ben} className="text-[13px] text-[var(--band-muted)] leading-relaxed">
                                {ben}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  </article>
                </StaggerItem>
              ))}
            </StaggerGrid>
          </div>
        </section>

        {/* Avionics Direct Scope CTA */}
        <section className="band-avionics w-full py-16 md:py-20 border-t border-[var(--band-border)]">
          <MotionReveal>
            <div className="mx-auto max-w-[1320px] px-5 md:px-8 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
              <div className="max-w-2xl">
                <div className="font-mono text-[12px] text-[var(--band-subtle)] mb-2">
                  Scoping consultation
                </div>
                <h2 className="font-sans text-[28px] sm:text-[36px] font-medium tracking-[-0.02em] text-[var(--band-fg)] mb-3">
                  Not sure which engineering scope fits best?
                </h2>
                <p className="text-[15px] text-[var(--band-muted)] leading-relaxed m-0">
                  Share your current site, workflow bottleneck, or product timeline. We provide a concise diagnostic audit before you commit to a sprint.
                </p>
              </div>
              <div className="flex flex-wrap gap-3 shrink-0">
                <MagneticAction strength={0.14}>
                  <Link
                    href="/contact"
                    className="btn-motion group inline-flex items-center gap-2 h-11 px-5 rounded-[4px] bg-[var(--band-btn-bg)] text-[var(--band-btn-fg)] text-[14px] font-semibold"
                  >
                    <span>Request diagnostic audit</span>
                    <ArrowRight size={15} strokeWidth={1.5} className="transition-transform duration-200 group-hover:translate-x-1" />
                  </Link>
                </MagneticAction>
                <Link
                  href="/work"
                  className="btn-motion inline-flex items-center gap-2 h-11 px-5 rounded-[4px] glass-avionics border border-[var(--band-border-strong)] text-[var(--band-fg)] text-[14px] font-medium hover:border-[var(--band-accent)]"
                >
                  <span>Inspect verified work</span>
                </Link>
              </div>
            </div>
          </MotionReveal>
        </section>
      </main>

      <Footer />
    </div>
  );
}
