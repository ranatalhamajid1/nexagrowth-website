import React from "react";
import PageShell from "../../components/PageShell";
import ContactForm from "../../components/ContactForm";
import { Breadcrumbs } from "../../components/PageHeader";
import { Head, Steps } from "../../components/Blocks";
import { START_STEPS } from "../../data/homeContent";
import { pageMeta } from "../../lib/pageMeta";
import { hqConfigured } from "../../lib/hqIntake";

const META = {
  title: "Contact NexaGrowth: Start a Project",
  description: "Tell NexaGrowth about your website, AI workflow, store, SEO or launch film. Use the form, WhatsApp or email. The first call is free.",
};
export const metadata = pageMeta({ path: "/contact", ...META });

export default async function ContactPage({ searchParams }: { searchParams: Promise<{ service?: string }> }) {
  const { service } = await searchParams;
  return (
    <PageShell path="/contact" crumb="Contact" {...META} published="2026-07-18" active="contact" type="ContactPage">
      <ContactForm asPage stored={hqConfigured()} defaultService={typeof service === "string" ? service : ""}
        top={<Breadcrumbs trail={[{ label: "Home", href: "/" }]} current="Contact" />} />
      <section className="sec">
        <div className="wrap">
          <Head title="What happens after you write to us" />
          <Steps items={START_STEPS} />
        </div>
      </section>
    </PageShell>
  );
}
