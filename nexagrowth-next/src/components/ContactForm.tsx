"use client";
import React, { useState, useSyncExternalStore } from "react";
import { SITE_CONFIG } from "../lib/siteConfig";

const SERVICES = [
  "Search Engine Optimization (SEO)",
  "Next.js Web Development",
  "E-Commerce Store Setup",
  "AI Automation & Chatbots",
  "Custom Software Development",
  "Performance Paid Campaigns",
  "NexaMotion Launch Film",
  "Video Editing",
  "Branding & Interface Design",
];

const BUDGETS = [
  "$500 – $1,500 (Starter / Landing / MVP)",
  "$1,500 – $5,000 (Full-Stack / AI / E-Commerce)",
  "$5,000+ (Enterprise Platform / Custom SaaS)",
  "$1,000 – $3,000 / mo (Growth & SEO Retainer)",
  "PKR 50,000 – 300,000+ (Pakistan Local)",
];

// WebMCP hints: let a visitor's own AI agent understand the form. The visitor still sends it.
const AGENT_FORM = {
  toolname: "request_project_scope",
  tooldescription: "Prepares a project enquiry for NexaGrowth (website, AI workflow, SEO, online store or launch film) and opens it as a ready message in WhatsApp or email. The visitor presses send there, so nothing is sent without them.",
} as Record<string, string>;

/** One line per field, so an AI assistant can fill the form in for a visitor. */
const AGENT_FIELD = {
  name: "Full name of the person making the enquiry.",
  email: "Email address where NexaGrowth should reply.",
  website: "Current website address, starting with https://. Optional.",
  service: "The NexaGrowth service that fits the goal. Use one of the listed options.",
  budget: "Budget range for the project. Optional; use one of the listed options.",
  message: "What the visitor wants to change for their business, in a few plain sentences.",
} as const;
const agentParam = (text: string) => ({ toolparamdescription: text }) as Record<string, string>;

/** Links from service pages carry the service name; match it to an option in the list. */
const matchService = (q: string) => {
  const t = q.toLowerCase();
  if (!t) return "";
  if (t.includes("ai ")) return SERVICES[3];
  if (t.includes("seo")) return SERVICES[0];
  if (t.includes("commerce")) return SERVICES[2];
  if (t.includes("motion") || t.includes("film")) return SERVICES[6];
  if (t.includes("creative") || t.includes("video")) return SERVICES[7];
  if (t.includes("web")) return SERVICES[1];
  return "";
};

const noSubscribe = () => () => {};

interface ContactFormProps {
  asPage?: boolean;
  defaultService?: string;
  top?: React.ReactNode;
  /** True once the server can store enquiries. Until then the visitor sends the message by WhatsApp or email. */
  stored?: boolean;
}

export default function ContactForm({ asPage = false, defaultService = "", top, stored = false }: ContactFormProps) {
  const Heading = asPage ? "h1" : "h2";
  // Until the script is ready, the browser would submit the form itself and put the answers in the page address.
  const ready = useSyncExternalStore(noSubscribe, () => true, () => false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    website: "",
    service: matchService(defaultService),
    budget: "",
    message: "",
    _gotcha: "",
  });

  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [recordedRef, setRecordedRef] = useState<string | null>(null);
  const [preparedBrief, setPreparedBrief] = useState("");
  const [copied, setCopied] = useState(false);
  const [sentBy, setSentBy] = useState<"whatsapp" | "email" | null>(null);

  const validate = () => {
    const tempErrors: { [key: string]: string } = {};
    if (!formData.name.trim() || formData.name.trim().length < 2) {
      tempErrors.name = "Enter your full name";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      tempErrors.email = "Enter a valid email address";
    }
    if (
      formData.website.trim() &&
      !/^(https?:\/\/)?([\da-z.-]+)\.([a-z.]{2,6})([\/\w .-]*)*\/?$/.test(formData.website.trim())
    ) {
      tempErrors.website = "Enter a valid website URL or leave blank";
    }
    if (!formData.service) {
      tempErrors.service = "Choose the service you need";
    }
    if (!formData.message.trim() || formData.message.trim().length < 10) {
      tempErrors.message = "Write at least 10 characters about your project";
    }

    setErrors(tempErrors);
    const first = ["name", "email", "service", "budget", "website", "message"].find((k) => tempErrors[k]);
    if (first) document.getElementById(first)?.focus();
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSubmitting || !validate()) return;

    const briefLines = [
      "NexaGrowth project enquiry",
      `Name: ${formData.name.trim()}`,
      `Email: ${formData.email.trim()}`,
      `Website: ${formData.website.trim() || "Not provided"}`,
      `Service: ${formData.service}`,
      `Budget: ${formData.budget || "Not provided"}`,
      `Challenge: ${formData.message.trim()}`,
    ];

    if (!stored) {
      const brief = briefLines.join("\n");
      const button = (e.nativeEvent as SubmitEvent).submitter as HTMLButtonElement | null;
      const by = button?.value === "email" ? "email" : "whatsapp";
      setPreparedBrief(brief);
      setSentBy(by);
      setCopied(false);
      setIsSuccess(true);
      // Same click, so the browser allows the new window.
      if (by === "email") window.location.assign(mailLink(brief));
      else window.open(whatsappLink(brief), "_blank", "noopener,noreferrer");
      return;
    }

    setSubmitError(null);
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/confirm-lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          website: formData.website,
          service: formData.service,
          budget: formData.budget,
          message: formData.message,
          _gotcha: formData._gotcha,
        }),
      });
      const data = (await response.json().catch(() => ({}))) as {
        ok?: boolean;
        enquiry_ref?: string;
        error?: string;
      };

      if (response.ok && data.ok) {
        setRecordedRef(data.enquiry_ref ?? null);
        setPreparedBrief(briefLines.join("\n"));
        setCopied(false);
        setIsSuccess(true);
        return;
      }

      if (response.status === 400 || response.status === 429) {
        setSubmitError(data.error || "Please check your details and try again.");
        return;
      }

      setRecordedRef(null);
      setPreparedBrief(briefLines.join("\n"));
      setCopied(false);
      setIsSuccess(true);
    } catch {
      setRecordedRef(null);
      setPreparedBrief(briefLines.join("\n"));
      setCopied(false);
      setIsSuccess(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCopyBrief = async () => {
    if (!preparedBrief) return;
    try {
      await navigator.clipboard.writeText(preparedBrief);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const whatsappLink = (text: string) => `${SITE_CONFIG.contact.whatsapp.href}?text=${encodeURIComponent(text)}`;
  // Mail apps expect CRLF line breaks in the body.
  const mailLink = (text: string) =>
    `${SITE_CONFIG.contact.email.href}?subject=${encodeURIComponent(
      `Project enquiry from ${formData.name.trim() || "a new client"}`
    )}&body=${encodeURIComponent(text.replace(/\n/g, "\r\n"))}`;

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const { whatsapp, email } = SITE_CONFIG.contact;
  const err = (k: string) => (errors[k] ? <span id={`${k}-err`} role="alert" className="err">{errors[k]}</span> : null);
  const bind = (k: "name" | "email" | "website" | "service" | "budget" | "message") => ({
    id: k,
    name: k,
    value: formData[k],
    onChange: handleChange,
    ...agentParam(AGENT_FIELD[k]),
    "aria-invalid": errors[k] ? true : undefined,
    "aria-describedby": errors[k] ? `${k}-err` : undefined,
  });

  return (
    <section id="contact" className={asPage ? "contact-page" : "sec answer"} aria-labelledby="contact-heading">
      {top && <div className="wrap !block">{top}</div>}
      <div className="wrap start !grid">
        <div className="grid content-start gap-6">
          <Heading id="contact-heading" className={asPage ? "d1" : "d2"}>Tell us what you want to build</Heading>
          <p className="lead speak">
            Send a few lines about your site, your workflow or your launch. We look at it first, then reply with a clear scope and the next step.
          </p>
          <p className="body">
            Prefer to talk now? Message us on{" "}
            <a className="link text-[var(--fg)]" href={whatsapp.href} target="_blank" rel="noopener noreferrer">WhatsApp</a> or write to{" "}
            <a className="link text-[var(--fg)]" href={email.href}>{email.label}</a>.
          </p>
        </div>

        {isSuccess ? (
          <div className="grid content-start gap-5" role="status" aria-live="polite">
            <h3 className="d3">{recordedRef ? "We have your enquiry" : sentBy ? "One last tap: press send" : "Your message is ready to send"}</h3>
            <p className="body">
              {recordedRef
                ? `Your reference is ${recordedRef}. Send a copy by WhatsApp or email so we can read your full message.`
                : sentBy
                  ? `Your message is written out for you in ${sentBy === "email" ? "your email app" : "WhatsApp"}. It reaches us when you press send there. Nothing opened? Use a button below.`
                  : "Our form could not save it just now. Send it by WhatsApp or email and it will reach us directly."}
            </p>
            <div className="row">
              <a href={whatsappLink(preparedBrief)} target="_blank" rel="noopener noreferrer" className="btn">Send on WhatsApp</a>
              <a href={mailLink(preparedBrief)} className="btn line">Send by email</a>
              <button type="button" onClick={handleCopyBrief} className="btn line">{copied ? "Copied" : "Copy text"}</button>
            </div>
            <button type="button" onClick={() => setIsSuccess(false)} className="link cursor-pointer justify-self-start">Edit my message</button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="form" {...AGENT_FORM}>
            <div className="hidden" aria-hidden="true">
              <label htmlFor="cf-gotcha">Leave this field blank</label>
              <input id="cf-gotcha" name="_gotcha" type="text" autoComplete="off" value={formData._gotcha} onChange={handleChange} {...agentParam("Spam check. Always leave this empty.")} />
            </div>
            {submitError && <p role="alert" className="full m-0 text-[var(--error)]">{submitError}</p>}
            <div className="field">
              <label htmlFor="name">Your name</label>
              <input type="text" autoComplete="name" {...bind("name")} />
              {err("name")}
            </div>
            <div className="field">
              <label htmlFor="email">Email</label>
              <input type="email" autoComplete="email" spellCheck={false} {...bind("email")} />
              {err("email")}
            </div>
            <div className="field">
              <label htmlFor="service">What do you need?</label>
              <select {...bind("service")}>
                <option value="">Choose a service</option>
                {SERVICES.map((o) => <option key={o} value={o}>{o}</option>)}
              </select>
              {err("service")}
            </div>
            <div className="field">
              <label htmlFor="budget">Budget (optional)</label>
              <select {...bind("budget")}>
                <option value="">Choose a range</option>
                {BUDGETS.map((o) => <option key={o} value={o}>{o}</option>)}
              </select>
            </div>
            <div className="field full">
              <label htmlFor="website">Website (optional)</label>
              <input type="url" autoComplete="url" spellCheck={false} placeholder="https://" {...bind("website")} />
              {err("website")}
            </div>
            <div className="field full">
              <label htmlFor="message">What should change for your business?</label>
              <textarea rows={5} {...bind("message")} />
              {err("message")}
            </div>
            {stored ? (
              <button type="submit" disabled={!ready || isSubmitting} className="btn full disabled:opacity-60">
                {isSubmitting ? "Sending your message" : "Send message"}
              </button>
            ) : (
              <div className="full grid gap-3">
                <div className="row">
                  <button type="submit" value="whatsapp" disabled={!ready} className="btn">Send on WhatsApp</button>
                  <button type="submit" value="email" disabled={!ready} className="btn line">Send by email</button>
                </div>
                <p className="body m-0">We write the message for you. You press send in your own app.</p>
              </div>
            )}
          </form>
        )}
      </div>
    </section>
  );
}
