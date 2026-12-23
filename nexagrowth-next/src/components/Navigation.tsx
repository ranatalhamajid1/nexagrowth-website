"use client";
import React, { useRef } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import ThemeToggle from "./ThemeToggle";
import ScrollProgress from "./ScrollProgress";

interface NavigationProps {
  activeRoute?:
    | "home" | "services" | "industries" | "work" | "motion-studio" | "portfolio"
    | "case-studies" | "pricing" | "blog" | "tools" | "about" | "contact" | "other";
}

const LINKS = [
  { label: "Services", href: "/services", key: "services" },
  { label: "Work", href: "/work", key: "work" },
  { label: "NexaMotion", href: "/motion-studio", key: "motion-studio" },
  { label: "Pricing", href: "/pricing", key: "pricing" },
  { label: "Free tools", href: "/tools", key: "tools" },
  { label: "Journal", href: "/blog", key: "blog" },
  { label: "About", href: "/about", key: "about" },
] as const;

const MENU_ONLY = [
  { label: "Industries", href: "/industries", key: "industries" },
  { label: "Contact", href: "/contact", key: "contact" },
] as const;

const navLabel = (l: { label: string; key: string }) =>
  l.key === "motion-studio" ? <span className="nav-motion"><i aria-hidden="true" />{l.label}</span> : l.label;

export function Brand() {
  return (
    <Link href="/" className="brand" aria-label="NexaGrowth home">
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect x="0" y="0" width="11" height="11" rx="2.5" fill="currentColor" />
        <rect x="13" y="0" width="11" height="11" rx="2.5" fill="var(--ember)" />
        <rect x="13" y="13" width="11" height="11" rx="2.5" fill="currentColor" opacity="0.72" />
        <rect x="0" y="13" width="11" height="11" rx="2.5" fill="currentColor" opacity="0.45" />
      </svg>
      <span>NexaGrowth</span>
    </Link>
  );
}

export default function Navigation({ activeRoute = "other" }: NavigationProps) {
  const menu = useRef<HTMLDialogElement>(null);
  const close = () => menu.current?.close();
  const active = activeRoute === "portfolio" || activeRoute === "case-studies" ? "work" : activeRoute;
  const current = (key: string) => (active === key ? ("page" as const) : undefined);

  return (
    <>
      <header className={active === "motion-studio" ? "site-head night deep" : "site-head"}>
        <nav className="wrap" aria-label="Main">
          <Brand />
          <ul className="nav-links">
            {LINKS.map((l) => (
              <li key={l.key}>
                <Link href={l.href} aria-current={current(l.key)}>{navLabel(l)}</Link>
              </li>
            ))}
          </ul>
          <div className="nav-side">
            <ThemeToggle />
            <Link href="/contact" className="btn sm">Start a project</Link>
            <button type="button" className="icon-btn menu-btn" aria-label="Open menu" onClick={() => menu.current?.showModal()}>
              <Menu size={21} aria-hidden="true" />
            </button>
          </div>
        </nav>
        <ScrollProgress />
      </header>

      <dialog ref={menu} className="menu" aria-label="Site menu">
        <div className="wrap">
          <div className="flex h-[72px] items-center justify-between">
            <Brand />
            <button type="button" className="icon-btn" aria-label="Close menu" onClick={close}>
              <X size={21} aria-hidden="true" />
            </button>
          </div>
          <ul>
            {[...LINKS, ...MENU_ONLY].map((l) => (
              <li key={l.key}>
                <Link href={l.href} onClick={close} aria-current={current(l.key)}>{navLabel(l)}</Link>
              </li>
            ))}
          </ul>
          <Link href="/contact" onClick={close} className="btn mb-10 w-full">Start a project</Link>
        </div>
      </dialog>
    </>
  );
}
