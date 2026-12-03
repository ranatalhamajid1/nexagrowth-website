"use client";
import React, { useState } from "react";
import { Phone, MapPin, Send, CheckCircle, ArrowRight, Shield, Mail, Copy, Check } from "lucide-react";
import MagneticButton from "./MagneticButton";

const SERVICES = [
  "Search Engine Optimization (SEO)",
  "Next.js Web Development",
  "E-Commerce Store Setup",
  "AI Automation & Chatbots",
  "Custom Software Development",
  "Performance Paid Campaigns",
  "High-Retention Video Editing",
  "Premium Branding & Identity"
];

const BUDGETS = [
  "$500 – $1,500 (Starter / Landing / MVP)",
  "$1,500 – $5,000 (Full-Stack / AI / E-Commerce)",
  "$5,000+ (Enterprise Platform / Custom SaaS)",
  "$1,000 – $3,000 / mo (Growth & SEO Retainer)",
  "PKR 50,000 – 300,000+ (Pakistan Local)"
];

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    website: "",
    service: "",
    budget: "",
    message: ""
  });

  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [isSuccess, setIsSuccess] = useState(false);
  const [preparedBrief, setPreparedBrief] = useState("");
  const [copied, setCopied] = useState(false);

  const validate = () => {
    const tempErrors: { [key: string]: string } = {};
    if (!formData.name.trim() || formData.name.trim().length < 2) {
      tempErrors.name = "Please enter your full name.";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      tempErrors.email = "Please enter a valid email address.";
    }
    if (formData.website.trim() && !/^(https?:\/\/)?([\da-z.-]+)\.([a-z.]{2,6})([\/\w .-]*)*\/?$/.test(formData.website.trim())) {
      tempErrors.website = "Please enter a valid website URL or leave it blank.";
    }
    if (!formData.service) {
      tempErrors.service = "Please select a growth channel.";
    }
    if (!formData.message.trim() || formData.message.trim().length < 10) {
      tempErrors.message = "Please describe your growth challenges (min 10 chars).";
    }

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const briefLines = [
      "NexaGrowth Free Diagnostic Audit Request",
      `Name: ${formData.name.trim()}`,
      `Email: ${formData.email.trim()}`,
      `Website: ${formData.website.trim() || "Not provided"}`,
      `Service: ${formData.service}`,
      `Budget: ${formData.budget || "Not provided"}`,
      `Challenge: ${formData.message.trim()}`
    ];

    setPreparedBrief(briefLines.join("\n"));
    setCopied(false);
    setIsSuccess(true);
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
  const mailtoHref = `mailto:contact@nexagrowth.xyz?subject=${encodeURIComponent(
    `Diagnostic Audit Request — ${formData.name.trim() || "New Lead"}`
  )}&body=${encodeURIComponent(preparedBrief)}`;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  return (
    <section id="contact" className="w-full bg-background py-24 md:py-32 border-t border-glass-border relative">
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-gold/5 rounded-full filter blur-[120px] pointer-events-none" />

      <div className="w-full max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-20">
          
          {/* Left Column: Direct Consultation Copy */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <div className="inline-flex items-center gap-2 bg-glass-bg border border-glass-border rounded-full px-4 py-1.5 text-[11px] font-semibold uppercase tracking-widest text-text-muted mb-6">
                <span>Direct Funnel Pipeline</span>
              </div>
              <h2 className="font-serif text-[36px] sm:text-[48px] md:text-[54px] font-normal leading-[1.15] text-foreground mb-6">
                Let&apos;s scale your brand <em className="italic text-foreground/60">without any fluff or generic strategy</em>.
              </h2>
              <p className="text-[14px] text-text-muted leading-relaxed mb-12">
                Book a completely free 15-minute diagnostic growth audit or structural consulting session. We&apos;ll audit your code speed, sitemap rankings, and performance campaigns in real time.
              </p>

              {/* Direct Info */}
              <div className="flex flex-col gap-6 mb-12">
                <a 
                  href="https://wa.me/923390061165?text=Hi%20NexaGrowth,%20I'd%20like%20to%20book%20a%20free%20growth%20audit!"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 group p-4 rounded-xl border border-glass-border bg-glass-bg hover:bg-glass-hover hover:border-foreground/20 transition-all duration-300 w-fit"
                >
                  <div className="h-10 w-10 rounded-full bg-emerald-500/10 text-emerald-500 flex items-center justify-center">
                    <Phone size={18} />
                  </div>
                  <div>
                    <span className="block text-[10px] font-semibold uppercase tracking-wider text-text-subtle">WhatsApp Direct</span>
                    <span className="text-[14px] font-semibold text-foreground group-hover:text-emerald-500 transition-colors duration-300">+92 339 0061165</span>
                  </div>
                </a>

                <div className="flex items-center gap-4 p-4 w-fit">
                  <div className="h-10 w-10 rounded-full bg-accent/10 text-accent flex items-center justify-center">
                    <MapPin size={18} />
                  </div>
                  <div>
                    <span className="block text-[10px] font-semibold uppercase tracking-wider text-text-subtle">Global Coverage</span>
                    <span className="text-[14px] font-semibold text-foreground">USA · UK · UAE · Europe · Canada · Pakistan</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="text-[11px] text-text-subtle flex items-center gap-2 border-t border-glass-border pt-6">
              <Shield size={14} className="text-accent" />
              <span>We never spam. Strict data privacy NDA active.</span>
            </div>
          </div>

          {/* Right Column: Direct Glass Form */}
          <div className="lg:col-span-7">
            <div className="p-8 md:p-10 rounded-[32px] bg-glass-bg border border-glass-border shadow-2xl relative">
              
              {isSuccess ? (
                <div className="py-10 text-center flex flex-col items-center justify-center" role="status" aria-live="polite">
                  <div className="h-16 w-16 rounded-full bg-accent/15 text-accent flex items-center justify-center mb-6">
                    <CheckCircle size={32} />
                  </div>
                  <h3 className="font-serif text-[28px] text-foreground leading-tight mb-3">Your diagnostic brief is ready</h3>
                  <p className="text-[13px] text-text-muted leading-relaxed max-w-md mx-auto mb-6">
                    Send your prepared brief directly via WhatsApp or Email so our engineering and growth team receives it immediately.
                  </p>
                  <div className="flex flex-wrap items-center justify-center gap-3 mb-6">
                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-[13px] font-semibold text-background bg-foreground rounded-full px-6 py-3 hover:opacity-90 transition-opacity"
                    >
                      <Phone size={14} />
                      <span>Send via WhatsApp</span>
                    </a>
                    <a
                      href={mailtoHref}
                      className="inline-flex items-center gap-2 text-[13px] font-semibold text-foreground bg-glass-bg border border-glass-border rounded-full px-6 py-3 hover:border-accent transition-colors"
                    >
                      <Mail size={14} />
                      <span>Send via Email</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyBrief}
                      className="inline-flex items-center gap-2 text-[13px] font-medium text-text-muted hover:text-foreground bg-glass-bg border border-glass-border rounded-full px-5 py-3 transition-colors cursor-pointer"
                    >
                      {copied ? <Check size={14} className="text-accent" /> : <Copy size={14} />}
                      <span>{copied ? "Copied" : "Copy Brief"}</span>
                    </button>
                  </div>
                  <button 
                    type="button"
                    onClick={() => setIsSuccess(false)}
                    className="text-[13px] font-semibold text-accent hover:underline flex items-center gap-1.5 cursor-pointer"
                  >
                    <span>Edit or start another brief</span>
                    <ArrowRight size={12} />
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-6">
                  
                  {/* Name and Email */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="name" className="block text-[11px] font-semibold uppercase tracking-wider text-text-muted mb-2">Full Name *</label>
                      <input 
                        type="text" 
                        id="name"
                        name="name"
                        autoComplete="name"
                        value={formData.name}
                        onChange={handleChange}
                        className={`w-full bg-background/50 border ${errors.name ? "border-red-500" : "border-glass-border focus:border-accent"} rounded-full px-5 py-3 text-[13px] text-foreground outline-none transition-all duration-300`}
                        placeholder="Rana Talha"
                      />
                      {errors.name && <span role="alert" className="block text-[11px] text-red-500 mt-1">{errors.name}</span>}
                    </div>

                    <div>
                      <label htmlFor="email" className="block text-[11px] font-semibold uppercase tracking-wider text-text-muted mb-2">Business Email *</label>
                      <input 
                        type="email" 
                        id="email"
                        name="email"
                        autoComplete="email"
                        spellCheck={false}
                        value={formData.email}
                        onChange={handleChange}
                        className={`w-full bg-background/50 border ${errors.email ? "border-red-500" : "border-glass-border focus:border-accent"} rounded-full px-5 py-3 text-[13px] text-foreground outline-none transition-all duration-300`}
                        placeholder="talha@brand.com"
                      />
                      {errors.email && <span role="alert" className="block text-[11px] text-red-500 mt-1">{errors.email}</span>}
                    </div>
                  </div>

                  {/* Website */}
                  <div>
                    <label htmlFor="website" className="block text-[11px] font-semibold uppercase tracking-wider text-text-muted mb-2">Company Website URL (Optional)</label>
                    <input
                      type="url"
                      id="website"
                      name="website"
                      autoComplete="url"
                      spellCheck={false}
                      value={formData.website}
                      onChange={handleChange}
                      className={`w-full bg-background/50 border ${errors.website ? "border-red-500" : "border-glass-border focus:border-accent"} rounded-full px-5 py-3 text-[13px] text-foreground outline-none transition-all duration-300`}
                      placeholder="https://mybrand.com"
                    />
                    {errors.website && <span role="alert" className="block text-[11px] text-red-500 mt-1">{errors.website}</span>}
                  </div>

                  {/* Service and Budget */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="service" className="block text-[11px] font-semibold uppercase tracking-wider text-text-muted mb-2">Target Growth Channel *</label>
                      <select 
                        id="service"
                        name="service"
                        value={formData.service}
                        onChange={handleChange}
                        className="w-full bg-background/50 border border-glass-border focus:border-accent rounded-full px-5 py-3 text-[13px] text-foreground outline-none transition-all duration-300 cursor-pointer appearance-none"
                      >
                        <option value="" className="bg-background text-foreground">Select service...</option>
                        {SERVICES.map((s) => (
                          <option key={s} value={s} className="bg-background text-foreground">{s}</option>
                        ))}
                      </select>
                      {errors.service && <span role="alert" className="block text-[11px] text-red-500 mt-1">{errors.service}</span>}
                    </div>

                    <div>
                      <label htmlFor="budget" className="block text-[11px] font-semibold uppercase tracking-wider text-text-muted mb-2">Monthly Ads/Growth Budget</label>
                      <select 
                        id="budget"
                        name="budget"
                        value={formData.budget}
                        onChange={handleChange}
                        className="w-full bg-background/50 border border-glass-border focus:border-accent rounded-full px-5 py-3 text-[13px] text-foreground outline-none transition-all duration-300 cursor-pointer appearance-none"
                      >
                        <option value="" className="bg-background text-foreground">Select budget range...</option>
                        {BUDGETS.map((b) => (
                          <option key={b} value={b} className="bg-background text-foreground">{b}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Message */}
                  <div>
                    <label htmlFor="message" className="block text-[11px] font-semibold uppercase tracking-wider text-text-muted mb-2">Describe Your Current Funnel &amp; Growth Challenges *</label>
                    <textarea 
                      id="message"
                      name="message"
                      rows={4}
                      value={formData.message}
                      onChange={handleChange}
                      className={`w-full bg-background/50 border ${errors.message ? "border-red-500" : "border-glass-border focus:border-accent"} rounded-2xl px-5 py-3 text-[13px] text-foreground outline-none transition-all duration-300 resize-none`}
                      placeholder="My e-commerce store drops cart conversions at the checkout stage, or my Google search ranking has dropped..."
                    />
                    {errors.message && <span role="alert" className="block text-[11px] text-red-500 mt-1">{errors.message}</span>}
                  </div>

                  {/* Submit button */}
                  <div className="mt-4">
                    <MagneticButton className="w-full">
                      <button
                        type="submit"
                        className="w-full text-[15px] font-semibold text-background bg-foreground rounded-full py-4 flex items-center justify-center transition-all duration-300 hover:bg-foreground/90 cursor-pointer group"
                      >
                        <span>Prepare Free Diagnostic Audit Brief</span>
                        <Send size={14} className="ml-2.5 transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300" />
                      </button>
                    </MagneticButton>
                  </div>

                </form>
              )}

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
