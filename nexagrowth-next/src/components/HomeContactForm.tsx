"use client";
import React, { useState } from "react";
import { Sparkles, Mail, PhoneCall, ArrowRight } from "lucide-react";
import { SITE } from "../lib/seo";

export default function HomeContactForm() {
  const [formSubmitted, setFormSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    formData.append("_subject", "New NexaGrowth Premium Audit Request!");
    formData.append("_captcha", "false");
    
    try {
      await fetch("https://formsubmit.co/ajax/ranatalhamajid@gmail.com", {
        method: "POST",
        body: formData,
        headers: {
          'Accept': 'application/json'
        }
      });
    } catch (err) {
      console.error("Form submission error:", err);
    }
    
    setFormSubmitted(true);
  };

  return (
    <section className="mx-auto max-w-[800px] px-6 py-20 border-t border-glass-border" id="contact">
      <div className="text-center flex flex-col items-center mb-16">
        <div className="inline-flex items-center gap-2 text-[12px] font-medium text-accent px-4 py-1.5 rounded-full glass tracking-[0.06em] uppercase mb-4">
          <Sparkles size={12} className="text-accent animate-pulse" />
          Scale Today
        </div>
        <h2 className="font-serif text-4xl sm:text-5xl text-foreground font-normal mb-4">
          Start Your Free Consultation
        </h2>
        <p className="text-[14.5px] text-foreground/60 leading-relaxed max-w-[500px]">
          Tell us about your brand. We&apos;ll respond within 24 hours with a free, tailored growth strategy — no strings attached.
        </p>
        
        {/* Contact Info Badges */}
        <div className="flex items-center gap-4 mt-6 flex-wrap justify-center">
          <a href={`mailto:${SITE.email}`} className="inline-flex items-center gap-2 text-[12px] text-foreground/60 hover:text-foreground transition-colors glass px-4 py-2 rounded-full border border-glass-border hover:bg-glass-hover">
            <Mail size={12} />
            <span>{SITE.email}</span>
          </a>
          <a href={SITE.whatsapp} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-[12px] text-foreground/60 hover:text-green-500 transition-colors glass px-4 py-2 rounded-full border border-glass-border hover:bg-glass-hover">
            <PhoneCall size={12} />
            <span>{SITE.phone.replace("+92", "0")}</span>
          </a>
        </div>
      </div>

      {formSubmitted ? (
        <div 
          className="glass p-8 md:p-12 rounded-[24px] text-center border border-accent/40 shadow-lg"
          style={{ background: "rgba(32, 210, 190, 0.05)" }}
        >
          <h3 className="font-serif text-2xl text-foreground mb-3">Audit Strategy Request Received!</h3>
          <p className="text-[14.5px] text-foreground/60 leading-relaxed mb-6">
            Thank you! Talha will personally analyze your website and get back to you on WhatsApp within 12-24 hours. Let&apos;s make something amazing together!
          </p>
          <a 
            href={SITE.whatsapp} 
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-[13.5px] font-medium text-white bg-green-500 hover:bg-green-600 px-6 py-3 rounded-full transition-colors shadow-[0_4px_20px_rgba(37,211,102,0.3)]"
          >
            <span>Instant WhatsApp Strategy Chat</span>
          </a>
        </div>
      ) : (
        <form 
          onSubmit={handleSubmit}
          className="glass p-8 md:p-12 rounded-[24px] border border-glass-border bg-glass-bg flex flex-col gap-6 shadow-sm"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="flex flex-col gap-2">
              <label htmlFor="name" className="text-[12px] font-semibold text-foreground/80 tracking-wider uppercase">Your Name *</label>
              <input 
                type="text" 
                id="name" 
                name="name"
                required 
                placeholder="Talha Majid"
                className="glass border border-glass-border focus:border-accent hover:border-foreground/20 bg-transparent text-foreground px-5 py-3 rounded-[12px] text-[14.5px] outline-none transition-colors"
              />
            </div>
            <div className="flex flex-col gap-2">
              <label htmlFor="whatsapp" className="text-[12px] font-semibold text-foreground/80 tracking-wider uppercase">WhatsApp / Contact Number *</label>
              <input 
                type="tel" 
                id="whatsapp" 
                name="whatsapp"
                required 
                placeholder={SITE.phone}
                className="glass border border-glass-border focus:border-accent hover:border-foreground/20 bg-transparent text-foreground px-5 py-3 rounded-[12px] text-[14.5px] outline-none transition-colors"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="flex flex-col gap-2">
              <label htmlFor="email" className="text-[12px] font-semibold text-foreground/80 tracking-wider uppercase">Email Address</label>
              <input 
                type="email" 
                id="email" 
                name="email"
                placeholder="client@growthbrand.com"
                className="glass border border-glass-border focus:border-accent hover:border-foreground/20 bg-transparent text-foreground px-5 py-3 rounded-[12px] text-[14.5px] outline-none transition-colors"
              />
            </div>
            <div className="flex flex-col gap-2">
              <label htmlFor="website" className="text-[12px] font-semibold text-foreground/80 tracking-wider uppercase">Website / Page URL *</label>
              <input 
                type="url" 
                id="website" 
                name="website"
                required 
                placeholder="https://mybrand.com"
                className="glass border border-glass-border focus:border-accent hover:border-foreground/20 bg-transparent text-foreground px-5 py-3 rounded-[12px] text-[14.5px] outline-none transition-colors"
              />
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="goals" className="text-[12px] font-semibold text-foreground/80 tracking-wider uppercase">Describe Your Growth Goals & Blockages *</label>
            <textarea 
              id="goals" 
              name="goals"
              required 
              rows={4}
              placeholder="Tell us about your business. (e.g. 'We are an online shoes brand based in Lahore. We want to design a custom e-commerce web portal and scale organic search traffic...')"
              className="glass border border-glass-border focus:border-accent hover:border-foreground/20 bg-transparent text-foreground px-5 py-4 rounded-[12px] text-[14.5px] outline-none resize-none transition-colors"
            />
          </div>

          <button 
            type="submit"
            className="mt-2 inline-flex items-center justify-center gap-2 font-sans text-[14.5px] font-medium text-background bg-foreground hover:scale-[1.02] hover:shadow-md active:scale-100 py-4 rounded-full cursor-pointer transition-all duration-300"
          >
            <span>Submit & Book Strategy Audit</span>
            <ArrowRight size={15} />
          </button>

          <p className="text-center text-[11px] text-foreground/40 mt-1">
            We&apos;ll get back to you within 24 hours.
          </p>
        </form>
      )}
    </section>
  );
}
