"use client";
import React, { useState } from "react";
import { Mail, CheckCircle2, Send } from "lucide-react";
import { motion } from "framer-motion";

export default function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    setSubscribed(true);
  };

  return (
    <section className="mx-auto max-w-[700px] px-6 py-20 border-t border-glass-border" id="newsletter">
      <div className="glass p-8 md:p-12 rounded-[24px] border border-glass-border text-center relative overflow-hidden"
        style={{ background: "linear-gradient(135deg, rgba(32, 210, 190, 0.06) 0%, rgba(100, 160, 255, 0.04) 100%)" }}
      >
        <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-accent/50 to-transparent" />
        
        <div className="inline-flex items-center gap-2 text-[12px] font-medium text-accent px-4 py-1.5 rounded-full glass tracking-[0.06em] uppercase mb-5">
          <Mail size={12} className="text-accent" />
          Newsletter
        </div>
        <h2 className="font-serif text-3xl sm:text-4xl text-foreground font-normal mb-3">
          Stay Ahead of the Curve
        </h2>
        <p className="text-[14.5px] text-foreground/60 leading-relaxed max-w-[460px] mx-auto mb-8">
          Get weekly insights on SEO, AI tools, and digital growth strategies. Join 1,000+ marketers and developers who read our newsletter.
        </p>

        {subscribed ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex items-center justify-center gap-2 text-accent text-[15px] font-medium py-3"
          >
            <CheckCircle2 size={18} />
            <span>Check your inbox for a welcome email!</span>
          </motion.div>
        ) : (
          <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-3 max-w-[440px] mx-auto">
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="your@email.com"
              className="flex-1 glass border border-glass-border focus:border-accent hover:border-foreground/20 bg-glass-bg text-foreground placeholder:text-foreground/45 px-5 py-3.5 rounded-full text-[14px] outline-none transition-colors"
            />
            <button
              type="submit"
              className="font-sans text-[14px] font-medium text-background bg-foreground px-6 py-3.5 rounded-full hover:scale-[1.03] hover:shadow-md transition-all duration-300 flex items-center gap-2 justify-center"
            >
              <Send size={14} />
              <span>Subscribe</span>
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
