import React from "react";
import Link from "next/link";
import { Calendar, ShieldCheck, UserCheck } from "lucide-react";
import type { AuthorProfile } from "../lib/seo";

interface ReviewMetaProps {
  author: AuthorProfile;
  /** If omitted, defaults to current month/year. */
  lastUpdated?: string;
}

/**
 * Reusable Review Metadata strip — shows "Last Updated",
 * "Reviewed By", and "Fact Checked" badges. Driven entirely
 * by the author data passed in.
 */
export default function ReviewMeta({ author, lastUpdated }: ReviewMetaProps) {
  const displayDate =
    lastUpdated ??
    new Date().toLocaleDateString("en-US", {
      month: "long",
      year: "numeric",
    });

  return (
    <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[11.5px] font-medium text-foreground/45 mt-3 mb-1">
      <span className="inline-flex items-center gap-1.5">
        <Calendar size={12} className="text-accent/60" />
        Updated: <strong className="text-foreground/70">{displayDate}</strong>
      </span>
      <span className="inline-flex items-center gap-1.5">
        <UserCheck size={12} className="text-accent/60" />
        Reviewed by:{" "}
        <Link
          href={`/authors/${author.slug}`}
          className="text-accent font-semibold hover:underline underline-offset-2"
        >
          {author.name}
        </Link>
      </span>
      <span className="inline-flex items-center gap-1.5">
        <ShieldCheck size={12} className="text-accent/60" />
        <strong className="text-foreground/70">Fact Checked</strong>
      </span>
    </div>
  );
}
