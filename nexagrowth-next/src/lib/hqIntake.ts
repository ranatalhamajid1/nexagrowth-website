import { createHash } from "node:crypto";
import { isValidEmail, isValidOptionalUrl, sanitizePlainText } from "./security";

export interface HqEnquiryPayload {
  enquiry_ref: string;
  business_name: string;
  service_interest: string;
  budget_cents: number;
  currency: string;
  contact_name: string;
  contact_email: string;
  source: "nexagrowth.xyz";
  dry_run: false;
}

export type MapPayloadResult =
  | { ok: true; payload: HqEnquiryPayload }
  | { ok: false; error: string };

export type HqSubmitResult =
  | {
      kind: "ok";
      status: 200;
      enquiry_ref: string;
      idempotent_replay: boolean;
      workflow_stage: string | null;
      approval_request_id: number | null;
      executed_external_reply: boolean;
    }
  | { kind: "unconfigured" }
  | { kind: "client_error"; status: 400 | 409; error: string }
  | { kind: "upstream_error"; status: 502; error: string };

/** Server only: true when the website can hand enquiries to NexaGrowth HQ. */
export const hqConfigured = () =>
  Boolean(process.env.NEXAGROWTH_HQ_URL?.trim() && process.env.NEXAGROWTH_HQ_INTAKE_SECRET?.trim());

const IDEMPOTENCY_KEY_REGEX = /^[A-Za-z0-9_-]{8,80}$/;

export function parseBudgetSelection(rawBudget: string): {
  budgetCents: number;
  currency: string;
} {
  const clean = sanitizePlainText(rawBudget, 120);
  if (!clean) {
    return { budgetCents: 0, currency: "USD" };
  }
  const lower = clean.toLowerCase();
  if (lower.includes("pkr")) {
    return { budgetCents: 0, currency: "PKR" };
  }
  if (lower.includes("under $1,500") || lower.includes("$500")) {
    return { budgetCents: 50_000, currency: "USD" };
  }
  if (lower.includes("$1,000")) {
    return { budgetCents: 100_000, currency: "USD" };
  }
  if (lower.includes("$1,500")) {
    return { budgetCents: 150_000, currency: "USD" };
  }
  if (lower.includes("$5,000 – $15,000") || lower.includes("$5,000 - $15,000") || lower.includes("$5,000+")) {
    return { budgetCents: 500_000, currency: "USD" };
  }
  if (lower.includes("$15,000+")) {
    return { budgetCents: 1_500_000, currency: "USD" };
  }
  return { budgetCents: 0, currency: "USD" };
}

export function buildDeterministicEnquiryRef(input: {
  email: string;
  service: string;
  details: string;
  idempotencyKey?: string;
}): string {
  const rawKey = typeof input.idempotencyKey === "string" ? input.idempotencyKey.trim() : "";
  if (rawKey && IDEMPOTENCY_KEY_REGEX.test(rawKey)) {
    return `nxw-${rawKey}`.slice(0, 100);
  }
  const digest = createHash("sha256")
    .update(`${input.email.toLowerCase()}|${input.service}|${input.details}`)
    .digest("hex")
    .slice(0, 24);
  return `nxw-${digest}`;
}

export function mapWebsiteFormToHqPayload(body: Record<string, unknown>): MapPayloadResult {
  const name = sanitizePlainText(body.name, 120);
  const email = sanitizePlainText(body.email, 200);
  const company = sanitizePlainText(body.company, 180);
  const website = sanitizePlainText(body.website, 300);
  const service = sanitizePlainText(body.service, 200) || "Website Enquiry";
  const budget = sanitizePlainText(body.budget, 120);
  const detailsRaw = body.details ?? body.message;
  const details = sanitizePlainText(detailsRaw, 2500);
  const idempotencyKey =
    typeof body.idempotencyKey === "string" ? body.idempotencyKey.trim() : undefined;

  if (name.length < 2 || !isValidEmail(email)) {
    return {
      ok: false,
      error: "A valid name (min 2 chars) and email address are required.",
    };
  }

  if (website && !isValidOptionalUrl(website)) {
    return {
      ok: false,
      error: "Please enter a valid website URL or leave it blank.",
    };
  }

  if (details.length < 10) {
    return {
      ok: false,
      error: "Please include at least 10 characters describing your project or goals.",
    };
  }

  const businessName = (company || `${name} (Direct)`).slice(0, 200);
  const { budgetCents, currency } = parseBudgetSelection(budget);
  const enquiryRef = buildDeterministicEnquiryRef({
    email,
    service,
    details,
    idempotencyKey,
  });

  return {
    ok: true,
    payload: {
      enquiry_ref: enquiryRef,
      business_name: businessName,
      service_interest: service,
      budget_cents: budgetCents,
      currency,
      contact_name: name,
      contact_email: email,
      source: "nexagrowth.xyz",
      dry_run: false,
    },
  };
}

export async function submitEnquiryToHq(
  payload: HqEnquiryPayload,
  options: {
    hqUrl?: string;
    hqSecret?: string;
    fetchImpl?: typeof fetch;
    timeoutMs?: number;
  }
): Promise<HqSubmitResult> {
  const rawUrl = (options.hqUrl ?? "").trim().replace(/\/+$/, "");
  const secret = (options.hqSecret ?? "").trim();
  if (!rawUrl || !secret) {
    return { kind: "unconfigured" };
  }

  let targetUrl: string;
  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
      return { kind: "unconfigured" };
    }
    targetUrl = `${parsed.origin}/api/workflows/enquiry-intake`;
  } catch {
    return { kind: "unconfigured" };
  }

  const fetchFn = options.fetchImpl ?? fetch;
  const timeoutMs = options.timeoutMs ?? 8000;

  try {
    const response = await fetchFn(targetUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${secret}`,
      },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(timeoutMs),
    });

    const data = (await response.json().catch(() => ({}))) as Record<string, unknown>;

    if (response.ok) {
      const wf =
        data.workflow && typeof data.workflow === "object"
          ? (data.workflow as Record<string, unknown>)
          : null;
      return {
        kind: "ok",
        status: 200,
        enquiry_ref:
          typeof data.enquiry_ref === "string" ? data.enquiry_ref : payload.enquiry_ref,
        idempotent_replay: Boolean(data.idempotent_replay),
        workflow_stage: wf && typeof wf.current_stage === "string" ? wf.current_stage : null,
        approval_request_id:
          typeof data.approval_request_id === "number" ? data.approval_request_id : null,
        executed_external_reply: Boolean(data.executed_external_reply),
      };
    }

    if (response.status === 400 || response.status === 409) {
      return {
        kind: "client_error",
        status: response.status,
        error:
          typeof data.error === "string"
            ? data.error
            : "Enquiry payload could not be processed.",
      };
    }

    return {
      kind: "upstream_error",
      status: 502,
      error: "Unable to record enquiry in HQ right now. Please use email or WhatsApp.",
    };
  } catch {
    return {
      kind: "upstream_error",
      status: 502,
      error: "Unable to reach HQ intake service. Please use email or WhatsApp.",
    };
  }
}
