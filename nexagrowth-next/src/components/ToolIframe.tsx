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

  // The frame grows with its content, so the page has one scrollbar.
  const [height, setHeight] = useState(560);
  const watcher = useRef<ResizeObserver | null>(null);
  const measure = useCallback(() => {
    const body = iframeRef.current?.contentDocument?.body;
    if (!body) return;
    watcher.current?.disconnect();
    const target = body.querySelector<HTMLElement>(".tool-page") ?? body;
    const fit = () => setHeight(Math.max(240, Math.ceil(target.getBoundingClientRect().height) + 8));
    watcher.current = new ResizeObserver(fit);
    watcher.current.observe(target);
    fit();
  }, []);
  useEffect(() => () => watcher.current?.disconnect(), []);

  // The load event can fire before React attaches its handler.
  useEffect(() => {
    if (iframeRef.current?.contentDocument?.readyState === "complete") measure();
  }, [measure]);

  if (!isValidSlug(slug)) {
    return (
      <div className="lead">
        Tool unavailable.
      </div>
    );
  }

  return (
    <iframe
      ref={iframeRef}
      src={`/tools/${slug}.html?theme=${initialTheme}&embed=true`}
      onLoad={() => { syncThemeToIframe(embedTheme); measure(); }}
      style={{ colorScheme: embedTheme, height }}
      className="tool-frame"
      title={title}
      sandbox="allow-scripts allow-same-origin allow-downloads allow-forms"
      referrerPolicy="no-referrer"
    />
  );
}
