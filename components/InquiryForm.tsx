"use client";
import { useState } from "react";
import { residences } from "@/data/residences";
import { Button } from "./Button";

/**
 * TODO: wire this form to a real handler.
 * Suggested options:
 *   - Formspree:     action="https://formspree.io/f/XXXX"
 *   - Email service: SendGrid / Resend via /app/api/inquiry/route.ts
 *   - CRM:           HubSpot / Pipedrive form endpoint
 *
 * Currently this is a no-op that simulates submission and shows a thank-you state.
 */
export function InquiryForm({ defaultUnit }: { defaultUnit?: string }) {
  const [submitted, setSubmitted] = useState(false);
  const [pending, setPending] = useState(false);

  return (
    <form
      onSubmit={async (e) => {
        e.preventDefault();
        setPending(true);
        // TODO: replace with real submission
        await new Promise((r) => setTimeout(r, 700));
        setPending(false);
        setSubmitted(true);
      }}
      className="grid gap-5"
      aria-label="Register interest"
    >
      <div className="grid md:grid-cols-2 gap-5">
        <Field label="Full name" name="name" required />
        <Field label="Email" type="email" name="email" required />
      </div>
      <div className="grid md:grid-cols-2 gap-5">
        <Field label="Phone" name="phone" />
        <SelectField label="Unit of interest" name="unit" defaultValue={defaultUnit}>
          <option value="">Any residence</option>
          {residences.map((r) => (
            <option key={r.slug} value={r.slug}>{r.name}</option>
          ))}
        </SelectField>
      </div>
      <TextArea label="Message" name="message" rows={4} placeholder="A little about you and what you're looking for…" />
      <div className="flex items-center gap-4 pt-2">
        <Button type="submit" variant="primary">
          {pending ? "Sending…" : "Send inquiry"}
        </Button>
        <p className="text-xs text-mist max-w-prose2">
          By submitting, you agree to be contacted about {`Home Punda`}. We never share your details.
        </p>
      </div>
      {submitted && (
        <p role="status" className="mt-2 text-sm text-tealDeep">
          Thank you — we'll be in touch shortly.
        </p>
      )}
    </form>
  );
}

function Field({ label, name, type = "text", required }: { label: string; name: string; type?: string; required?: boolean }) {
  return (
    <label className="block">
      <span className="eyebrow block mb-2">{label}{required && " *"}</span>
      <input
        type={type}
        name={name}
        required={required}
        className="w-full bg-transparent border-b border-ink/25 py-3 focus:border-ink outline-none transition-colors"
      />
    </label>
  );
}

function SelectField({ label, name, children, defaultValue }: { label: string; name: string; children: React.ReactNode; defaultValue?: string }) {
  return (
    <label className="block">
      <span className="eyebrow block mb-2">{label}</span>
      <select
        name={name}
        defaultValue={defaultValue}
        className="w-full bg-transparent border-b border-ink/25 py-3 focus:border-ink outline-none"
      >
        {children}
      </select>
    </label>
  );
}

function TextArea({ label, name, rows = 4, placeholder }: { label: string; name: string; rows?: number; placeholder?: string }) {
  return (
    <label className="block">
      <span className="eyebrow block mb-2">{label}</span>
      <textarea
        name={name}
        rows={rows}
        placeholder={placeholder}
        className="w-full bg-transparent border-b border-ink/25 py-3 focus:border-ink outline-none transition-colors resize-none"
      />
    </label>
  );
}
