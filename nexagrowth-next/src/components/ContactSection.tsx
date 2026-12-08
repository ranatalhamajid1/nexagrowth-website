"use client";

import React, { useState } from "react";
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  Globe,
  Info,
  Mail,
  MessageCircle,
  Send,
} from "lucide-react";
import { SITE_CONFIG } from "../lib/siteConfig";
import { isValidEmail, sanitizePlainText } from "../lib/security";

interface ContactFormValues {
  name: string;
  email: string;
  company: string;
  service: string;
  budget: string;
  details: string;
  _gotcha: string;
}

type FieldErrors = Partial<Record<keyof ContactFormValues, string>>;

const SERVICE_OPTIONS = [
  "AI Automation & AI Agents",
  "Custom AI Agent Development",
  "Web Development (Next.js / React)",
  "Custom Software & SaaS Development",
  "E-commerce & Shopify",
  "SEO & Digital Marketing",
  "Creative & Content Production",
  "Multiple Services / Full Digital Growth",
];

const BUDGET_OPTIONS = [
  "Prefer not to specify yet",
  "Under $1,500 (Focused sprint / audit)",
  "$1,500 – $5,000 (Website / workflow build)",
  "$5,000 – $15,000 (Custom app / AI system)",
  "$15,000+ (Multi-phase engagement)",
];

interface ContactSectionProps {
  headingLevel?: "h1" | "h2";
  id?: string;
  defaultService?: string;
}

export default function ContactSection({
  headingLevel = "h2",
  id = "contact",
  defaultService = "",
}: ContactSectionProps) {
  const initialService = SERVICE_OPTIONS.includes(defaultService) ? defaultService : "";

  const [values, setValues] = useState<ContactFormValues>({
    name: "",
    email: "",
    company: "",
    service: initialService,
    budget: "",
    details: "",
    _gotcha: "",
  });
  const [errors, setErrors] = useState<FieldErrors>({});
  const [formErrorSummary, setFormErrorSummary] = useState<string | null>(null);
  const [submittedBrief, setSubmittedBrief] = useState<ContactFormValues | null>(null);
  const [submissionStatus, setSubmissionStatus] = useState<{
    recorded: boolean;
    enquiryRef?: string;
    note?: string;
  } | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [copied, setCopied] = useState(false);

  const validate = (data: ContactFormValues): FieldErrors => {
    const nextErrors: FieldErrors = {};

    const cleanName = sanitizePlainText(data.name, 120);
    const cleanEmail = sanitizePlainText(data.email, 254);
    const cleanDetails = sanitizePlainText(data.details, 2500);

    if (cleanName.length < 2) {
      nextErrors.name = "Please enter your name (at least 2 characters).";
    }
    if (!cleanEmail) {
      nextErrors.email = "Please enter your email address.";
    } else if (!isValidEmail(cleanEmail)) {
      nextErrors.email = "Please enter a valid email address (for example, name@company.com).";
    }
    if (!data.service) {
      nextErrors.service = "Please select a service.";
    }
    if (cleanDetails.length < 15) {
      nextErrors.details =
        "Please share a short overview of your project goals (at least 15 characters).";
    }

    return nextErrors;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    const field = name as keyof ContactFormValues;
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const updated = { ...prev };
        delete updated[field];
        return updated;
      });
    }
    if (formErrorSummary) setFormErrorSummary(null);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSubmitting) return;

    const nextErrors = validate(values);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setFormErrorSummary("Please review the highlighted fields before preparing your brief.");
      return;
    }

    setFormErrorSummary(null);
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/confirm-lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: values.name,
          email: values.email,
          company: values.company,
          service: values.service,
          budget: values.budget,
          details: values.details,
          _gotcha: values._gotcha,
        }),
      });
      const data = (await response.json().catch(() => ({}))) as {
        ok?: boolean;
        enquiry_ref?: string;
        error?: string;
      };

      if (response.ok && data.ok) {
        setSubmissionStatus({
          recorded: true,
          enquiryRef: data.enquiry_ref,
          note: "Your enquiry has been logged for team review. You can also copy or send a copy via Email or WhatsApp below.",
        });
        setSubmittedBrief({ ...values });
        setCopied(false);
        return;
      }

      if (response.status === 400 || response.status === 429) {
        setFormErrorSummary(
          data.error || "Please check your details and try again in a moment."
        );
        return;
      }

      // 501 (not configured) or 502 (HQ offline): graceful fallback to brief handoff
      setSubmissionStatus({
        recorded: false,
        note: "Direct server-side intake is currently offline; choose Email, WhatsApp, or Copy Brief below to send your structured brief.",
      });
      setSubmittedBrief({ ...values });
      setCopied(false);
    } catch {
      setSubmissionStatus({
        recorded: false,
        note: "Unable to reach the intake endpoint right now; choose Email, WhatsApp, or Copy Brief below to send your structured brief.",
      });
      setSubmittedBrief({ ...values });
      setCopied(false);
    } finally {
      setIsSubmitting(false);
    }
  };

  const formatBriefText = (brief: ContactFormValues) =>
    [
      "Project Inquiry — NexaGrowth",
      `Name: ${brief.name.trim()}`,
      `Email: ${brief.email.trim()}`,
      `Company: ${brief.company.trim() || "Not specified"}`,
      `Service Selected: ${brief.service}`,
      `Budget Range: ${brief.budget || "Not specified"}`,
      "",
      "Project Details:",
      brief.details.trim(),
    ].join("\n");

  const handleCopyBrief = async () => {
    if (!submittedBrief) return;
    try {
      await navigator.clipboard.writeText(formatBriefText(submittedBrief));
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const HeadingTag = headingLevel;

  const inputBase =
    "w-full rounded-xl border bg-[var(--st-ground)] px-4 py-3 text-[14.5px] text-[var(--st-ink)] placeholder:text-[var(--st-ink-subtle)] transition-colors duration-150 focus:outline-none focus:border-[var(--st-accent)]";

  const socialProfiles = [
    { label: "LinkedIn Company", href: SITE_CONFIG.contact.linkedin.companyHref },
    {
      label: `Instagram (${SITE_CONFIG.contact.instagram.handle})`,
      href: SITE_CONFIG.contact.instagram.href,
    },
    { label: "Facebook", href: SITE_CONFIG.contact.facebook.href },
  ];

  return (
    <section id={id} className="w-full py-16 sm:py-24 bg-[var(--st-ground)] text-[var(--st-ink)]">
      <div className="mx-auto w-full max-w-[1360px] px-6 sm:px-10 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Direct Contact & Verified Official Social Profiles */}
          <div className="lg:col-span-5 flex flex-col gap-8">
            <div>
              <span className="font-mono text-[11.5px] uppercase tracking-[0.14em] text-[var(--st-accent)]">
                01 // DIRECT COMMUNICATION
              </span>
              <HeadingTag className="mt-2 font-sans font-semibold text-[32px] sm:text-[42px] leading-[1.06] tracking-[-0.035em] text-[var(--st-ink)]">
                Direct Channels
              </HeadingTag>
              <p className="mt-4 text-[15.5px] leading-[1.7] text-[var(--st-ink-muted)] max-w-[44ch]">
                Share what you are planning to automate, build, or optimize. We collaborate
                remotely with clients across the USA, UK, Canada, and Pakistan.
              </p>

              <div className="mt-7 flex flex-col border-t border-[var(--st-rule)]">
                <a
                  href={SITE_CONFIG.contact.email.href}
                  className="group flex items-center justify-between border-b border-[var(--st-rule)] py-4 px-2 hover:bg-[var(--st-surface)] transition-colors"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <span className="flex h-10 w-10 items-center justify-center border border-[var(--st-rule-strong)] bg-[var(--st-surface)] text-[var(--st-accent)] shrink-0">
                      <Mail size={16} aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <span className="block font-mono text-[10.5px] uppercase tracking-[0.12em] text-[var(--st-ink-subtle)]">
                        Email
                      </span>
                      <span className="block text-[14.5px] font-medium text-[var(--st-ink)] truncate">
                        {SITE_CONFIG.contact.email.label}
                      </span>
                    </div>
                  </div>
                  <ArrowUpRight
                    size={16}
                    className="text-[var(--st-ink-subtle)] group-hover:text-[var(--st-accent)] shrink-0 transition-colors"
                    aria-hidden="true"
                  />
                </a>

                <a
                  href={SITE_CONFIG.contact.whatsapp.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between border-b border-[var(--st-rule)] py-4 px-2 hover:bg-[var(--st-surface)] transition-colors"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <span className="flex h-10 w-10 items-center justify-center border border-[var(--st-rule-strong)] bg-[var(--st-surface)] text-[var(--st-accent)] shrink-0">
                      <MessageCircle size={16} aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <span className="block font-mono text-[10.5px] uppercase tracking-[0.12em] text-[var(--st-ink-subtle)]">
                        WhatsApp
                      </span>
                      <span className="block text-[14.5px] font-medium text-[var(--st-ink)] truncate">
                        {SITE_CONFIG.contact.whatsapp.label}
                      </span>
                    </div>
                  </div>
                  <ArrowUpRight
                    size={16}
                    className="text-[var(--st-ink-subtle)] group-hover:text-[var(--st-accent)] shrink-0 transition-colors"
                    aria-hidden="true"
                  />
                </a>

                <a
                  href={SITE_CONFIG.contact.website.href}
                  className="group flex items-center justify-between border-b border-[var(--st-rule)] py-4 px-2 hover:bg-[var(--st-surface)] transition-colors"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <span className="flex h-10 w-10 items-center justify-center border border-[var(--st-rule-strong)] bg-[var(--st-surface)] text-[var(--st-accent)] shrink-0">
                      <Globe size={16} aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <span className="block font-mono text-[10.5px] uppercase tracking-[0.12em] text-[var(--st-ink-subtle)]">
                        Official Website
                      </span>
                      <span className="block text-[14.5px] font-medium text-[var(--st-ink)] truncate">
                        {SITE_CONFIG.contact.website.label}
                      </span>
                    </div>
                  </div>
                  <ArrowUpRight
                    size={16}
                    className="text-[var(--st-ink-subtle)] group-hover:text-[var(--st-accent)] shrink-0 transition-colors"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </div>

            {/* Official Social Profiles */}
            <div className="border border-[var(--st-rule)] bg-[var(--st-surface)] p-6">
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--st-ink-subtle)] mb-4">
                OFFICIAL NEXAGROWTH PROFILES
              </p>
              <div className="flex flex-wrap gap-2">
                {socialProfiles.map((sp) => (
                  <a
                    key={sp.label}
                    href={sp.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 border border-[var(--st-rule-strong)] bg-[var(--st-ground)] px-3.5 py-2 text-[12.5px] font-medium text-[var(--st-ink-muted)] hover:border-[var(--st-accent)] hover:text-[var(--st-ink)] transition-colors"
                  >
                    <span>{sp.label}</span>
                    <ArrowUpRight size={12} aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Validated Structured Brief Form + Honest Pending Backend Disclosure */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-[var(--st-rule-strong)] bg-[var(--st-surface)] p-6 shadow-[var(--glass-shadow)] sm:p-8 lg:p-10">
              <div className="mb-6 pb-5 border-b border-[var(--st-rule)] flex items-center justify-between gap-4">
                <span className="font-mono text-[11.5px] uppercase tracking-[0.14em] text-[var(--st-accent)]">
                  02 // STRUCTURED PROJECT BRIEF
                </span>
                <span className="font-mono text-[11px] text-[var(--st-ink-subtle)]">
                  CLIENT-SIDE VALIDATED
                </span>
              </div>

              {/* Honest Backend Integration Status Banner */}
              <div className="mb-6 border border-[var(--st-rule)] border-l-2 border-l-[var(--st-accent)] bg-[var(--st-ground)] p-4 flex items-start gap-3 text-[13px] leading-relaxed text-[var(--st-ink-muted)]">
                <Info
                  size={16}
                  className="mt-0.5 shrink-0 text-[var(--st-accent)]"
                  aria-hidden="true"
                />
                <p>
                  <strong className="text-[var(--st-ink)]">Direct delivery note:</strong> Automated
                  server-side form submission is pending email-provider setup. Completing this form
                  validates your brief and generates instant one-click{" "}
                  <strong className="text-[var(--st-ink)]">Email</strong>,{" "}
                  <strong className="text-[var(--st-ink)]">WhatsApp</strong>, and{" "}
                  <strong className="text-[var(--st-ink)]">Copy Brief</strong> handoffs so your
                  inquiry is never lost.
                </p>
              </div>

              {formErrorSummary && (
                <div
                  role="alert"
                  className="mb-6 border border-red-500/50 bg-red-500/10 px-4 py-3.5 flex items-start gap-2.5 text-[13.5px] text-red-500 dark:text-red-300"
                >
                  <AlertCircle size={16} className="mt-0.5 shrink-0" aria-hidden="true" />
                  <span>{formErrorSummary}</span>
                </div>
              )}

              {!submittedBrief ? (
                <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
                  <div className="hidden" aria-hidden="true">
                    <label htmlFor="contact-gotcha">Leave this field blank</label>
                    <input
                      id="contact-gotcha"
                      name="_gotcha"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={values._gotcha}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block font-mono text-[11.5px] uppercase tracking-[0.08em] text-[var(--st-ink)] mb-2"
                      >
                        Full Name <span className="text-[var(--st-accent)]">*</span>
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        required
                        value={values.name}
                        onChange={handleChange}
                        placeholder="Your name"
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? "contact-name-error" : undefined}
                        className={`${inputBase} ${
                          errors.name ? "border-red-500" : "border-[var(--st-rule-strong)]"
                        }`}
                      />
                      {errors.name && (
                        <p
                          id="contact-name-error"
                          role="alert"
                          className="mt-1.5 text-[12.5px] text-red-500"
                        >
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block font-mono text-[11.5px] uppercase tracking-[0.08em] text-[var(--st-ink)] mb-2"
                      >
                        Work Email <span className="text-[var(--st-accent)]">*</span>
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        spellCheck={false}
                        required
                        value={values.email}
                        onChange={handleChange}
                        placeholder="name@company.com"
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? "contact-email-error" : undefined}
                        className={`${inputBase} ${
                          errors.email ? "border-red-500" : "border-[var(--st-rule-strong)]"
                        }`}
                      />
                      {errors.email && (
                        <p
                          id="contact-email-error"
                          role="alert"
                          className="mt-1.5 text-[12.5px] text-red-500"
                        >
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="contact-company"
                        className="block font-mono text-[11.5px] uppercase tracking-[0.08em] text-[var(--st-ink)] mb-2"
                      >
                        Company / Organization{" "}
                        <span className="text-[var(--st-ink-subtle)] normal-case">(optional)</span>
                      </label>
                      <input
                        id="contact-company"
                        name="company"
                        type="text"
                        autoComplete="organization"
                        value={values.company}
                        onChange={handleChange}
                        placeholder="Company name"
                        className={`${inputBase} border-[var(--st-rule-strong)]`}
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-budget"
                        className="block font-mono text-[11.5px] uppercase tracking-[0.08em] text-[var(--st-ink)] mb-2"
                      >
                        Budget Range{" "}
                        <span className="text-[var(--st-ink-subtle)] normal-case">(optional)</span>
                      </label>
                      <select
                        id="contact-budget"
                        name="budget"
                        value={values.budget}
                        onChange={handleChange}
                        className={`${inputBase} border-[var(--st-rule-strong)]`}
                      >
                        <option value="">Select an estimated range</option>
                        {BUDGET_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-service"
                      className="block font-mono text-[11.5px] uppercase tracking-[0.08em] text-[var(--st-ink)] mb-2"
                    >
                      Service Needed <span className="text-[var(--st-accent)]">*</span>
                    </label>
                    <select
                      id="contact-service"
                      name="service"
                      required
                      value={values.service}
                      onChange={handleChange}
                      aria-invalid={Boolean(errors.service)}
                      aria-describedby={errors.service ? "contact-service-error" : undefined}
                      className={`${inputBase} ${
                        errors.service ? "border-red-500" : "border-[var(--st-rule-strong)]"
                      }`}
                    >
                      <option value="">Choose a service...</option>
                      {SERVICE_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                    {errors.service && (
                      <p
                        id="contact-service-error"
                        role="alert"
                        className="mt-1.5 text-[12.5px] text-red-500"
                      >
                        {errors.service}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-details"
                      className="block font-mono text-[11.5px] uppercase tracking-[0.08em] text-[var(--st-ink)] mb-2"
                    >
                      Project Details <span className="text-[var(--st-accent)]">*</span>
                    </label>
                    <textarea
                      id="contact-details"
                      name="details"
                      rows={5}
                      required
                      value={values.details}
                      onChange={handleChange}
                      placeholder="Describe what you want to automate, build, or improve—plus your timeline or existing tools."
                      aria-invalid={Boolean(errors.details)}
                      aria-describedby={errors.details ? "contact-details-error" : undefined}
                      className={`${inputBase} resize-y ${
                        errors.details ? "border-red-500" : "border-[var(--st-rule-strong)]"
                      }`}
                    />
                    {errors.details && (
                      <p
                        id="contact-details-error"
                        role="alert"
                        className="mt-1.5 text-[12.5px] text-red-500"
                      >
                        {errors.details}
                      </p>
                    )}
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="ng-btn-primary inline-flex w-full sm:w-auto items-center justify-center gap-2 px-7 py-3.5 text-[14px] font-medium cursor-pointer disabled:opacity-60"
                    >
                      <span>{isSubmitting ? "Submitting Brief..." : "Submit Project Brief"}</span>
                      <Send size={15} aria-hidden="true" />
                    </button>
                  </div>
                </form>
              ) : (
                <div className="flex flex-col gap-6" role="status" aria-live="polite">
                  <div className="border border-[var(--st-accent)] bg-[var(--st-accent-tint)] p-5 flex items-start gap-3">
                    <CheckCircle2
                      size={20}
                      className="mt-0.5 shrink-0 text-[var(--st-accent)]"
                      aria-hidden="true"
                    />
                    <div>
                      <h3 className="font-sans font-semibold text-[20px] leading-tight text-[var(--st-ink)]">
                        {submissionStatus?.recorded
                          ? "Brief Received & Queued for Review"
                          : "Brief Validated & Ready to Deliver"}
                      </h3>
                      <p className="mt-1.5 text-[14px] leading-relaxed text-[var(--st-ink-muted)]">
                        {submissionStatus?.note ||
                          "Choose your preferred handoff below to send your structured brief right now."}
                        {submissionStatus?.enquiryRef ? (
                          <span className="block mt-1 font-mono text-[12px] text-[var(--st-ink)]">
                            Reference: {submissionStatus.enquiryRef}
                          </span>
                        ) : null}
                      </p>
                    </div>
                  </div>

                  <pre className="whitespace-pre-wrap border border-[var(--st-rule)] bg-[var(--st-ground)] p-5 font-mono text-[12.5px] leading-relaxed text-[var(--st-ink-muted)]">
                    {formatBriefText(submittedBrief)}
                  </pre>

                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href={`mailto:${SITE_CONFIG.contact.email.label}?subject=${encodeURIComponent(
                        `Project Inquiry: ${submittedBrief.service} — ${submittedBrief.name.trim()}`
                      )}&body=${encodeURIComponent(formatBriefText(submittedBrief))}`}
                      className="ng-btn-primary inline-flex items-center gap-2 px-5 py-2.5 text-[13.5px] font-medium"
                    >
                      <Mail size={15} aria-hidden="true" />
                      <span>Send via Email</span>
                    </a>

                    <a
                      href={`${SITE_CONFIG.contact.whatsapp.href}?text=${encodeURIComponent(
                        formatBriefText(submittedBrief)
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 border border-[var(--st-rule-strong)] bg-[var(--st-ground)] px-5 py-2.5 text-[13.5px] font-medium text-[var(--st-ink)] hover:border-[var(--st-accent)] transition-colors"
                    >
                      <MessageCircle size={15} aria-hidden="true" />
                      <span>Send via WhatsApp</span>
                    </a>

                    <button
                      type="button"
                      onClick={handleCopyBrief}
                      className="inline-flex items-center gap-2 border border-[var(--st-rule)] bg-[var(--st-elevated)] px-4 py-2.5 text-[13.5px] font-medium text-[var(--st-ink)] hover:border-[var(--st-rule-strong)] transition-colors cursor-pointer"
                    >
                      {copied ? (
                        <Check size={15} aria-hidden="true" />
                      ) : (
                        <Copy size={15} aria-hidden="true" />
                      )}
                      <span>{copied ? "Copied Brief" : "Copy Brief"}</span>
                    </button>
                  </div>

                  <div>
                    <button
                      type="button"
                      onClick={() => setSubmittedBrief(null)}
                      className="font-mono text-[12px] uppercase tracking-[0.08em] text-[var(--st-ink-muted)] hover:text-[var(--st-accent)] underline underline-offset-4 cursor-pointer"
                    >
                      Edit brief details
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
