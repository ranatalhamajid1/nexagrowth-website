"use client";
import React, { useCallback, useEffect, useRef, useState } from "react";
import { useTheme } from "./ThemeProvider";
import { isValidSlug } from "../lib/security";

interface ToolIframeProps {
  slug: string;
  title: string;
}

export default function ToolIframe({ slug, title }: ToolIframeProps) {
  const { theme } = useTheme();
  const embedTheme: "light" | "dark" = theme === "dark" ? "dark" : "light";
  const iframeRef = useRef<HTMLIFrameElement>(null);

  // Capture initial theme once on mount so live theme changes propagate via
  // same-origin postMessage without reloading the iframe or wiping user input.
  const [initialTheme] = useState<"light" | "dark">(() => embedTheme);

  const syncThemeToIframe = useCallback((nextTheme: "light" | "dark") => {
    const iframe = iframeRef.current;
    if (!iframe || typeof window === "undefined") return;

    try {
      // Safe same-origin postMessage restricted strictly to window.location.origin
      iframe.contentWindow?.postMessage(
        { type: "NG_THEME_CHANGE", theme: nextTheme },
        window.location.origin
      );
    } catch {
      // Ignore transient load-time messaging errors; onLoad will resync
    }

    try {
      // Direct same-origin attribute fallback for tools that rely on data-theme
      const doc = iframe.contentDocument;
      if (doc?.documentElement) {
        doc.documentElement.setAttribute("data-theme", nextTheme);
        doc.documentElement.style.colorScheme = nextTheme;
      }
    } catch {
      // Ignore if cross-origin or unavailable
    }
  }, []);

  useEffect(() => {
    syncThemeToIframe(embedTheme);
  }, [embedTheme, syncThemeToIframe]);

  if (!isValidSlug(slug)) {
    return (
      <div className="flex h-[calc(100%-48px)] items-center justify-center p-6 text-sm text-[var(--muted)]">
        Tool unavailable.
      </div>
    );
  }

  return (
    <iframe
      ref={iframeRef}
      src={`/tools/${slug}.html?theme=${initialTheme}&embed=true`}
      onLoad={() => syncThemeToIframe(embedTheme)}
      style={{ colorScheme: embedTheme }}
      className="w-full h-[calc(100%-48px)] border-none bg-transparent"
      title={title}
      sandbox="allow-scripts allow-same-origin allow-downloads allow-forms"
      referrerPolicy="no-referrer"
      aria-label={title}
    />
  );
}
