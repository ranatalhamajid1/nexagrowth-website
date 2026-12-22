import React from "react";
import Link from "next/link";

interface PageHeaderProps {
  breadcrumb: string;
  parentBreadcrumb?: { label: string; href: string };
  title: string;
  description: string;
  children?: React.ReactNode;
}

export function Breadcrumbs({ trail, current }: { trail: Array<{ label: string; href: string }>; current: string }) {
  return (
    <nav aria-label="Breadcrumb" className="crumbs">
      <ol>
        {trail.map((t) => (
          <li key={t.href}><Link href={t.href}>{t.label}</Link></li>
        ))}
        <li aria-current="page">{current}</li>
      </ol>
    </nav>
  );
}

export default function PageHeader({ breadcrumb, parentBreadcrumb, title, description, children }: PageHeaderProps) {
  const trail = [{ label: "Home", href: "/" }, ...(parentBreadcrumb ? [parentBreadcrumb] : [])];
  return (
    <header className="page-head">
      <div className="wrap">
        <Breadcrumbs trail={trail} current={breadcrumb} />
        <h1 className="d1">{title}</h1>
        <p className="lead speak">{description}</p>
        {children}
      </div>
    </header>
  );
}
