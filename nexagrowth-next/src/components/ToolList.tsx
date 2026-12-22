"use client";
import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { TOOLS, TOOL_GROUPS } from "../data/toolCatalog";

/** Search over a list that is fully present in the HTML. Supports /tools?q=... links. */
export default function ToolList() {
  const [query, setQuery] = useState("");
  useEffect(() => {
    const q = new URLSearchParams(window.location.search).get("q");
    // eslint-disable-next-line react-hooks/set-state-in-effect -- the URL is only known in the browser
    if (q) setQuery(q.slice(0, 80));
  }, []);
  const hits = useMemo(() => {
    const words = query.toLowerCase().split(/\s+/).filter(Boolean);
    return new Set(TOOLS.filter((t) => words.every((w) => `${t.name} ${t.text} ${t.slug}`.toLowerCase().includes(w))).map((t) => t.slug));
  }, [query]);

  return (
    <>
      <form role="search" action="/tools" className="tool-search" onSubmit={(e) => e.preventDefault()}>
        <label htmlFor="tool-q">Find a tool</label>
        <input id="tool-q" name="q" type="search" className="field" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Try “pdf” or “urdu”" autoComplete="off" />
        <p role="status">{hits.size === TOOLS.length ? `${TOOLS.length} tools` : `${hits.size} of ${TOOLS.length} tools`}</p>
      </form>
      {hits.size === 0 && <p className="lead">Nothing matches that word. Try a shorter one.</p>}
      <div className="tool-groups">
        {TOOL_GROUPS.map((g) => {
          const list = TOOLS.filter((t) => t.group === g.id);
          return (
            <section key={g.id} hidden={!list.some((t) => hits.has(t.slug))}>
              <h2 id={g.id} className="d3">{g.title}</h2>
              <ul>
                {list.map((t) => <li key={t.slug} hidden={!hits.has(t.slug)}><Link href={`/tools/${t.slug}`}><strong>{t.name}</strong><span>{t.text}</span></Link></li>)}
              </ul>
            </section>
          );
        })}
      </div>
    </>
  );
}
