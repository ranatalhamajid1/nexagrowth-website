import React from "react";
import Link from "next/link";
import type { AuthorProfile } from "../lib/seo";
import { Mail } from "lucide-react";

interface AuthorBioCardProps {
  author: AuthorProfile;
}

/**
 * Reusable Author Bio Card — renders a trust-building author
 * attribution block. Used at the bottom of blog posts and
 * anywhere author identity needs to be shown.
 */
export default function AuthorBioCard({ author }: AuthorBioCardProps) {
  return (
    <div className="flex gap-5 items-start p-7 rounded-2xl glass border border-accent/15 bg-accent/[0.03] mt-12">
      {/* Avatar */}
      <div className="w-16 h-16 min-w-16 rounded-full bg-gradient-to-br from-accent to-accent-glow flex items-center justify-center text-lg font-extrabold text-white tracking-wide select-none shadow-lg">
        {author.initials}
      </div>

      {/* Info */}
      <div className="flex-1 min-w-0">
        <Link
          href={`/authors/${author.slug}`}
          className="text-[15px] font-bold text-foreground hover:text-accent transition-colors duration-300"
        >
          {author.name}
        </Link>
        <p className="text-[12px] font-semibold text-accent mt-0.5">
          {author.role} at NexaGrowth
        </p>
        <p className="text-[13px] text-foreground/55 leading-relaxed mt-2">
          {author.shortBio}
        </p>
        <div className="flex items-center gap-3 mt-3">
          {author.socials.map((s) => (
            <a
              key={s.platform}
              href={s.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={s.label}
              className="text-foreground/40 hover:text-accent transition-colors duration-300 text-[13px] font-medium"
            >
              {s.label}
            </a>
          ))}
          <a
            href="mailto:contact@nexagrowth.xyz"
            aria-label="Email"
            className="text-foreground/40 hover:text-accent transition-colors duration-300"
          >
            <Mail size={14} />
          </a>
        </div>
      </div>
    </div>
  );
}
