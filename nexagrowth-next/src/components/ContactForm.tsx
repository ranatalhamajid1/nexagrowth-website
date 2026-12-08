"use client";
import React, { useState } from "react";
import { Phone, MapPin, Send, CheckCircle, ArrowRight, Shield, Mail, Copy, Check } from "lucide-react";
import { MotionReveal, MagneticAction } from "./MotionPrimitives";

const SERVICES = [
  "Search Engine Optimization (SEO)",
  "Next.js Web Development",
  "E-Commerce Store Setup",
  "AI Automation & Chatbots",
  "Custom Software Development",
  "Performance Paid Campaigns",
  "High-Retention Video Editing",
  "Branding & Interface Design",
];

const BUDGETS = [
  "$500 – $1,500 (Starter / Landing / MVP)",
  "$1,500 – $5,000 (Full-Stack / AI / E-Commerce)",
  "$5,000+ (Enterprise Platform / Custom SaaS)",
  "$1,000 – $3,000 / mo (Growth & SEO Retainer)",
  "PKR 50,000 – 300,000+ (Pakistan Local)",
];

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    website: "",
    service: "",
    budget: "",
    message: "",
    _gotcha: "",
  });

  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [recordedRef, setRecordedRef] = useState<string | null>(null);
  const [preparedBrief, setPreparedBrief] = useState("");
  const [copied, setCopied] = useState(false);

  const validate = () => {
    const tempErrors: { [key: string]: string } = {};
    if (!formData.name.trim() || formData.name.trim().length < 2) {
      tempErrors.name = "Enter your full name";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      tempErrors.email = "Enter a valid email address";
    }
    if (
      formData.website.trim() &&
      !/^(https?:\/\/)?([\da-z.-]+)\.([a-z.]{2,6})([\/\w .-]*)*\/?$/.test(formData.website.trim())
    ) {
      tempErrors.website = "Enter a valid website URL or leave blank";
    }
    if (!formData.service) {
      tempErrors.service = "Select a primary service";
    }
    if (!formData.message.trim() || formData.message.trim().length < 10) {
      tempErrors.message = "Describe your current goals or bottlenecks (at least 10 characters)";
    }

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting || !validate()) return;

    setSubmitError(null);
    setIsSubmitting(true);

    const briefLines = [
      "NexaGrowth Diagnostic Audit Request",
      `Name: ${formData.name.trim()}`,
      `Email: ${formData.email.trim()}`,
      `Website: ${formData.website.trim() || "Not provided"}`,
      `Service: ${formData.service}`,
      `Budget: ${formData.budget || "Not provided"}`,
      `Challenge: ${formData.message.trim()}`,
    ];

    try {
      const response = await fetch("/api/confirm-lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          website: formData.website,
          service: formData.service,
          budget: formData.budget,
          message: formData.message,
          _gotcha: formData._gotcha,
        }),
      });
      const data = (await response.json().catch(() => ({}))) as {
        ok?: boolean;
        enquiry_ref?: string;
        error?: string;
      };

      if (response.ok && data.ok) {
        setRecordedRef(data.enquiry_ref ?? null);
        setPreparedBrief(briefLines.join("\n"));
        setCopied(false);
        setIsSuccess(true);
        return;
      }

      if (response.status === 400 || response.status === 429) {
        setSubmitError(data.error || "Please check your details and try again.");
        return;
      }

      setRecordedRef(null);
      setPreparedBrief(briefLines.join("\n"));
      setCopied(false);
      setIsSuccess(true);
    } catch {
      setRecordedRef(null);
      setPreparedBrief(briefLines.join("\n"));
      setCopied(false);
      setIsSuccess(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCopyBrief = async () => {
    if (!preparedBrief) return;
    try {
      await navigator.clipboard.writeText(preparedBrief);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const whatsappHref = `https://wa.me/923390061165?text=${encodeURIComponent(preparedBrief)}`;
  const mailtoHref = `mailto:rtmajid.business@gmail.com?subject=${encodeURIComponent(
    `Diagnostic Audit Request — ${formData.name.trim() || "New Lead"}`
  )}&body=${encodeURIComponent(preparedBrief)}`;

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  return (
    <section
      id="contact"
      className="band-avionics w-full py-20 md:py-28 border-t border-[var(--band-border)]"
      aria-labelledby="contact-heading"
    >
      <div className="w-full max-w-[1320px] mx-auto px-5 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Direct Engineering Intake Info */}
          <MotionReveal className="lg:col-span-5 flex flex-col justify-between gap-10">
            <div>
              <div className="font-mono text-[12px] text-[var(--band-subtle)] mb-3">
                08 · Direct intake desk
              </div>
              <h2
                id="contact-heading"
                className="font-sans text-[32px] sm:text-[42px] font-medium leading-[1.1] tracking-[-0.02em] text-[var(--band-fg)] mb-5"
              >
                Request a 15-minute diagnostic audit
              </h2>
              <p className="text-[15px] text-[var(--band-muted)] leading-relaxed mb-8">
                Share your website, software goal, or workflow bottleneck. We review Core Web Vitals, technical SEO structure, and delivery scope before proposing next steps.
              </p>

              <dl className="border-t border-[var(--band-border)] m-0">
                <div className="flex items-center justify-between gap-4 py-4 px-2 -mx-2 rounded-[4px] border-b border-[var(--band-border)] hover:bg-[var(--band-raised)]/50 transition-colors">
                  <dt className="flex items-center gap-2.5 text-[13px] text-[var(--band-muted)]">
                    <Phone size={15} strokeWidth={1.5} className="text-[var(--band-subtle)]" aria-hidden="true" />
                    <span>WhatsApp direct</span>
                  </dt>
                  <dd className="m-0">
                    <a
                      href="https://wa.me/923390061165?text=Hi%20NexaGrowth,%20I'd%20like%20to%20request%20a%20diagnostic%20audit."
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono text-[13px] text-[var(--band-fg)] hover:text-[var(--band-accent)] transition-colors"
                    >
                      +92 339 0061165
                    </a>
                  </dd>
                </div>

                <div className="flex items-center justify-between gap-4 py-4 px-2 -mx-2 rounded-[4px] border-b border-[var(--band-border)] hover:bg-[var(--band-raised)]/50 transition-colors">
                  <dt className="flex items-center gap-2.5 text-[13px] text-[var(--band-muted)]">
                    <Mail size={15} strokeWidth={1.5} className="text-[var(--band-subtle)]" aria-hidden="true" />
                    <span>Direct email</span>
                  </dt>
                  <dd className="m-0">
                    <a
                      href="mailto:rtmajid.business@gmail.com"
                      className="font-mono text-[13px] text-[var(--band-fg)] hover:text-[var(--band-accent)] transition-colors"
                    >
                      rtmajid.business@gmail.com
                    </a>
                  </dd>
                </div>

                <div className="flex items-center justify-between gap-4 py-4 px-2 -mx-2 rounded-[4px] border-b border-[var(--band-border)] hover:bg-[var(--band-raised)]/50 transition-colors">
                  <dt className="flex items-center gap-2.5 text-[13px] text-[var(--band-muted)]">
                    <MapPin size={15} strokeWidth={1.5} className="text-[var(--band-subtle)]" aria-hidden="true" />
                    <span>Delivery coverage</span>
                  </dt>
                  <dd className="m-0 font-mono text-[12.5px] text-[var(--band-fg)]">
                    USA · UK · CA · UAE · PK
                  </dd>
                </div>
              </dl>
            </div>

            <div className="flex flex-col gap-3">
              <div className="avionics-ticks" aria-hidden="true" />
              <div className="text-[12px] text-[var(--band-subtle)] flex items-center gap-2">
                <Shield size={14} strokeWidth={1.5} className="text-[var(--band-accent)] shrink-0" aria-hidden="true" />
                <span>Confidential intake. Zero automated spam sequences.</span>
              </div>
            </div>
          </MotionReveal>

          {/* Right Column: Frosted Smoked-Glass Instrument Form Panel */}
          <MotionReveal delay={0.08} className="lg:col-span-7">
            <div className="p-6 md:p-8 rounded-[8px] glass-avionics border border-[var(--band-border-strong)] hover:border-[var(--band-accent)]/40 transition-colors">
              {isSuccess ? (
                <div className="py-8 flex flex-col items-start gap-5" role="status" aria-live="polite">
                  <div className="inline-flex items-center gap-2 font-mono text-[12px] text-[#4CC38A]">
                    <CheckCircle size={16} strokeWidth={1.5} />
                    <span>{recordedRef ? `Brief logged · Ref ${recordedRef}` : "Brief prepared"}</span>
                  </div>
                  <h3 className="font-sans text-[24px] font-medium text-[var(--band-fg)] m-0">
                    {recordedRef ? "Diagnostic brief received" : "Your diagnostic brief is ready"}
                  </h3>
                  <p className="text-[14px] text-[var(--band-muted)] leading-relaxed m-0 max-w-lg">
                    {recordedRef
                      ? "Your request is logged for engineering review. You can also send a copy directly over WhatsApp or email below."
                      : "Send your prepared brief directly over WhatsApp or email so our engineering team receives it immediately."}
                  </p>
                  <div className="flex flex-wrap gap-2.5 pt-2">
                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-motion inline-flex items-center gap-2 h-10 px-4 rounded-[4px] bg-[var(--band-btn-bg)] text-[var(--band-btn-fg)] text-[13px] font-semibold"
                    >
                      <Phone size={14} strokeWidth={1.5} />
                      <span>Send via WhatsApp</span>
                    </a>
                    <a
                      href={mailtoHref}
                      className="btn-motion inline-flex items-center gap-2 h-10 px-4 rounded-[4px] bg-[var(--band-raised)] border border-[var(--band-border-strong)] text-[var(--band-fg)] text-[13px] font-medium"
                    >
                      <Mail size={14} strokeWidth={1.5} />
                      <span>Send via email</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyBrief}
                      className="btn-motion inline-flex items-center gap-2 h-10 px-4 rounded-[4px] bg-[var(--band-raised)] border border-[var(--band-border)] text-[var(--band-muted)] hover:text-[var(--band-fg)] text-[13px] font-medium cursor-pointer"
                    >
                      {copied ? <Check size={14} strokeWidth={1.5} className="text-[#4CC38A]" /> : <Copy size={14} strokeWidth={1.5} />}
                      <span>{copied ? "Copied" : "Copy brief"}</span>
                    </button>
                  </div>
                  <button
                    type="button"
                    onClick={() => setIsSuccess(false)}
                    className="text-[13px] font-medium text-[var(--band-accent)] inline-flex items-center gap-1.5 cursor-pointer pt-2"
                  >
                    <span>Edit or submit another brief</span>
                    <ArrowRight size={13} strokeWidth={1.5} />
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
                  <div className="hidden" aria-hidden="true">
                    <label htmlFor="cf-gotcha">Leave this field blank</label>
                    <input
                      id="cf-gotcha"
                      name="_gotcha"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={formData._gotcha}
                      onChange={handleChange}
                    />
                  </div>

                  {submitError && (
                    <div
                      role="alert"
                      className="text-[13px] text-[#EB5E62] border border-[#EB5E62]/30 bg-[#EB5E62]/10 rounded-[4px] px-4 py-3"
                    >
                      {submitError}
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="name" className="block text-[13px] text-[var(--band-muted)] mb-1.5">
                        Full name
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        autoComplete="name"
                        value={formData.name}
                        onChange={handleChange}
                        className={`w-full h-10 bg-[var(--band-bg)] border ${
                          errors.name ? "border-[#EB5E62]" : "border-[var(--band-border-strong)] focus:border-[var(--band-accent)]"
                        } rounded-[4px] px-3.5 text-[13.5px] text-[var(--band-fg)] placeholder:text-[var(--band-subtle)] outline-none transition-colors`}
                        placeholder="Your name"
                      />
                      {errors.name && (
                        <span role="alert" className="block text-[12px] text-[#EB5E62] mt-1">
                          {errors.name}
                        </span>
                      )}
                    </div>

                    <div>
                      <label htmlFor="email" className="block text-[13px] text-[var(--band-muted)] mb-1.5">
                        Work email
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        autoComplete="email"
                        spellCheck={false}
                        value={formData.email}
                        onChange={handleChange}
                        className={`w-full h-10 bg-[var(--band-bg)] border ${
                          errors.email ? "border-[#EB5E62]" : "border-[var(--band-border-strong)] focus:border-[var(--band-accent)]"
                        } rounded-[4px] px-3.5 text-[13.5px] text-[var(--band-fg)] placeholder:text-[var(--band-subtle)] outline-none transition-colors`}
                        placeholder="name@company.com"
                      />
                      {errors.email && (
                        <span role="alert" className="block text-[12px] text-[#EB5E62] mt-1">
                          {errors.email}
                        </span>
                      )}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="website" className="block text-[13px] text-[var(--band-muted)] mb-1.5">
                      Website URL (optional)
                    </label>
                    <input
                      type="url"
                      id="website"
                      name="website"
                      autoComplete="url"
                      spellCheck={false}
                      value={formData.website}
                      onChange={handleChange}
                      className={`w-full h-10 bg-[var(--band-bg)] border ${
                        errors.website ? "border-[#EB5E62]" : "border-[var(--band-border-strong)] focus:border-[var(--band-accent)]"
                      } rounded-[4px] px-3.5 text-[13.5px] text-[var(--band-fg)] placeholder:text-[var(--band-subtle)] outline-none transition-colors`}
                      placeholder="https://example.com"
                    />
                    {errors.website && (
                      <span role="alert" className="block text-[12px] text-[#EB5E62] mt-1">
                        {errors.website}
                      </span>
                    )}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="service" className="block text-[13px] text-[var(--band-muted)] mb-1.5">
                        Primary service
                      </label>
                      <select
                        id="service"
                        name="service"
                        value={formData.service}
                        onChange={handleChange}
                        className="w-full h-10 bg-[var(--band-bg)] border border-[var(--band-border-strong)] focus:border-[var(--band-accent)] rounded-[4px] px-3 text-[13.5px] text-[var(--band-fg)] outline-none transition-colors cursor-pointer"
                      >
                        <option value="">Select service</option>
                        {SERVICES.map((s) => (
                          <option key={s} value={s}>
                            {s}
                          </option>
                        ))}
                      </select>
                      {errors.service && (
                        <span role="alert" className="block text-[12px] text-[#EB5E62] mt-1">
                          {errors.service}
                        </span>
                      )}
                    </div>

                    <div>
                      <label htmlFor="budget" className="block text-[13px] text-[var(--band-muted)] mb-1.5">
                        Estimated budget (optional)
                      </label>
                      <select
                        id="budget"
                        name="budget"
                        value={formData.budget}
                        onChange={handleChange}
                        className="w-full h-10 bg-[var(--band-bg)] border border-[var(--band-border-strong)] focus:border-[var(--band-accent)] rounded-[4px] px-3 text-[13.5px] text-[var(--band-fg)] outline-none transition-colors cursor-pointer"
                      >
                        <option value="">Select budget range</option>
                        {BUDGETS.map((b) => (
                          <option key={b} value={b}>
                            {b}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-[13px] text-[var(--band-muted)] mb-1.5">
                      Project scope or current bottleneck
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={4}
                      value={formData.message}
                      onChange={handleChange}
                      className={`w-full bg-[var(--band-bg)] border ${
                        errors.message ? "border-[#EB5E62]" : "border-[var(--band-border-strong)] focus:border-[var(--band-accent)]"
                      } rounded-[4px] p-3.5 text-[13.5px] text-[var(--band-fg)] placeholder:text-[var(--band-subtle)] outline-none transition-colors resize-y`}
                      placeholder="Describe what you need engineered, automated, or audited"
                    />
                    {errors.message && (
                      <span role="alert" className="block text-[12px] text-[#EB5E62] mt-1">
                        {errors.message}
                      </span>
                    )}
                  </div>

                  <MagneticAction strength={0.08} className="w-full block mt-1">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="btn-motion group w-full h-11 rounded-[4px] bg-[var(--band-btn-bg)] text-[var(--band-btn-fg)] text-[14px] font-semibold flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                    >
                      <span>{isSubmitting ? "Submitting brief" : "Submit diagnostic brief"}</span>
                      <Send size={14} strokeWidth={1.5} className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </button>
                  </MagneticAction>
                </form>
              )}
            </div>
          </MotionReveal>
        </div>
      </div>
    </section>
  );
}
