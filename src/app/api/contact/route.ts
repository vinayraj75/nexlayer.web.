import { NextResponse } from "next/server";
import { validateContact, type ContactPayload } from "@/lib/contact-schema";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * Contact enquiries.
 *
 * Delivery channels (each optional, configured through environment variables only):
 *   • Email notification — Resend REST API   (RESEND_API_KEY, CONTACT_FROM_EMAIL, CONTACT_TO_EMAIL)
 *   • Database record    — Supabase REST API (SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY)
 *       expects a table `contact_messages` — see supabase/schema.sql
 *
 * If NO channel is configured the endpoint answers 503 so the form shows an honest error
 * instead of pretending the message was delivered. Success is only reported when at least
 * one configured channel actually accepted the message.
 */

// Very small in-memory rate limit (per server instance) to blunt basic abuse.
const hits = new Map<string, number[]>();
const WINDOW_MS = 10 * 60 * 1000;
const MAX_HITS = 5;

function limited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > MAX_HITS;
}

const escapeHtml = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

async function sendEmail(d: ContactPayload): Promise<boolean> {
  const key = process.env.RESEND_API_KEY;
  const from = process.env.CONTACT_FROM_EMAIL;
  const to = process.env.CONTACT_TO_EMAIL;
  if (!key || !from || !to) return false;

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from,
      to: [to],
      reply_to: d.email,
      subject: `[NexLayer website] ${d.topic} — ${d.name}`,
      html: `<h2>New website enquiry</h2>
<p><strong>Name:</strong> ${escapeHtml(d.name)}</p>
<p><strong>Email:</strong> ${escapeHtml(d.email)}</p>
<p><strong>Company:</strong> ${escapeHtml(d.company || "—")}</p>
<p><strong>Topic:</strong> ${escapeHtml(d.topic)}</p>
<p><strong>Message:</strong></p>
<p style="white-space:pre-wrap">${escapeHtml(d.message)}</p>`,
    }),
  });
  if (!res.ok) throw new Error(`Resend responded ${res.status}`);
  return true;
}

async function saveRecord(d: ContactPayload): Promise<boolean> {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) return false;

  const res = await fetch(`${url.replace(/\/$/, "")}/rest/v1/contact_messages`, {
    method: "POST",
    headers: {
      apikey: key,
      Authorization: `Bearer ${key}`,
      "Content-Type": "application/json",
      Prefer: "return=minimal",
    },
    body: JSON.stringify({
      name: d.name,
      email: d.email,
      company: d.company || null,
      topic: d.topic,
      message: d.message,
    }),
  });
  if (!res.ok) throw new Error(`Supabase responded ${res.status}`);
  return true;
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (limited(ip)) {
    return NextResponse.json(
      { ok: false, error: "Too many messages. Please try again in a few minutes." },
      { status: 429 },
    );
  }

  const { ok, errors, data } = validateContact((body ?? {}) as Record<string, unknown>);

  // Honeypot: pretend success so bots learn nothing.
  if (data.website) return NextResponse.json({ ok: true });

  if (!ok) return NextResponse.json({ ok: false, errors }, { status: 422 });

  const emailConfigured = Boolean(
    process.env.RESEND_API_KEY && process.env.CONTACT_FROM_EMAIL && process.env.CONTACT_TO_EMAIL,
  );
  const dbConfigured = Boolean(process.env.SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY);

  if (!emailConfigured && !dbConfigured) {
    return NextResponse.json(
      {
        ok: false,
        error:
          "Our contact form isn't available right now. Please email us directly or try again later.",
      },
      { status: 503 },
    );
  }

  const results = await Promise.allSettled([sendEmail(data), saveRecord(data)]);
  const delivered = results.some((r) => r.status === "fulfilled" && r.value === true);

  results.forEach((r) => {
    if (r.status === "rejected") console.error("[contact] delivery channel failed:", r.reason);
  });

  if (!delivered) {
    return NextResponse.json(
      { ok: false, error: "We couldn't send your message. Please try again shortly." },
      { status: 502 },
    );
  }
  return NextResponse.json({ ok: true });
}
