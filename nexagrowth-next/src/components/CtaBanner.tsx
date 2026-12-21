import React from "react";
import { GlassCtaSection } from "./glass";

interface CtaBannerProps {
  ctaHref?: string;
  title?: string;
  description?: string;
  primaryLabel?: string;
}

export default function CtaBanner({
  ctaHref = "/contact",
  title = "Ready to Turn Complex Ideas Into Practical Digital Systems?",
  description = "Tell us what your team wants to build or automate. We work directly with founders and operators across the USA, UK, Canada, and Pakistan.",
  primaryLabel = "Start a Project",
}: CtaBannerProps) {
  return (
    <GlassCtaSection
      title={title}
      description={description}
      primaryLabel={primaryLabel}
      primaryHref={ctaHref}
      secondaryLabel="Explore Services"
      secondaryHref="/services"
    />
  );
}
