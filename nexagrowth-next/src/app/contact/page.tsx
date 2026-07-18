import React from "react";
import type { Metadata } from "next";
import Background from "../../components/Background";
import Navigation from "../../components/Navigation";
import Footer from "../../components/Footer";
import ContactForm from "../../components/ContactForm";
import {
  SITE,
  buildPageMetadata,
  buildContactPageSchema,
  buildBreadcrumbSchema,
  JsonLd,
} from "../../lib/seo";
import { Mail, Phone, MapPin, MessageCircle } from "lucide-react";

export const runtime = "edge";

export function generateMetadata(): Metadata {
  return buildPageMetadata({
    title: "Contact Us",
    description: `Get in touch with ${SITE.name}. Contact us for a free digital marketing consultation. Email, WhatsApp, or visit us in ${SITE.address.city}, Pakistan.`,
    path: "/contact",
  });
}

export default function ContactPage() {
  const breadcrumbs = buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Contact", path: "/contact" },
  ]);

  const contactInfo = [
    {
      icon: <Mail size={20} />,
      label: "Email",
      value: SITE.email,
      href: `mailto:${SITE.email}`,
    },
    {
      icon: <MessageCircle size={20} />,
      label: "WhatsApp",
      value: SITE.phone.replace("+92", "+92 "),
      href: SITE.whatsapp,
      external: true,
    },
    {
      icon: <Phone size={20} />,
      label: "Phone",
      value: SITE.phone.replace("+92", "+92 "),
      href: `tel:${SITE.phone}`,
    },
    {
      icon: <MapPin size={20} />,
      label: "Office",
      value: `${SITE.address.street}, ${SITE.address.city}, ${SITE.address.region} ${SITE.address.postalCode}, Pakistan 🇵🇰`,
    },
  ];

  return (
    <div className="relative z-10 min-h-screen flex flex-col">
      <Background />
      <Navigation activeRoute="other" />
      <JsonLd data={[buildContactPageSchema(), breadcrumbs]} />

      {/* Hero */}
      <header className="page-hero w-full relative pb-6">
        <div className="mx-auto max-w-[1100px] px-6 py-16 text-center flex flex-col items-center">
          <div className="inline-flex items-center gap-2 text-[12px] font-semibold text-accent px-4 py-1.5 rounded-full glass tracking-[0.06em] uppercase mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
            Get In Touch
          </div>
          <h1 className="font-serif text-[42px] sm:text-[56px] md:text-[64px] font-normal leading-[1.1] tracking-[-1.5px] text-foreground mb-4">
            Contact Us
          </h1>
          <p className="text-[14.5px] sm:text-[15.5px] text-foreground/60 leading-relaxed max-w-[560px]">
            Have a question, project, or want a free consultation? Reach out — we respond within 24 hours.
          </p>
        </div>
      </header>

      {/* Content */}
      <main className="flex-1 w-full max-w-[1200px] mx-auto px-6 pb-24 relative z-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Left: Info */}
          <div className="flex flex-col gap-5">
            <h2 className="font-serif text-[22px] text-foreground font-normal mb-2">How to Reach Us</h2>

            {contactInfo.map((item) => {
              const inner = (
                <div className="flex items-start gap-4 p-5 rounded-2xl glass border border-glass-border hover:border-accent/25 transition-all duration-300 bg-glass-bg">
                  <div className="w-11 h-11 min-w-11 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center text-accent">
                    {item.icon}
                  </div>
                  <div>
                    <span className="block text-[10px] font-bold text-foreground/40 tracking-widest uppercase mb-0.5">
                      {item.label}
                    </span>
                    <span className="block text-[14px] text-foreground/80 font-medium leading-snug">
                      {item.value}
                    </span>
                  </div>
                </div>
              );

              return item.href ? (
                <a
                  key={item.label}
                  href={item.href}
                  {...(item.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="no-underline"
                >
                  {inner}
                </a>
              ) : (
                <div key={item.label}>{inner}</div>
              );
            })}

            {/* Socials */}
            <div className="flex gap-3 mt-2">
              {SITE.socials.map((url) => {
                const name = url.includes("linkedin")
                  ? "LinkedIn"
                  : url.includes("instagram")
                  ? "Instagram"
                  : "Facebook";
                return (
                  <a
                    key={url}
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-full glass border border-glass-border flex items-center justify-center text-foreground/50 hover:text-accent hover:border-accent/25 transition-all duration-300 text-[12px] font-bold"
                    aria-label={name}
                  >
                    {name[0]}
                  </a>
                );
              })}
            </div>

            {/* Map */}
            <div className="rounded-2xl overflow-hidden border border-glass-border mt-2">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3456.4!2d71.4753!3d30.1984!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sMultan%2C+Punjab%2C+Pakistan!5e0!3m2!1sen!2s!4v1"
                className="w-full h-[240px] border-0"
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title={`${SITE.name} office location in ${SITE.address.city}, Pakistan`}
              />
            </div>
          </div>

          {/* Right: Form */}
          <div>
            <h2 className="font-serif text-[22px] text-foreground font-normal mb-6">Send Us a Message</h2>
            <ContactForm />
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
