"use client";
import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  MessageCircle,
  X,
  ArrowRight,
  Phone,
  Mail,
  Sparkles,
  Send,
  Bot,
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
  "Pricing & packages?",
  "AI automation & agents",
  "Show your portfolio",
  "50+ free tools",
];

function buildAiReply(rawInput: string): { text: string; actions?: ChatAction[] } {
  const q = rawInput.toLowerCase().trim();

  if (/(price|pricing|cost|budget|kitn|rate|package|charge|usd|pkr|fee)/.test(q)) {
    return {
      text: "We offer flexible project and monthly retainers for both international and Pakistan clients:\n• Starter / Landing / MVP: $500 – $1,500\n• Full-Stack Web, AI or Shopify Store: $1,500 – $5,000\n• Enterprise SaaS / Custom Systems: $5,000+\n• Growth & Technical SEO Retainers: $1,000 – $3,000/mo (or PKR 50k–300k+ locally).\n\nYour first 15-minute diagnostic audit is 100% free.",
      actions: [
        { label: "View Pricing", href: "/pricing" },
        { label: "Book Free Audit", href: "/#contact" },
      ],
    };
  }

  if (/(ai|agent|chatbot|automation|rag|workflow|bot|llm|openai)/.test(q)) {
    return {
      text: "We engineer production AI Automation & Custom AI Agents—including 24/7 WhatsApp/Web lead qualification bots, CRM workflow automation, document processing, and RAG knowledge assistants with human-in-the-loop guardrails.",
      actions: [
        { label: "AI Automation", href: "/services/ai-automation" },
        { label: "AI Agents", href: "/services/ai-agents" },
      ],
    };
  }

  if (/(portfolio|work|project|case|build|example|dikha|sample)/.test(q)) {
    return {
      text: "Our real portfolio includes AI DevSecOps Security Hub, Spotter AI Route Planner, SpectraOps Cybersecurity Platform, Secure Banking Lab, University Management System (UMS), Web Dev QuizMaster, and our 50+ Free Tools platform.",
      actions: [
        { label: "3D Portfolio Stack", href: "/#work" },
        { label: "Full Work Hub", href: "/portfolio" },
      ],
    };
  }

  if (/(tool|qr|pdf|converter|free|calculator|utility)/.test(q)) {
    return {
      text: "NexaGrowth hosts 50+ completely free, 100% client-side browser tools—including our QR Code Generator, PDF Merger/Compressor, SEO Meta Tag Generator, Image Resizer, and developer utilities. Zero signups and your data never leaves your browser.",
      actions: [
        { label: "Explore 50+ Tools", href: "/tools" },
        { label: "QR Code Generator", href: "/tools/qr-code-generator" },
      ],
    };
  }

  if (/(seo|rank|google|traffic|ads|marketing|meta|facebook|tiktok)/.test(q)) {
    return {
      text: "We handle technical SEO (Core Web Vitals 95+, schema architecture, crawlability, keyword clusters) and conversion-focused paid campaigns (Meta, Google, TikTok) engineered for measurable ROAS and organic lead growth.",
      actions: [
        { label: "SEO & Growth", href: "/services/seo-digital-marketing" },
        { label: "Free SEO Audit", href: "/#contact" },
      ],
    };
  }

  if (/(shop|shopify|ecommerce|e-commerce|store|checkout|woo)/.test(q)) {
    return {
      text: "We design and engineer high-converting Shopify 2.0 and custom Next.js e-commerce storefronts with fast mobile checkouts, local + international payment gateways, and conversion rate optimization.",
      actions: [
        { label: "E-Commerce Services", href: "/services/ecommerce" },
        { label: "Start Store Brief", href: "/#contact" },
      ],
    };
  }

  if (/(web|website|saas|software|app|next|react|banwani|develop)/.test(q)) {
    return {
      text: "We build high-speed Next.js/React websites, custom SaaS dashboards, and full-stack TypeScript/Node.js applications engineered for 95+ PageSpeed, OWASP security headers, and clean conversion architecture.",
      actions: [
        { label: "Web Development", href: "/services/web-development" },
        { label: "Custom Software", href: "/services/software-development" },
      ],
    };
  }

  if (/(global|usa|uk|uae|dubai|canada|europe|international|location|pakistan|timezone|remote)/.test(q)) {
    return {
      text: "NexaGrowth operates remote-first worldwide—serving founders and teams across the USA, UK, UAE, Europe, Canada, and Pakistan with timezone-aligned communication, USD/PKR invoicing, and strict NDA protection.",
      actions: [
        { label: "Start a Project", href: "/#contact" },
        { label: "WhatsApp Direct", href: "https://wa.me/923390061165", external: true },
      ],
    };
  }

  if (/(contact|whatsapp|email|call|talk|audit|book|rabta|number|talha)/.test(q)) {
    return {
      text: "You can reach our engineering and growth team directly:\n• WhatsApp: +92 339 0061165\n• Email: contact@nexagrowth.xyz\nOr prepare your diagnostic audit brief right on the page for an immediate response.",
      actions: [
        {
          label: "Chat on WhatsApp",
          href: "https://wa.me/923390061165?text=Hi%20NexaGrowth,%20I'd%20like%20to%20discuss%20a%20project!",
          external: true,
        },
        { label: "Audit Form", href: "/#contact" },
      ],
    };
  }

  return {
    text: "I can help with NexaGrowth's Web/SaaS Engineering, AI Automation & Agents, Shopify E-Commerce, Technical SEO, USD/PKR Pricing, our 3D Portfolio, or 50+ Free Tools. Want to share your project goal directly with our team?",
    actions: [
      {
        label: "Ask Team on WhatsApp",
        href: `https://wa.me/923390061165?text=${encodeURIComponent(`Hi NexaGrowth, I have a question: ${rawInput}`)}`,
        external: true,
      },
      { label: "Explore Services", href: "/services" },
    ],
  };
}

const INITIAL_MESSAGES: ChatMessage[] = [
  {
    id: "welcome",
    role: "assistant",
    text: "Hi! I'm NexaGrowth AI. Ask me anything about our Web/SaaS engineering, AI automation, SEO, USD/PKR pricing, real portfolio builds, or 50+ free tools.",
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
    <div className="fixed bottom-5 right-5 z-[1000] flex flex-col items-end gap-3">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.96 }}
            transition={{ type: "spring", stiffness: 320, damping: 28 }}
            role="dialog"
            aria-label="NexaGrowth AI Assistant and Direct Contact"
            className="w-[340px] sm:w-[376px] max-w-[calc(100vw-2rem)] rounded-[22px] border border-glass-border-strong bg-[var(--bg-mid)] shadow-[0_24px_70px_-14px_rgba(0,0,0,0.55)] overflow-hidden flex flex-col"
          >
            {/* Header */}
            <div className="px-4 py-3.5 border-b border-glass-border bg-[var(--bg-elevated)] flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full bg-accent/15 border border-accent/35 text-accent flex items-center justify-center">
                  <Sparkles size={15} />
                </div>
                <div>
                  <div className="text-[13px] font-semibold text-foreground leading-tight">
                    NexaGrowth Concierge
                  </div>
                  <div className="text-[10.5px] text-text-muted flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 inline-block" />
                    <span>Instant AI + Direct Team</span>
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="text-text-muted hover:text-foreground transition-colors p-1.5 rounded-full hover:bg-glass-hover cursor-pointer"
                aria-label="Close concierge"
              >
                <X size={16} />
              </button>
            </div>

            {/* Mode Switcher Tabs */}
            <div className="p-1.5 mx-3 mt-3 rounded-full bg-[var(--bg-elevated)] border border-glass-border grid grid-cols-2 gap-1">
              <button
                type="button"
                onClick={() => setActiveTab("ai")}
                className={`py-1.5 px-3 rounded-full text-[12px] font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
                  activeTab === "ai"
                    ? "bg-foreground text-background"
                    : "text-text-muted hover:text-foreground"
                }`}
              >
                <Bot size={13} />
                <span>Ask AI</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("contact")}
                className={`py-1.5 px-3 rounded-full text-[12px] font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
                  activeTab === "contact"
                    ? "bg-foreground text-background"
                    : "text-text-muted hover:text-foreground"
                }`}
              >
                <Phone size={12} />
                <span>Direct Team</span>
              </button>
            </div>

            {activeTab === "ai" ? (
              <>
                {/* Messages Area */}
                <div
                  ref={scrollRef}
                  className="px-3.5 py-3 h-[290px] overflow-y-auto flex flex-col gap-3"
                >
                  {messages.map((msg) => (
                    <div
                      key={msg.id}
                      className={`flex flex-col ${
                        msg.role === "user" ? "items-end" : "items-start"
                      }`}
                    >
                      <div
                        className={`max-w-[88%] rounded-2xl px-3.5 py-2.5 text-[12.5px] leading-relaxed whitespace-pre-line ${
                          msg.role === "user"
                            ? "bg-accent text-[var(--st-accent-ink)] font-medium rounded-br-sm"
                            : "bg-[var(--bg-elevated)] border border-glass-border text-foreground rounded-bl-sm"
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
                                className="inline-flex items-center gap-1 text-[11px] font-semibold text-accent bg-accent/10 border border-accent/30 hover:bg-accent hover:text-[var(--st-accent-ink)] px-2.5 py-1 rounded-full transition-colors"
                              >
                                <span>{act.label}</span>
                                <ExternalLink size={10} />
                              </a>
                            ) : (
                              <Link
                                key={act.label}
                                href={act.href}
                                onClick={() => setIsOpen(false)}
                                className="inline-flex items-center gap-1 text-[11px] font-semibold text-accent bg-accent/10 border border-accent/30 hover:bg-accent hover:text-[var(--st-accent-ink)] px-2.5 py-1 rounded-full transition-colors"
                              >
                                <span>{act.label}</span>
                                <ArrowRight size={10} />
                              </Link>
                            )
                          )}
                        </div>
                      )}
                    </div>
                  ))}
                </div>

                {/* Quick Prompt Chips */}
                <div className="px-3.5 pb-2 flex flex-wrap gap-1.5">
                  {QUICK_PROMPTS.map((prompt) => (
                    <button
                      key={prompt}
                      type="button"
                      onClick={() => sendQuestion(prompt)}
                      className="text-[11px] font-medium text-text-muted hover:text-foreground bg-[var(--bg-elevated)] border border-glass-border hover:border-accent/40 px-2.5 py-1 rounded-full transition-colors cursor-pointer"
                    >
                      {prompt}
                    </button>
                  ))}
                </div>

                {/* Chat Input */}
                <form
                  onSubmit={handleSubmit}
                  className="p-3 border-t border-glass-border bg-[var(--bg-elevated)]/60 flex items-center gap-2"
                >
                  <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Ask in English or Roman Urdu..."
                    aria-label="Ask NexaGrowth AI a question"
                    className="flex-1 bg-[var(--bg-mid)] border border-glass-border focus:border-accent rounded-full px-3.5 py-2 text-[12.5px] text-foreground placeholder:text-text-subtle outline-none transition-colors"
                  />
                  <button
                    type="submit"
                    aria-label="Send message"
                    className="w-9 h-9 rounded-full bg-accent text-[var(--st-accent-ink)] flex items-center justify-center hover:opacity-90 transition-opacity shrink-0 cursor-pointer"
                  >
                    <Send size={14} />
                  </button>
                </form>
              </>
            ) : (
              /* Direct Team Contact Tab */
              <div className="p-4 flex flex-col gap-2.5">
                <a
                  href="https://wa.me/923390061165?text=Hi%20NexaGrowth,%20I'm%20interested%20in%20your%20services!"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 p-3 rounded-[14px] bg-[#25D366]/10 border border-[#25D366]/25 hover:border-[#25D366]/50 text-foreground text-[13px] transition-colors group"
                >
                  <div className="w-9 h-9 rounded-full bg-[#25D366]/20 flex items-center justify-center text-[#25D366]">
                    <Phone size={15} />
                  </div>
                  <div className="flex-1">
                    <div className="font-semibold text-[12.5px]">WhatsApp Direct</div>
                    <div className="text-[11px] text-text-muted">+92 339 0061165 · Fast reply</div>
                  </div>
                  <ArrowRight size={13} className="text-text-subtle group-hover:text-[#25D366] transition-colors" />
                </a>

                <a
                  href="mailto:contact@nexagrowth.xyz"
                  className="flex items-center gap-3 p-3 rounded-[14px] bg-accent/10 border border-accent/25 hover:border-accent/50 text-foreground text-[13px] transition-colors group"
                >
                  <div className="w-9 h-9 rounded-full bg-accent/15 flex items-center justify-center text-accent">
                    <Mail size={15} />
                  </div>
                  <div className="flex-1">
                    <div className="font-semibold text-[12.5px]">Business Email</div>
                    <div className="text-[11px] text-text-muted">contact@nexagrowth.xyz</div>
                  </div>
                  <ArrowRight size={13} className="text-text-subtle group-hover:text-accent transition-colors" />
                </a>

                <Link
                  href="/#contact"
                  onClick={() => setIsOpen(false)}
                  className="mt-1 flex items-center justify-center gap-2 p-3 rounded-full bg-foreground text-background text-[13px] font-semibold hover:opacity-90 transition-opacity"
                >
                  <span>Book Free 15-Min Audit</span>
                  <ArrowRight size={13} />
                </Link>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Concierge FAB */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        className={`h-13 rounded-full flex items-center justify-center gap-2 px-4 shadow-[0_12px_36px_rgba(0,0,0,0.35)] border transition-[transform,background-color] duration-200 hover:scale-[1.04] cursor-pointer ${
          isOpen
            ? "w-13 px-0 bg-[var(--bg-elevated)] border-glass-border-strong text-foreground"
            : "bg-accent border-accent/40 text-[var(--st-accent-ink)] font-semibold"
        }`}
        aria-label={isOpen ? "Close AI assistant" : "Open NexaGrowth AI assistant and contact"}
        aria-expanded={isOpen}
      >
        {isOpen ? (
          <X size={20} />
        ) : (
          <>
            <Sparkles size={17} />
            <span className="text-[12.5px] tracking-wide hidden sm:inline">Ask AI</span>
            <MessageCircle size={17} className="sm:hidden" />
          </>
        )}
      </button>
    </div>
  );
}
