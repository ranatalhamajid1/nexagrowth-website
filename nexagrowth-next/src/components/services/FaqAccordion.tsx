"use client";
import React, { useState } from "react";
import { Minus, Plus } from "lucide-react";

export interface FaqItem {
  question: string;
  answer: string;
}

interface FaqAccordionProps {
  items: FaqItem[];
  idPrefix?: string;
}

export default function FaqAccordion({ items, idPrefix = "faq" }: FaqAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="border-t border-[var(--st-rule)]">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        const triggerId = `${idPrefix}-trigger-${idx}`;
        const panelId = `${idPrefix}-panel-${idx}`;

        return (
          <div key={item.question} className="border-b border-[var(--st-rule)]">
            <h3>
              <button
                type="button"
                id={triggerId}
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                className="group flex w-full cursor-pointer items-center justify-between gap-4 py-5 text-left sm:py-6"
              >
                <span className="text-[18px] font-medium leading-[1.28] tracking-[-0.015em] text-[var(--st-ink)] transition-colors group-hover:text-[var(--st-accent)] sm:text-[20px]">
                  {item.question}
                </span>
                <span
                  aria-hidden="true"
                  className={`flex h-8 w-8 shrink-0 items-center justify-center border transition-colors ${
                    isOpen
                      ? "border-[var(--st-accent)] bg-[var(--st-accent-tint)] text-[var(--st-accent)]"
                      : "border-[var(--st-rule-strong)] text-[var(--st-ink-muted)] group-hover:text-[var(--st-ink)]"
                  }`}
                >
                  {isOpen ? <Minus size={14} /> : <Plus size={14} />}
                </span>
              </button>
            </h3>

            {isOpen && (
              <div
                id={panelId}
                role="region"
                aria-labelledby={triggerId}
                className="max-w-[68ch] pb-6 pr-8 text-[15px] leading-[1.72] text-[var(--st-ink-muted)]"
              >
                {item.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
