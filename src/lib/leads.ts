import { randomBytes } from "node:crypto";
import nodemailer from "nodemailer";
import { sql } from "@/lib/db";
import { quoteServices, site } from "@/lib/site";

export type LeadInput = {
  name: string;
  company: string;
  phone: string;
  email: string;
  serviceNeeded: string;
  equipmentDescription: string;
  jobsite: string;
  timeline: string;
  notes: string;
  sourcePath: string;
  website: string;
};

export type LeadRecord = {
  reference_id: string;
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_RE = /^[+0-9().\-\s]{7,30}$/;

function clip(value: unknown, max: number): string {
  return String(value ?? "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, max);
}

export function parseLead(body: unknown): { ok: true; data: LeadInput } | { ok: false; error: string } {
  if (!body || typeof body !== "object") {
    return { ok: false, error: "Submit the quote form as JSON." };
  }
  const raw = body as Record<string, unknown>;
  const data: LeadInput = {
    name: clip(raw.name, 80),
    company: clip(raw.company, 120),
    phone: clip(raw.phone, 30),
    email: clip(raw.email, 120).toLowerCase(),
    serviceNeeded: clip(raw.serviceNeeded, 80),
    equipmentDescription: clip(raw.equipmentDescription, 2000),
    jobsite: clip(raw.jobsite, 80),
    timeline: clip(raw.timeline, 80),
    notes: clip(raw.notes, 4000),
    sourcePath: clip(raw.sourcePath, 200),
    website: clip(raw.website, 200),
  };

  if (data.website) {
    return { ok: false, error: "Unable to accept this request." };
  }
  if (data.name.length < 2) return { ok: false, error: "Enter a contact name." };
  if (data.company.length < 1) return { ok: false, error: "Enter a company name." };
  if (!PHONE_RE.test(data.phone)) return { ok: false, error: "Enter a valid phone number." };
  if (!EMAIL_RE.test(data.email)) return { ok: false, error: "Enter a valid email address." };
  if (!quoteServices.includes(data.serviceNeeded as (typeof quoteServices)[number])) {
    return { ok: false, error: "Select the service needed." };
  }
  if (data.equipmentDescription.length < 5) {
    return { ok: false, error: "Describe the equipment and approximate weight." };
  }
  if (data.jobsite.length < 2) return { ok: false, error: "Enter the jobsite city or ZIP." };
  if (data.timeline.length < 2) return { ok: false, error: "Enter a target timeline." };

  return { ok: true, data };
}

export function newReferenceId(): string {
  return `AR-${randomBytes(4).toString("hex").toUpperCase()}`;
}

export async function saveLead(data: LeadInput, referenceId: string): Promise<LeadRecord> {
  const rows = await sql<LeadRecord>(
    `insert into leads (
      reference_id, name, company, phone, email, service_needed,
      equipment_description, jobsite, timeline, notes, source_path
    ) values ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11)
    returning reference_id`,
    [
      referenceId,
      data.name,
      data.company,
      data.phone,
      data.email,
      data.serviceNeeded,
      data.equipmentDescription,
      data.jobsite,
      data.timeline,
      data.notes,
      data.sourcePath,
    ],
  );
  return rows[0];
}

export function leadNotifyEmail(): string {
  return process.env.LEAD_NOTIFY_EMAIL?.trim() || site.leadNotifyEmail;
}

export async function notifyLead(payload: Record<string, unknown>): Promise<void> {
  const notifyEmail = leadNotifyEmail();
  const body = { ...payload, notifyEmail };
  await Promise.allSettled([notifyWebhook(body), notifyEmailTransport(body, notifyEmail)]);
}

async function notifyWebhook(payload: Record<string, unknown>): Promise<void> {
  const url = process.env.LEAD_WEBHOOK_URL?.trim() ?? "";
  if (!url) return;
  let parsed: URL;
  try {
    parsed = new URL(url);
  } catch {
    console.error("lead webhook: invalid LEAD_WEBHOOK_URL");
    return;
  }
  if (parsed.protocol !== "https:" && parsed.protocol !== "http:") {
    console.error("lead webhook: unsupported URL protocol");
    return;
  }
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 5000);
  try {
    const response = await fetch(parsed, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(payload),
      signal: controller.signal,
    });
    if (!response.ok) {
      console.error(`lead webhook: status ${response.status}`);
    }
  } catch {
    console.error("lead webhook: request failed");
  } finally {
    clearTimeout(timer);
  }
}

async function notifyEmailTransport(
  payload: Record<string, unknown>,
  notifyEmail: string,
): Promise<void> {
  const subject = `New Abilene Rigging quote ${String(payload.referenceId ?? "")}`.trim();
  const text = formatLeadEmail(payload, notifyEmail);

  try {
    if (await sendWithResend(notifyEmail, subject, text)) return;
    await sendWithSmtp(notifyEmail, subject, text);
  } catch {
    console.error("lead email: send failed");
  }
}

async function sendWithResend(to: string, subject: string, text: string): Promise<boolean> {
  const apiKey = process.env.RESEND_API_KEY?.trim() ?? "";
  if (!apiKey) return false;
  const from = process.env.LEAD_FROM_EMAIL?.trim() || `Abilene Rigging <${to}>`;
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 5000);
  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        authorization: `Bearer ${apiKey}`,
        "content-type": "application/json",
      },
      body: JSON.stringify({ from, to: [to], subject, text }),
      signal: controller.signal,
    });
    if (!response.ok) {
      console.error(`lead email: resend status ${response.status}`);
    }
    return true;
  } catch {
    console.error("lead email: resend request failed");
    return true;
  } finally {
    clearTimeout(timer);
  }
}

async function sendWithSmtp(to: string, subject: string, text: string): Promise<void> {
  const host = process.env.SMTP_HOST?.trim() ?? "";
  if (!host) return;
  const port = Number(process.env.SMTP_PORT?.trim() || "587");
  const user = process.env.SMTP_USER?.trim() ?? "";
  const pass = process.env.SMTP_PASS?.trim() ?? "";
  const from = process.env.LEAD_FROM_EMAIL?.trim() || process.env.SMTP_FROM?.trim() || to;
  const transporter = nodemailer.createTransport({
    host,
    port: Number.isFinite(port) ? port : 587,
    secure: port === 465,
    auth: user && pass ? { user, pass } : undefined,
  });
  await transporter.sendMail({ from, to, subject, text });
}

function formatLeadEmail(payload: Record<string, unknown>, notifyEmail: string): string {
  const lines = [
    `Notify: ${notifyEmail}`,
    `Reference: ${String(payload.referenceId ?? "")}`,
    `Name: ${String(payload.name ?? "")}`,
    `Company: ${String(payload.company ?? "")}`,
    `Phone: ${String(payload.phone ?? "")}`,
    `Email: ${String(payload.email ?? "")}`,
    `Service: ${String(payload.serviceNeeded ?? "")}`,
    `Equipment: ${String(payload.equipmentDescription ?? "")}`,
    `Jobsite: ${String(payload.jobsite ?? "")}`,
    `Timeline: ${String(payload.timeline ?? "")}`,
    `Notes: ${String(payload.notes ?? "")}`,
    `Source: ${String(payload.sourcePath ?? "")}`,
  ];
  return lines.join("\n");
}
