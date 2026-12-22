import React from "react";
import PageShell from "../../components/PageShell";
import PageHeader from "../../components/PageHeader";
import { Cta, Head, Questions, Steps } from "../../components/Blocks";
import { SITE_CONFIG } from "../../lib/siteConfig";
import { pageMeta } from "../../lib/pageMeta";

const META = {
  title: "Referral Program: Earn 10% per Project",
  description: "Know a business that needs a website, SEO or video? Introduce them to NexaGrowth and earn 10% of the project value once it is paid.",
};
export const metadata = pageMeta({ path: "/referral", ...META });

const STEPS = [
  { title: "Introduce the business", text: "Send us a name, a contact and one line about the need. Ask them first if that is fine." },
  { title: "We do the work", text: "We talk to them, agree the scope and deliver the project." },
  { title: "You get paid", text: "When the client has paid, you receive 10% of the project value." },
];
const FAQS = [
  {
    question: "How does the NexaGrowth referral program work?",
    answer:
      "You introduce a business to us by email or WhatsApp. If they start a project and pay for it, you earn 10% of the project value. There is no sign-up, no minimum and no upper limit. We confirm each referral in writing, so you know that your introduction has been recorded.",
  },
];

export default function ReferralPage() {
  const { email, whatsapp } = SITE_CONFIG.contact;
  return (
    <PageShell path="/referral" crumb="Referrals" {...META} published="2026-06-03" faqs={FAQS}>
      <PageHeader breadcrumb="Referrals" title="Know someone who needs a website? Earn 10%" description="No sign-up, no minimum and no limit on what you can earn." />
      <section className="answer sec"><div className="wrap !grid-cols-1"><Head title="How a referral works" /><Steps items={STEPS} /></div></section>
      <section className="sec"><div className="wrap"><Questions items={FAQS} /></div></section>
      <Cta title="Who should we talk to?" href={`${email.href}?subject=${encodeURIComponent("Referral")}`} label="Send by email" second={{ href: whatsapp.href, label: "Send on WhatsApp" }} />
    </PageShell>
  );
}
