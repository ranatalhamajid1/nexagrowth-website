"use client";
import React, { useState } from "react";
import Link from "next/link";
import type { PostCard } from "../lib/blogPosts";

/** Topic filter over a list that is fully present in the HTML. */
export default function PostList({ posts }: { posts: PostCard[] }) {
  const [topic, setTopic] = useState("All");
  const topics = ["All", ...Array.from(new Set(posts.map((p) => p.topic)))];
  return (
    <>
      <div className="stage-tabs !flex-wrap !justify-start !mt-0 mb-8" role="group" aria-label="Filter by topic">
        {topics.map((t) => <button key={t} type="button" aria-pressed={t === topic} onClick={() => setTopic(t)}>{t}</button>)}
      </div>
      <ul className="posts">
        {posts.map((p) => (
          <li key={p.slug} hidden={topic !== "All" && p.topic !== topic}>
            <Link href={`/blog/${p.slug}`}>
              <h2 id={p.slug} className="d3">{p.title}</h2>
              <p>{p.text}</p>
              <span>{p.topic}, {p.readTime.replace(" read", "")}{p.date && p.iso ? <>, <time dateTime={p.iso}>{p.date}</time></> : null}</span>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
