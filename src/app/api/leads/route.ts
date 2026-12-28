import { NextResponse } from "next/server";
import { newReferenceId, notifyLead, parseLead, saveLead } from "@/lib/leads";
import { allowRequest, clientKey } from "@/lib/rate-limit";

export const runtime = "nodejs";

export async function POST(request: Request) {
  const length = Number(request.headers.get("content-length") ?? "0");
  if (length > 32_000) {
    return NextResponse.json({ error: "Request is too large." }, { status: 413 });
  }
  if (!allowRequest(clientKey(request))) {
    return NextResponse.json(
      { error: "Too many quote requests from this connection. Call the number on this page or try again later." },
      { status: 429 },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Submit the quote form as JSON." }, { status: 400 });
  }

  const parsed = parseLead(body);
  if (!parsed.ok) {
    return NextResponse.json({ error: parsed.error }, { status: 400 });
  }

  const referenceId = newReferenceId();
  try {
    await saveLead(parsed.data, referenceId);
  } catch (error) {
    console.error("lead save failed", error instanceof Error ? error.message : "unknown");
    return NextResponse.json(
      { error: "The quote desk could not store this request. Call the number on this page." },
      { status: 500 },
    );
  }

  try {
    await notifyLead({
      referenceId,
      name: parsed.data.name,
      company: parsed.data.company,
      phone: parsed.data.phone,
      email: parsed.data.email,
      serviceNeeded: parsed.data.serviceNeeded,
      equipmentDescription: parsed.data.equipmentDescription,
      jobsite: parsed.data.jobsite,
      timeline: parsed.data.timeline,
      notes: parsed.data.notes,
      sourcePath: parsed.data.sourcePath,
    });
  } catch (error) {
    console.error("lead notify failed", error instanceof Error ? error.message : "unknown");
  }

  return NextResponse.json({ ok: true, referenceId });
}
