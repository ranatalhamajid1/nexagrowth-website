"use client";
import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  MessageSquare,
  X,
  ArrowRight,
  Phone,
  Mail,
  Send,
  ExternalLink,
} from "lucide-react";

interface ChatAction {
  label: string;
  href: string;
  external?: boolean;
}

interface ChatMessage {
  id: string;
  role: "assistant" | "user";
  text: string;
  actions?: ChatAction[];
}

const QUICK_PROMPTS = [
  "Pricing & retainers",
  "AI automation",
  "Verified work",
  "Free SEO tools",
];

function buildAiReply(rawInput: string): { text: string; actions?: ChatAction[] } {
  const q = rawInput.toLowerCase().trim();

  if (/(price|pricing|cost|budget|kitn|rate|package|charge|usd|pkr|fee)/.test(q)) {
    return {
      text: "Project and monthly retainer tiers:\n• Starter / Landing / MVP: $500 – $1,500\n• Full-Stack Web, AI or Shopify Store: $1,500 – $5,000\n• Enterprise SaaS / Custom Systems: $5,000+\n• Growth & Technical SEO Retainers: $1,000 – $3,000/mo (or PKR 45,000–185,000+ locally).",
      actions: [
        { label: "View pricing", href: "/pricing" },
        { label: "Request audit", href: "/#contact" },
      ],
    };
  }

  if (/(ai|agent|chatbot|automation|rag|workflow|bot|llm|openai)/.test(q)) {
    return {
      text: "We scope and build AI workflow automation, custom knowledge/RAG agents, CRM routing, and document pipelines with explicit human approval gates.",
      actions: [
        { label: "AI automation", href: "/services/ai-automation" },
        { label: "AI agents", href: "/services/ai-agents" },
      ],
    };
  }

  if (/(portfolio|work|project|case|build|example|dikha|sample)/.test(q)) {
    return {
      text: "Inspect our verified software builds including AI DevSecOps Security Hub, Spotter AI Route Planner, SpectraOps, Secure Banking Lab, UMS, and the NexaGrowth Tools Hub.",
      actions: [
        { label: "Selected builds", href: "/#work" },
        { label: "Full work archive", href: "/work" },
      ],
    };
  }

  if (/(tool|qr|pdf|converter|free|calculator|utility)/.test(q)) {
    return {
      text: "NexaGrowth hosts 50+ client-side browser utilities—SEO meta tag generator, QR code maker, PDF tools, and developer calculators. Everything runs locally in your browser.",
      actions: [
        { label: "Browse tools", href: "/tools" },
        { label: "Meta tag generator", href: "/tools/meta-tag-generator" },
      ],
    };
  }

  if (/(seo|rank|google|traffic|ads|marketing|meta|facebook|tiktok)/.test(q)) {
    return {
      text: "We build technical SEO foundations—Core Web Vitals, crawlable Next.js rendering, structured JSON-LD schema, and search-intent content clusters.",
      actions: [
        { label: "SEO & marketing", href: "/services/seo-digital-marketing" },
        { label: "Request audit", href: "/#contact" },
      ],
    };
  }

  if (/(shop|shopify|ecommerce|e-commerce|store|checkout|woo)/.test(q)) {
    return {
      text: "We engineer Shopify and custom Next.js storefronts focused on mobile product discovery, fast checkout performance, and structured product schema.",
      actions: [
        { label: "E-commerce services", href: "/services/ecommerce" },
        { label: "Start brief", href: "/#contact" },
      ],
    };
  }

  if (/(web|website|saas|software|app|next|react|banwani|develop)/.test(q)) {
    return {
      text: "We build Next.js/TypeScript websites, custom SaaS applications, internal dashboards, and hardened backend APIs.",
      actions: [
        { label: "Web development", href: "/services/web-development" },
        { label: "Software engineering", href: "/services/software-development" },
      ],
    };
  }

  if (/(contact|whatsapp|email|call|talk|audit|book|rabta|number|talha)/.test(q)) {
    return {
      text: "Reach our team directly:\n• WhatsApp: +92 339 0061165\n• Email: rtmajid.business@gmail.com\nOr submit a diagnostic audit brief on the contact form.",
      actions: [
        {
          label: "WhatsApp",
          href: "https://wa.me/923390061165?text=Hi%20NexaGrowth,%20I'd%20like%20to%20discuss%20a%20project.",
          external: true,
        },
        { label: "Contact page", href: "/contact" },
      ],
    };
  }

  return {
    text: "Ask about Web & SaaS engineering, AI automation, Shopify storefronts, technical SEO, pricing, verified work, or our free browser tools.",
    actions: [
      {
        label: "Message on WhatsApp",
        href: `https://wa.me/923390061165?text=${encodeURIComponent(`Hi NexaGrowth, question: ${rawInput}`)}`,
        external: true,
      },
      { label: "Explore services", href: "/services" },
    ],
  };
}

const INITIAL_MESSAGES: ChatMessage[] = [
  {
    id: "welcome",
    role: "assistant",
    text: "NexaGrowth assistant. Ask about our web engineering, AI workflows, technical SEO, pricing tiers, verified work, or browser tools.",
  },
];

export default function FloatingContactWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<"ai" | "contact">("ai");
  const [messages, setMessages] = useState<ChatMessage[]>(INITIAL_MESSAGES);
  const [input, setInput] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);
  const idCounterRef = useRef(0);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, activeTab, isOpen]);

  const sendQuestion = (question: string) => {
    const trimmed = question.trim();
    if (!trimmed) return;
    const reply = buildAiReply(trimmed);
    const nextId = ++idCounterRef.current;
    setMessages((prev) => [
      ...prev,
      { id: `u-${nextId}`, role: "user", text: trimmed },
      { id: `a-${nextId}`, role: "assistant", text: reply.text, actions: reply.actions },
    ]);
    setInput("");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendQuestion(input);
  };

  return (
    <div className="fixed bottom-5 right-5 z-[1000] flex flex-col items-end gap-2.5">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 14, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.97 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            role="dialog"
            aria-label="NexaGrowth assistant and direct contact"
            className="w-[340px] sm:w-[376px] max-w-[calc(100vw-2rem)] rounded-[10px] border border-[var(--line-strong)] glass-overlay overflow-hidden flex flex-col origin-bottom-right"
          >
            <div className="px-4 py-3 border-b border-[var(--line)] bg-[var(--bg-elevated)]/70 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <span className="w-2 h-2 rounded-full bg-[var(--accent)] shrink-0" aria-hidden="true" />
                <div>
                  <div className="text-[13px] font-medium text-foreground leading-tight">
                    NexaGrowth Assistant
                  </div>
                  <div className="text-[11px] font-mono text-text-muted">
                    Automated guide &amp; direct team
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="text-text-muted hover:text-foreground transition-colors p-1 rounded-[4px] cursor-pointer"
                aria-label="Close assistant"
              >
                <X size={16} strokeWidth={1.5} />
              </button>
            </div>

            <div className="p-1 mx-3 mt-3 rounded-[6px] bg-[var(--bg-elevated)]/80 border border-[var(--line)] grid grid-cols-2 gap-1">
              {(["ai", "contact"] as const).map((tab) => {
                const active = activeTab === tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setActiveTab(tab)}
                    className={`relative py-1.5 px-3 rounded-[4px] text-[12px] font-medium transition-colors cursor-pointer ${
                      active ? "text-foreground" : "text-text-muted hover:text-foreground"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="assistant-tab-pill"
                        transition={{ type: "spring", stiffness: 360, damping: 28 }}
                        className="absolute inset-0 rounded-[4px] bg-[var(--bg-mid)] border border-[var(--line-strong)]"
                      />
                    )}
                    <span className="relative z-10">
                      {tab === "ai" ? "Quick guide" : "Direct contact"}
                    </span>
                  </button>
                );
              })}
            </div>

          {activeTab === "ai" ? (
            <>
              <div
                ref={scrollRef}
                className="px-3.5 py-3 h-[260px] overflow-y-auto flex flex-col gap-3"
              >
                {messages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`flex flex-col ${
                      msg.role === "user" ? "items-end" : "items-start"
                    }`}
                  >
                    <div
                      className={`max-w-[90%] rounded-[6px] px-3 py-2 text-[12.5px] leading-relaxed whitespace-pre-line ${
                        msg.role === "user"
                          ? "bg-[var(--btn-primary-bg)] text-[var(--btn-primary-fg)] font-medium"
                          : "bg-[var(--bg-elevated)] border border-[var(--line)] text-foreground"
                      }`}
                    >
                      {msg.text}
                    </div>

                    {msg.actions && msg.actions.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 mt-2 max-w-[92%]">
                        {msg.actions.map((act) =>
                          act.external ? (
                            <a
                              key={act.label}
                              href={act.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 text-[11.5px] font-medium text-accent border border-[var(--accent-border)] hover:bg-[var(--accent-soft)] px-2.5 py-1 rounded-[4px] transition-colors"
                            >
                              <span>{act.label}</span>
                              <ExternalLink size={11} strokeWidth={1.5} />
                            </a>
                          ) : (
                            <Link
                              key={act.label}
                              href={act.href}
                              onClick={() => setIsOpen(false)}
                              className="inline-flex items-center gap-1 text-[11.5px] font-medium text-accent border border-[var(--accent-border)] hover:bg-[var(--accent-soft)] px-2.5 py-1 rounded-[4px] transition-colors"
                            >
                              <span>{act.label}</span>
                              <ArrowRight size={11} strokeWidth={1.5} />
                            </Link>
                          )
                        )}
                      </div>
                    )}
                  </div>
                ))}
              </div>

              <div className="px-3.5 pb-2 flex flex-wrap gap-1.5">
                {QUICK_PROMPTS.map((prompt) => (
                  <button
                    key={prompt}
                    type="button"
                    onClick={() => sendQuestion(prompt)}
                    className="text-[11px] font-medium text-text-muted hover:text-foreground bg-[var(--bg-elevated)] border border-[var(--line)] hover:border-[var(--line-strong)] px-2.5 py-1 rounded-[4px] transition-colors cursor-pointer"
                  >
                    {prompt}
                  </button>
                ))}
              </div>

              <form
                onSubmit={handleSubmit}
                className="p-3 border-t border-[var(--line)] bg-[var(--bg-elevated)] flex items-center gap-2"
              >
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask a question"
                  aria-label="Ask NexaGrowth a question"
                  className="flex-1 h-9 bg-[var(--bg-mid)] border border-[var(--line-strong)] focus:border-[var(--accent)] rounded-[6px] px-3 text-[12.5px] text-foreground placeholder:text-text-subtle outline-none transition-colors"
                />
                <button
                  type="submit"
                  aria-label="Send message"
                  className="w-9 h-9 rounded-[6px] bg-[var(--btn-primary-bg)] text-[var(--btn-primary-fg)] flex items-center justify-center shrink-0 cursor-pointer"
                >
                  <Send size={14} strokeWidth={1.5} />
                </button>
              </form>
            </>
          ) : (
            <div className="p-4 flex flex-col gap-2.5">
              <a
                href="https://wa.me/923390061165?text=Hi%20NexaGrowth,%20I'd%20like%20to%20discuss%20a%20project."
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 p-3 rounded-[6px] bg-[var(--bg-elevated)] border border-[var(--line)] hover:border-[var(--line-strong)] text-foreground text-[13px] transition-colors"
              >
                <Phone size={16} strokeWidth={1.5} className="text-text-muted shrink-0" />
                <div className="flex-1">
                  <div className="font-medium text-[13px]">WhatsApp direct</div>
                  <div className="text-[11.5px] font-mono text-text-muted">+92 339 0061165</div>
                </div>
                <ArrowRight size={14} strokeWidth={1.5} className="text-text-subtle" />
              </a>

              <a
                href="mailto:rtmajid.business@gmail.com"
                className="flex items-center gap-3 p-3 rounded-[6px] bg-[var(--bg-elevated)] border border-[var(--line)] hover:border-[var(--line-strong)] text-foreground text-[13px] transition-colors"
              >
                <Mail size={16} strokeWidth={1.5} className="text-text-muted shrink-0" />
                <div className="flex-1">
                  <div className="font-medium text-[13px]">Direct email</div>
                  <div className="text-[11.5px] font-mono text-text-muted">rtmajid.business@gmail.com</div>
                </div>
                <ArrowRight size={14} strokeWidth={1.5} className="text-text-subtle" />
              </a>

              <Link
                href="/contact"
                onClick={() => setIsOpen(false)}
                className="btn-motion mt-1 h-10 flex items-center justify-center gap-2 rounded-[6px] bg-[var(--btn-primary-bg)] text-[var(--btn-primary-fg)] text-[13px] font-medium"
              >
                <span>Request diagnostic audit</span>
                <ArrowRight size={14} strokeWidth={1.5} />
              </Link>
            </div>
          )}
        </motion.div>
        )}
      </AnimatePresence>

      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        className="btn-motion glass-overlay h-10 rounded-[6px] flex items-center justify-center gap-2 px-3.5 border border-[var(--line-strong)] text-foreground hover:border-[var(--accent)] cursor-pointer"
        aria-label={isOpen ? "Close assistant" : "Open NexaGrowth assistant and contact"}
        aria-expanded={isOpen}
      >
        {isOpen ? (
          <X size={16} strokeWidth={1.5} />
        ) : (
          <>
            <MessageSquare size={15} strokeWidth={1.5} className="text-[var(--accent)]" />
            <span className="text-[12.5px] font-medium">Ask NexaGrowth</span>
          </>
        )}
      </button>
    </div>
  );
}
