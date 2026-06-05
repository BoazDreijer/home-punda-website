"use client";
import { useId, useState } from "react";
import { floors } from "@/data/residences";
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
        if (pending) return;
        setPending(true);
        // TODO: replace with real submission
        await new Promise((r) => setTimeout(r, 700));
        setPending(false);
        setSubmitted(true);
      }}
      className="grid gap-5"
      aria-label="Register interest"
      noValidate={false}
    >
      <div className="grid md:grid-cols-2 gap-5">
        <Field label="Full name" name="name" autoComplete="name" required />
        <Field
          label="Email"
          type="email"
          name="email"
          autoComplete="email"
          inputMode="email"
          spellCheck={false}
          required
        />
      </div>
      <div className="grid md:grid-cols-2 gap-5">
        <Field
          label="Phone"
          type="tel"
          name="phone"
          autoComplete="tel"
          inputMode="tel"
          spellCheck={false}
        />
        <SelectField label="Floor / residence of interest" name="unit" defaultValue={defaultUnit}>
          <option value="">Any floor</option>
          {floors.map((f) => (
            <optgroup key={f.slug} label={`Floor ${f.number} · ${f.label}`}>
              <option value={`${f.slug}-a`}>{f.units[0].name} — 150 m²</option>
              <option value={`${f.slug}-b`}>{f.units[1].name} — 150 m²</option>
              <option value={`${f.slug}-full`}>{f.fullFloor.name} — 300 m²</option>
            </optgroup>
          ))}
        </SelectField>
      </div>
      <TextArea
        label="Message"
        name="message"
        rows={4}
        placeholder="A little about you and what you’re looking for…"
      />
      <div className="flex items-center gap-4 pt-2">
        <Button type="submit" variant="primary" disabled={pending} ariaBusy={pending}>
          {pending ? "Sending…" : "Send inquiry"}
        </Button>
        <p className="text-xs text-mist max-w-prose2">
          By submitting, you agree to be contacted about Home Punda. We never share your details.
        </p>
      </div>
      <p
        role="status"
        aria-live="polite"
        className={submitted ? "mt-2 text-sm text-forestDeep" : "sr-only"}
      >
        {submitted ? "Thank you — we’ll be in touch shortly." : ""}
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
  inputMode,
  spellCheck
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  autoComplete?: string;
  inputMode?: "text" | "email" | "tel" | "url" | "numeric" | "decimal" | "search" | "none";
  spellCheck?: boolean;
}) {
  const id = useId();
  return (
    <div>
      <label htmlFor={id} className="eyebrow block mb-2">
        {label}{required && " *"}
      </label>
      <input
        id={id}
        type={type}
        name={name}
        required={required}
        autoComplete={autoComplete}
        inputMode={inputMode}
        spellCheck={spellCheck}
        className="w-full bg-transparent border-b border-ink/25 py-3 transition-colors duration-200 outline-none focus:border-ink focus:border-b-2 focus-visible:border-forestDeep"
      />
    </div>
  );
}

function SelectField({
  label,
  name,
  children,
  defaultValue
}: {
  label: string;
  name: string;
  children: React.ReactNode;
  defaultValue?: string;
}) {
  const id = useId();
  return (
    <div>
      <label htmlFor={id} className="eyebrow block mb-2">{label}</label>
      <select
        id={id}
        name={name}
        defaultValue={defaultValue}
        autoComplete="off"
        style={{ backgroundColor: "#FBF7EE", color: "#1F1A14" }}
        className="w-full border-b border-ink/25 py-3 transition-colors duration-200 outline-none focus:border-ink focus:border-b-2 focus-visible:border-forestDeep"
      >
        {children}
      </select>
    </div>
  );
}

function TextArea({
  label,
  name,
  rows = 4,
  placeholder
}: {
  label: string;
  name: string;
  rows?: number;
  placeholder?: string;
}) {
  const id = useId();
  return (
    <div>
      <label htmlFor={id} className="eyebrow block mb-2">{label}</label>
      <textarea
        id={id}
        name={name}
        rows={rows}
        placeholder={placeholder}
        className="w-full bg-transparent border-b border-ink/25 py-3 transition-colors duration-200 outline-none resize-none focus:border-ink focus:border-b-2 focus-visible:border-forestDeep"
      />
    </div>
  );
}
