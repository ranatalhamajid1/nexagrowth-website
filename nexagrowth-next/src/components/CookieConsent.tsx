"use client";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Shield, X } from "lucide-react";

export default function CookieConsent() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem("ng-cookie-consent");
    if (!consent) {
      const timer = setTimeout(() => setVisible(true), 2500);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem("ng-cookie-consent", "accepted");
    setVisible(false);
  };

  const handleReject = () => {
    localStorage.setItem("ng-cookie-consent", "rejected");
    setVisible(false);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 80, opacity: 0 }}
          transition={{ type: "spring", damping: 28, stiffness: 240 }}
          className="fixed bottom-4 left-4 right-4 sm:right-auto z-[200] max-w-[440px]"
        >
          <div className="glass rounded-2xl border border-white/10 p-4 shadow-[0_12px_40px_rgba(0,0,0,0.45)] flex flex-col gap-3"
            style={{ background: "rgba(4, 20, 35, 0.94)", backdropFilter: "blur(20px) saturate(1.6)" }}
          >
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-lg bg-accent/15 border border-accent/25 text-accent flex items-center justify-center flex-shrink-0 mt-0.5">
                <Shield size={15} />
              </div>
              <p className="text-[12.5px] text-white/80 leading-relaxed flex-1">
                We use essential storage and analytics cookies to improve performance.{" "}
                <Link href="/privacy" className="text-accent hover:text-white underline underline-offset-2 transition-colors">
                  Privacy Policy
                </Link>
              </p>
              <button
                type="button"
                onClick={handleReject}
                className="text-white/40 hover:text-white transition-colors p-1 cursor-pointer"
                aria-label="Close cookie banner"
              >
                <X size={15} />
              </button>
            </div>

            <div className="flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={handleReject}
                className="text-[12px] font-medium text-white/70 hover:text-white px-3.5 py-2 rounded-full border border-white/10 hover:border-white/25 transition-colors cursor-pointer"
              >
                Reject
              </button>
              <button
                type="button"
                onClick={handleAccept}
                className="text-[12px] font-medium text-[#001f3d] bg-white hover:bg-white/90 px-4 py-2 rounded-full transition-colors shadow-sm cursor-pointer"
              >
                Accept All
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
