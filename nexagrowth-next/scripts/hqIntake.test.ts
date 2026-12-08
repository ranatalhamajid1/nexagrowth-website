import test from "node:test";
import assert from "node:assert/strict";
import {
  buildDeterministicEnquiryRef,
  mapWebsiteFormToHqPayload,
  parseBudgetSelection,
  submitEnquiryToHq,
} from "../src/lib/hqIntake";

test("parseBudgetSelection converts budget tiers to integer cents", () => {
  assert.deepEqual(parseBudgetSelection("$5,000 – $15,000 (Custom app / AI system)"), {
    budgetCents: 500_000,
    currency: "USD",
  });
  assert.deepEqual(parseBudgetSelection("PKR 50,000 – 300,000+ (Pakistan Local)"), {
    budgetCents: 0,
    currency: "PKR",
  });
  assert.deepEqual(parseBudgetSelection(""), { budgetCents: 0, currency: "USD" });
});

test("mapWebsiteFormToHqPayload validates fields and preserves nexagrowth.xyz source", () => {
  const valid = mapWebsiteFormToHqPayload({
    name: "Alex Rivera",
    email: "alex@summitroofing.example",
    company: "Summit Roofing LLC",
    service: "AI Automation & AI Agents",
    budget: "$1,500 – $5,000 (Website / workflow build)",
    details: "Looking to automate lead intake and follow-up proposals.",
  });
  assert.equal(valid.ok, true);
  if (valid.ok) {
    assert.equal(valid.payload.source, "nexagrowth.xyz");
    assert.equal(valid.payload.business_name, "Summit Roofing LLC");
    assert.equal(valid.payload.budget_cents, 150_000);
    assert.equal(valid.payload.currency, "USD");
    assert.equal(valid.payload.dry_run, false);
    assert.ok(valid.payload.enquiry_ref.startsWith("nxw-"));
  }

  const badEmail = mapWebsiteFormToHqPayload({
    name: "Alex",
    email: "not-an-email",
    details: "Enough details here for validation.",
  });
  assert.equal(badEmail.ok, false);

  const badUrl = mapWebsiteFormToHqPayload({
    name: "Alex",
    email: "alex@example.com",
    website: "javascript:alert(1)",
    details: "Enough details here for validation.",
  });
  assert.equal(badUrl.ok, false);

  const shortDetails = mapWebsiteFormToHqPayload({
    name: "Alex",
    email: "alex@example.com",
    details: "short",
  });
  assert.equal(shortDetails.ok, false);
});

test("buildDeterministicEnquiryRef is idempotent for identical inputs", () => {
  const a = buildDeterministicEnquiryRef({
    email: "Alex@Example.com",
    service: "SEO",
    details: "Need technical SEO audit.",
  });
  const b = buildDeterministicEnquiryRef({
    email: "alex@example.com",
    service: "SEO",
    details: "Need technical SEO audit.",
  });
  assert.equal(a, b);
});

test("submitEnquiryToHq handles unconfigured, success, duplicate, auth failure, and server errors", async () => {
  const mapped = mapWebsiteFormToHqPayload({
    name: "Alex Rivera",
    email: "alex@summitroofing.example",
    company: "Summit Roofing LLC",
    service: "AI Automation & AI Agents",
    budget: "$5,000 – $15,000 (Custom app / AI system)",
    details: "Automating our inbound enquiry workflow.",
  });
  assert.equal(mapped.ok, true);
  if (!mapped.ok) return;

  // 1. Unconfigured
  const unconf = await submitEnquiryToHq(mapped.payload, {});
  assert.equal(unconf.kind, "unconfigured");

  // 2. Success + Bearer header verification
  let capturedAuth = "";
  let capturedUrl = "";
  const okFetch = (async (url: string | URL | Request, init?: RequestInit) => {
    capturedUrl = String(url);
    const headers = (init?.headers ?? {}) as Record<string, string>;
    capturedAuth = headers.Authorization ?? "";
    return new Response(
      JSON.stringify({
        enquiry_ref: mapped.payload.enquiry_ref,
        idempotent_replay: false,
        workflow: { current_stage: "lead_captured" },
        approval_request_id: 42,
        executed_external_reply: false,
      }),
      { status: 200, headers: { "Content-Type": "application/json" } }
    );
  }) as typeof fetch;

  const okRes = await submitEnquiryToHq(mapped.payload, {
    hqUrl: "http://127.0.0.1:5080/",
    hqSecret: "super-secret-token",
    fetchImpl: okFetch,
  });
  assert.equal(capturedUrl, "http://127.0.0.1:5080/api/workflows/enquiry-intake");
  assert.equal(capturedAuth, "Bearer super-secret-token");
  assert.deepEqual(okRes, {
    kind: "ok",
    status: 200,
    enquiry_ref: mapped.payload.enquiry_ref,
    idempotent_replay: false,
    workflow_stage: "lead_captured",
    approval_request_id: 42,
    executed_external_reply: false,
  });

  // 3. Duplicate submission (idempotent replay)
  const replayFetch = (async () =>
    new Response(
      JSON.stringify({
        enquiry_ref: mapped.payload.enquiry_ref,
        idempotent_replay: true,
        workflow: { current_stage: "lead_captured" },
        approval_request_id: 42,
        executed_external_reply: false,
      }),
      { status: 200, headers: { "Content-Type": "application/json" } }
    )) as typeof fetch;

  const replayRes = await submitEnquiryToHq(mapped.payload, {
    hqUrl: "http://127.0.0.1:5080",
    hqSecret: "super-secret-token",
    fetchImpl: replayFetch,
  });
  assert.equal(replayRes.kind, "ok");
  if (replayRes.kind === "ok") {
    assert.equal(replayRes.idempotent_replay, true);
  }

  // 4. Authentication failure (401) -> upstream_error 502
  const authFailFetch = (async () =>
    new Response(JSON.stringify({ error: "Unauthorized." }), {
      status: 401,
      headers: { "Content-Type": "application/json" },
    })) as typeof fetch;

  const authFailRes = await submitEnquiryToHq(mapped.payload, {
    hqUrl: "http://127.0.0.1:5080",
    hqSecret: "wrong-secret",
    fetchImpl: authFailFetch,
  });
  assert.equal(authFailRes.kind, "upstream_error");
  if (authFailRes.kind === "upstream_error") {
    assert.equal(authFailRes.status, 502);
  }

  // 5. Server / network error -> upstream_error 502
  const networkFailFetch = (async () => {
    throw new Error("ECONNREFUSED");
  }) as typeof fetch;

  const netFailRes = await submitEnquiryToHq(mapped.payload, {
    hqUrl: "http://127.0.0.1:5080",
    hqSecret: "super-secret-token",
    fetchImpl: networkFailFetch,
  });
  assert.equal(netFailRes.kind, "upstream_error");
});
