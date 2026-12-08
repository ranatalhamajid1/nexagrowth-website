"use client";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Shield, X } from "lucide-react";

export default function CookieConsent() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      const consent = localStorage.getItem("ng-cookie-consent");
      if (!consent) {
        const timer = setTimeout(() => setVisible(true), 2500);
        return () => clearTimeout(timer);
      }
    } catch {
      // Ignore storage restrictions
    }
  }, []);

  const handleAccept = () => {
    try {
      localStorage.setItem("ng-cookie-consent", "accepted");
    } catch {
      // Ignore storage restrictions
    }
    setVisible(false);
  };

  const handleReject = () => {
    try {
      localStorage.setItem("ng-cookie-consent", "rejected");
    } catch {
      // Ignore storage restrictions
    }
    setVisible(false);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 16, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 12, scale: 0.97 }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          className="fixed bottom-[68px] sm:bottom-5 left-4 right-4 sm:right-auto z-[950] max-w-[400px]"
        >
          <div className="rounded-[10px] border border-[var(--line-strong)] glass-overlay p-4 flex flex-col gap-3">
            <div className="flex items-start gap-3">
              <Shield size={16} strokeWidth={1.5} className="text-[var(--accent)] shrink-0 mt-0.5" aria-hidden="true" />
              <p className="text-[12.5px] text-text-muted leading-relaxed flex-1 m-0">
                We use essential storage and analytics cookies to measure site speed.{" "}
                <Link href="/privacy" className="text-foreground underline underline-offset-2 hover:text-accent">
                  Privacy policy
                </Link>
              </p>
              <button
                type="button"
                onClick={handleReject}
                className="text-text-subtle hover:text-foreground transition-colors p-0.5 cursor-pointer"
                aria-label="Close cookie notice"
              >
                <X size={15} strokeWidth={1.5} />
              </button>
            </div>

            <div className="flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={handleReject}
                className="btn-motion h-8 px-3 rounded-[4px] text-[12px] font-medium text-text-muted hover:text-foreground border border-[var(--line-strong)] bg-[var(--bg-elevated)]/80 cursor-pointer"
              >
                Decline
              </button>
              <button
                type="button"
                onClick={handleAccept}
                className="btn-motion h-8 px-3.5 rounded-[4px] text-[12px] font-medium bg-[var(--btn-primary-bg)] text-[var(--btn-primary-fg)] hover:bg-[var(--btn-primary-hover)] cursor-pointer"
              >
                Accept
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
