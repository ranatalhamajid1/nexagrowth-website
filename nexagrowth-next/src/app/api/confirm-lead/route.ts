import { NextRequest, NextResponse } from "next/server";
import { SITE_CONFIG } from "../../../lib/siteConfig";
import { checkRateLimit } from "../../../lib/rateLimit";
import { mapWebsiteFormToHqPayload, submitEnquiryToHq } from "../../../lib/hqIntake";

const MAX_BODY_BYTES = 16 * 1024;
const NO_STORE_HEADERS = { "Cache-Control": "no-store, max-age=0" };

function getClientIp(request: NextRequest): string {
  // Prefer platform-set headers (overwritten at Vercel edge) before generic X-Forwarded-For
  const vercelIp = request.headers.get("x-vercel-forwarded-for")?.split(",")[0]?.trim();
  if (vercelIp) return vercelIp.slice(0, 64);

  const realIp = request.headers.get("x-real-ip")?.trim();
  if (realIp) return realIp.slice(0, 64);

  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    // Take rightmost proxy-appended entry rather than leftmost client-spoofable entry
    const parts = forwarded.split(",").map((p) => p.trim()).filter(Boolean);
    if (parts.length > 0) return parts[parts.length - 1].slice(0, 64);
  }
  return "unknown";
}

function fallbackPayload() {
  return {
    email: SITE_CONFIG.contact.email.label,
    whatsapp: SITE_CONFIG.contact.whatsapp.href,
  };
}

/**
 * POST /api/confirm-lead
 *
 * Security controls (OWASP ASVS):
 * - Content-Type & 16 KB body size limit
 * - Per-IP sliding-window rate limiting (10 requests / 60s)
 * - Strict input validation & control-character sanitization
 * - Silent honeypot trap (_gotcha) for automated bot probes
 * - Server-side Bearer authentication to NexaGrowth HQ using env secrets
 *   (NEXAGROWTH_HQ_URL + NEXAGROWTH_HQ_INTAKE_SECRET). Never exposed to browser.
 * - Returns HTTP 501 Not Implemented if HQ env credentials are not configured.
 */
export async function POST(request: NextRequest) {
  const contentType = request.headers.get("content-type") || "";
  if (!contentType.toLowerCase().includes("application/json")) {
    return NextResponse.json(
      { configured: false, error: "Content-Type must be application/json." },
      { status: 415, headers: NO_STORE_HEADERS }
    );
  }

  const contentLength = Number(request.headers.get("content-length") || "0");
  if (Number.isFinite(contentLength) && contentLength > MAX_BODY_BYTES) {
    return NextResponse.json(
      { configured: false, error: "Request payload exceeds the 16 KB limit." },
      { status: 413, headers: NO_STORE_HEADERS }
    );
  }

  const rate = checkRateLimit(`confirm-lead:${getClientIp(request)}`, {
    maxRequests: 10,
    windowMs: 60_000,
  });
  if (!rate.allowed) {
    return NextResponse.json(
      { configured: false, error: "Too many requests. Please wait a moment and try again." },
      {
        status: 429,
        headers: {
          ...NO_STORE_HEADERS,
          "Retry-After": String(rate.retryAfterSeconds),
        },
      }
    );
  }

  try {
    const rawText = await request.text();
    if (rawText.length > MAX_BODY_BYTES) {
      return NextResponse.json(
        { configured: false, error: "Request payload exceeds the 16 KB limit." },
        { status: 413, headers: NO_STORE_HEADERS }
      );
    }

    const body = JSON.parse(rawText) as Record<string, unknown>;
    if (!body || typeof body !== "object" || Array.isArray(body)) {
      return NextResponse.json(
        { configured: false, error: "Invalid JSON object." },
        { status: 400, headers: NO_STORE_HEADERS }
      );
    }

    // Honeypot check: reject automated bot submissions quietly
    if (typeof body._gotcha === "string" && body._gotcha.trim().length > 0) {
      return NextResponse.json(
        { configured: false, error: "Invalid request." },
        { status: 400, headers: NO_STORE_HEADERS }
      );
    }

    const mapped = mapWebsiteFormToHqPayload(body);
    if (!mapped.ok) {
      return NextResponse.json(
        { configured: false, error: mapped.error },
        { status: 400, headers: NO_STORE_HEADERS }
      );
    }

    const result = await submitEnquiryToHq(mapped.payload, {
      hqUrl: process.env.NEXAGROWTH_HQ_URL,
      hqSecret: process.env.NEXAGROWTH_HQ_INTAKE_SECRET,
    });

    if (result.kind === "unconfigured") {
      return NextResponse.json(
        {
          configured: false,
          error:
            "Automated server-side form submission is not configured yet. Please send your brief directly via email or WhatsApp.",
          fallback: fallbackPayload(),
        },
        { status: 501, headers: NO_STORE_HEADERS }
      );
    }

    if (result.kind === "client_error") {
      return NextResponse.json(
        { configured: true, error: result.error },
        { status: result.status, headers: NO_STORE_HEADERS }
      );
    }

    if (result.kind === "upstream_error") {
      return NextResponse.json(
        {
          configured: true,
          error: result.error,
          fallback: fallbackPayload(),
        },
        { status: 502, headers: NO_STORE_HEADERS }
      );
    }

    return NextResponse.json(
      {
        ok: true,
        configured: true,
        enquiry_ref: result.enquiry_ref,
        idempotent_replay: result.idempotent_replay,
        workflow_stage: result.workflow_stage,
        approval_request_id: result.approval_request_id,
        executed_external_reply: result.executed_external_reply,
      },
      { status: 200, headers: NO_STORE_HEADERS }
    );
  } catch {
    return NextResponse.json(
      { configured: false, error: "Malformed JSON request body." },
      { status: 400, headers: NO_STORE_HEADERS }
    );
  }
}
