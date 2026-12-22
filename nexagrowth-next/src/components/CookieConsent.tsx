"use client";
import React, { useState, useEffect } from "react";
import Link from "next/link";

const STATES = ["analytics_storage", "ad_storage", "ad_user_data", "ad_personalization"];

/** Tells Google Analytics and AdSense about the choice, and removes analytics cookies after a "no". */
function applyConsent(value: "granted" | "denied") {
  const { gtag } = window as Window & { gtag?: (...args: unknown[]) => void };
  gtag?.("consent", "update", Object.fromEntries(STATES.map((k) => [k, value])));
  if (value === "granted") return;
  const host = location.hostname.replace(/^www\./, "");
  for (const cookie of document.cookie.split("; ")) {
    const name = cookie.split("=")[0];
    if (!name.startsWith("_ga")) continue;
    document.cookie = `${name}=; Max-Age=0; path=/`;
    document.cookie = `${name}=; Max-Age=0; path=/; domain=.${host}`;
  }
}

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
    applyConsent("granted");
    setVisible(false);
  };

  const handleReject = () => {
    try {
      localStorage.setItem("ng-cookie-consent", "rejected");
    } catch {
      // Ignore storage restrictions
    }
    applyConsent("denied");
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div role="region" aria-label="Cookie notice" className="chat-in fixed bottom-5 left-5 right-[88px] z-[70] max-w-[420px] rounded-[16px] bg-[var(--bg-elevated)] p-5 shadow-[var(--shadow-lg)]">
      <p className="m-0 mb-4 leading-relaxed text-[var(--fg-secondary)]">
        We use cookies to measure visits and show ads. <Link href="/privacy" className="link">Privacy policy</Link>
      </p>
      <div className="row">
        <button type="button" className="btn sm" onClick={handleAccept}>Accept</button>
        <button type="button" className="btn sm line" onClick={handleReject}>Decline</button>
      </div>
    </div>
  );
}
