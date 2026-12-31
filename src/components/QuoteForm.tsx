"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { quoteServices, site } from "@/lib/site";

type Props = {
  sourcePath: string;
  defaultService?: string;
  compact?: boolean;
};

const timelines = [
  "Emergency / this week",
  "2–4 weeks",
  "1–3 months",
  "Planning / budget only",
];

export function QuoteForm({ sourcePath, defaultService, compact = false }: Props) {
  const [status, setStatus] = useState<"idle" | "submitting" | "done" | "error">("idle");
  const [error, setError] = useState("");
  const [referenceId, setReferenceId] = useState("");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("submitting");
    setError("");
    const form = event.currentTarget;
    const data = new FormData(form);
    const payload = {
      name: String(data.get("name") ?? ""),
      company: String(data.get("company") ?? ""),
      phone: String(data.get("phone") ?? ""),
      email: String(data.get("email") ?? ""),
      serviceNeeded: String(data.get("serviceNeeded") ?? ""),
      equipmentDescription: String(data.get("equipmentDescription") ?? ""),
      jobsite: String(data.get("jobsite") ?? ""),
      timeline: String(data.get("timeline") ?? ""),
      notes: String(data.get("notes") ?? ""),
      website: String(data.get("website") ?? ""),
      sourcePath,
    };

    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = (await response.json()) as { ok?: boolean; referenceId?: string; error?: string };
      if (!response.ok || !result.referenceId) {
        setStatus("error");
        setError(result.error || "The quote request could not be sent.");
        return;
      }
      setReferenceId(result.referenceId);
      setStatus("done");
      form.reset();
    } catch {
      setStatus("error");
      setError("The quote request could not be sent. Call the number on this page.");
    }
  }

  if (status === "done") {
    return (
      <div className="rounded-sm border border-amber/40 bg-steel p-6 text-paper" role="status">
        <p className="font-display text-sm tracking-[0.18em] text-amber uppercase">Quote request received</p>
        <h2 className="mt-2 font-display text-3xl text-white">Reference {referenceId}</h2>
        <p className="mt-3 text-sm leading-6 text-paper/80">
          Keep this reference ID. A coordinator will review the equipment, jobsite, and timeline and follow up
          with a written scope. For a faster conversation, call{" "}
          <a className="text-amber underline" href={site.phoneTel}>
            {site.phoneDisplay}
          </a>
          .
        </p>
        <button
          type="button"
          className="mt-5 inline-flex h-11 items-center bg-amber px-4 font-display text-sm tracking-wide text-ink uppercase"
          onClick={() => {
            setStatus("idle");
            setReferenceId("");
          }}
        >
          Send another request
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="rounded-sm border border-white/10 bg-steel p-5 text-paper shadow-xl">
      <p className="font-display text-sm tracking-[0.18em] text-amber uppercase">Request a written quote</p>
      <h2 className="mt-1 font-display text-2xl text-white">Tell us the machine and the site</h2>
      <div className={`mt-4 grid gap-3 ${compact ? "" : "sm:grid-cols-2"}`}>
        <Field label="Name" name="name" required autoComplete="name" />
        <Field label="Company" name="company" required autoComplete="organization" />
        <Field label="Phone" name="phone" required autoComplete="tel" />
        <Field label="Email" name="email" type="email" required autoComplete="email" />
        <label className="block text-sm">
          <span className="mb-1 block text-paper/80">Service needed</span>
          <select
            name="serviceNeeded"
            required
            defaultValue={defaultService ?? ""}
            className="h-11 w-full border border-white/15 bg-ink px-3 text-white"
          >
            <option value="" disabled>
              Select a service
            </option>
            {quoteServices.map((service) => (
              <option key={service} value={service}>
                {service}
              </option>
            ))}
          </select>
        </label>
        <label className="block text-sm">
          <span className="mb-1 block text-paper/80">Target timeline</span>
          <select name="timeline" required defaultValue="" className="h-11 w-full border border-white/15 bg-ink px-3 text-white">
            <option value="" disabled>
              Select a timeline
            </option>
            {timelines.map((timeline) => (
              <option key={timeline} value={timeline}>
                {timeline}
              </option>
            ))}
          </select>
        </label>
        <label className={`block text-sm ${compact ? "" : "sm:col-span-2"}`}>
          <span className="mb-1 block text-paper/80">Equipment description and approx. weight</span>
          <textarea
            name="equipmentDescription"
            required
            rows={compact ? 3 : 4}
            className="w-full border border-white/15 bg-ink px-3 py-2 text-white"
            placeholder="Example: 18,000 lb CNC machining center, 12 ft long, needs unload and set"
          />
        </label>
        <label className={`block text-sm ${compact ? "" : "sm:col-span-2"}`}>
          <span className="mb-1 block text-paper/80">Jobsite city / ZIP</span>
          <input
            name="jobsite"
            required
            className="h-11 w-full border border-white/15 bg-ink px-3 text-white"
          />
        </label>
        <label className={`block text-sm ${compact ? "" : "sm:col-span-2"}`}>
          <span className="mb-1 block text-paper/80">Project notes</span>
          <textarea
            name="notes"
            rows={3}
            className="w-full border border-white/15 bg-ink px-3 py-2 text-white"
            placeholder="Door widths, crane access, photos available, disconnect needs"
          />
        </label>
        <div className="hidden" aria-hidden="true">
          <label>
            Website
            <input name="website" tabIndex={-1} autoComplete="off" />
          </label>
        </div>
      </div>
      {status === "error" ? <p className="mt-3 text-sm text-amber">{error}</p> : null}
      <button
        type="submit"
        disabled={status === "submitting"}
        className="mt-4 inline-flex h-12 w-full items-center justify-center bg-amber font-display text-base tracking-wide text-ink uppercase disabled:opacity-70"
      >
        {status === "submitting" ? "Sending request…" : "Get a rigging quote"}
      </button>
      <p className="mt-3 text-xs leading-5 text-paper/60">
        By submitting, you agree we may share your request with a local partner who will contact you about
        your quote. No account is created. See the{" "}
        <Link href="/privacy" className="text-amber underline">
          privacy policy
        </Link>
        .
      </p>
    </form>
  );
}

function Field({
  label,
  name,
  type = "text",
  required,
  autoComplete,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  autoComplete?: string;
}) {
  return (
    <label className="block text-sm">
      <span className="mb-1 block text-paper/80">{label}</span>
      <input
        name={name}
        type={type}
        required={required}
        autoComplete={autoComplete}
        className="h-11 w-full border border-white/15 bg-ink px-3 text-white"
      />
    </label>
  );
}
