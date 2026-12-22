import React from "react";
import Link from "next/link";
import Image from "next/image";
import { SITE_CONFIG } from "../lib/siteConfig";
import { SITE_UPDATED } from "../data/homeContent";
import { getProjectBySlug } from "../lib/portfolioProjects";

/** Shared server-rendered sections. Headings carry ids so every section can be linked and quoted. */
export const toId = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export function Byline() {
  return (
    <p className="byline">
      Written by <Link className="link" href="/about" rel="author">{SITE_CONFIG.founder.name}</Link>, founder. Updated{" "}
      <time dateTime={SITE_UPDATED.iso}>{SITE_UPDATED.label}</time>.
    </p>
  );
}

/** Question heading followed by one short, complete answer. */
export function Answer({ question, answer }: { question: string; answer: string }) {
  return (
    <section className="answer sec">
      <div className="wrap">
        <h2 id={toId(question)} className="d3">{question}</h2>
        <div className="grid gap-7">
          <p className="big speak">{answer}</p>
          <Byline />
        </div>
      </div>
    </section>
  );
}

export function Head({ title, text, id }: { title: string; text?: string; id?: string }) {
  return (
    <div className="head">
      <h2 id={id ?? toId(title)} className="d2">{title}</h2>
      {text && <p className="lead">{text}</p>}
    </div>
  );
}

export function Steps({ items }: { items: Array<{ title: string; text: string }> }) {
  return (
    <ol className="steps">
      {items.map((s) => (
        <li key={s.title}>
          <h3 id={toId(s.title)} className="d3">{s.title}</h3>
          {s.text && <p className="body">{s.text}</p>}
        </li>
      ))}
    </ol>
  );
}

export function DataTable({ caption, head, rows }: { caption: string; head: string[]; rows: React.ReactNode[][] }) {
  return (
    <div className="tbl" tabIndex={0} role="region" aria-label={caption}>
      <table>
        <caption>{caption}</caption>
        <thead><tr>{head.map((h) => <th key={h} scope="col">{h}</th>)}</tr></thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i}>
              {r.map((c, j) => j === 0 ? <th key={j} scope="row">{c}</th> : <td key={j} data-label={head[j]}>{c}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function Questions({ items, idPrefix = "" }: { items: Array<{ question: string; answer: string }>; idPrefix?: string }) {
  return (
    <div className="qa">
      {items.map((f) => (
        <div key={f.question}>
          <h3 id={idPrefix + toId(f.question)}>{f.question}</h3>
          <p>{f.answer}</p>
        </div>
      ))}
    </div>
  );
}

export function Cta({ title, text, href, label, second }: {
  title: string; text?: string; href: string; label: string; second?: { href: string; label: string };
}) {
  return (
    <section className="cta">
      <div className="wrap">
        <div className="grid gap-5">
          <h2 id="next-step" className="d2">{title}</h2>
          {text && <p className="lead">{text}</p>}
        </div>
        <div className="row">
          <Link href={href} className="btn">{label}</Link>
          {second && <Link href={second.href} className="btn line">{second.label}</Link>}
        </div>
      </div>
    </section>
  );
}

/** Project rows. Text is optional so the same block serves the home, service and work pages. */
export function WorkList({ items, as: H = "h3", eager = false }: {
  items: Array<{ slug: string; text: string }>; as?: "h2" | "h3"; eager?: boolean;
}) {
  return (
    <div className="work">
      {items.map(({ slug, text }, i) => {
        const p = getProjectBySlug(slug);
        if (!p?.imageAvif) return null;
        const shot = (
          <Image unoptimized src={p.imageAvif} alt={p.imageAlt} width={p.imageWidth} height={p.imageHeight}
            {...(eager && i === 0 ? { preload: true } : { loading: "lazy" as const })} />
        );
        return (
          <article key={slug}>
            {p.hasCaseStudy ? <Link href={`/work/${slug}`} className="shot" aria-label={`${p.name}: how we built it`}>{shot}</Link> : <div className="shot">{shot}</div>}
            <div className="txt">
              <p className="kind">{p.projectType}</p>
              <H id={slug} className="d3">{p.name}</H>
              <p className="body">{text}</p>
              <div className="row gap-x-6">
                {p.hasCaseStudy && <Link href={`/work/${slug}`} className="link">How we built it</Link>}
                {p.liveStatus === "live" && p.liveUrl ? (
                  <a href={p.liveUrl} target="_blank" rel="noopener noreferrer" className="link">Open the live app</a>
                ) : p.repoUrl ? (
                  <a href={p.repoUrl} target="_blank" rel="noopener noreferrer" className="link">Read the code</a>
                ) : null}
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}
