"use client";

import { useState } from "react";
import type { ReactNode } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, Info } from "lucide-react";
import {
  contactSchema,
  interestSchema,
  type ContactValues,
  type InterestValues,
} from "@/lib/form-schemas";
import { inquiryCategories } from "@/content/site";

const fieldClass = "mt-2 w-full rounded-xl border border-border bg-white px-4 py-3 text-sm text-foreground shadow-sm outline-none transition focus:border-primary focus:ring-4 focus:ring-primary/10";

function DemoNotice() {
  return (
    <div className="flex gap-3 rounded-xl border border-primary/20 bg-primary/[0.06] p-4 text-sm leading-6 text-foreground/75">
      <Info className="mt-0.5 size-4 shrink-0 text-primary" />
      <p><strong className="text-foreground">Frontend demonstration only.</strong> Nothing entered here is sent or stored.</p>
    </div>
  );
}

export function ContactForm({ compact = false }: { compact?: boolean }) {
  const [status, setStatus] = useState("");
  const { clearErrors, setError, formState: { errors } } = useForm<ContactValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: { name: "", email: "", category: "", message: "" },
  });

  const onSubmit = () => {
    const form = document.querySelector<HTMLFormElement>('form[data-demo-form="contact"]');
    clearErrors();
    const parsed = contactSchema.safeParse({
      name: fieldValue("contact-name"), email: fieldValue("contact-email"),
      category: fieldValue("contact-category"), message: fieldValue("contact-message"),
    });
    if (!parsed.success) {
      for (const issue of parsed.error.issues) setError(issue.path[0] as keyof ContactValues, { message: issue.message });
      return;
    }
    form?.reset();
    setStatus("This is a demo. Contact delivery will be available in the live version; nothing was sent or stored.");
  };

  return (
    <form onSubmit={(event) => event.preventDefault()} noValidate data-demo-form="contact" className="space-y-5">
      <DemoNotice />
      <div className={compact ? "grid gap-5" : "grid gap-5 sm:grid-cols-2"}>
        <Field label="Your name" id="contact-name" error={errors.name?.message}>
          <input id="contact-name" name="name" autoComplete="name" aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? "contact-name-error" : undefined} className={fieldClass} />
        </Field>
        <Field label="Email address" id="contact-email" error={errors.email?.message}>
          <input id="contact-email" name="email" type="email" autoComplete="email" aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? "contact-email-error" : undefined} className={fieldClass} />
        </Field>
      </div>
      <Field label="Reason for reaching out" id="contact-category" error={errors.category?.message}>
        <select id="contact-category" name="category" aria-invalid={Boolean(errors.category)} aria-describedby={errors.category ? "contact-category-error" : undefined} className={fieldClass}>
          <option value="">Choose a category</option>
          {inquiryCategories.map((category) => <option value={category} key={category}>{category}</option>)}
        </select>
      </Field>
      <Field label="Message" id="contact-message" error={errors.message?.message}>
        <textarea id="contact-message" name="message" rows={compact ? 4 : 6} aria-invalid={Boolean(errors.message)} aria-describedby={errors.message ? "contact-message-error" : undefined} className={fieldClass} />
      </Field>
      <button type="button" onClick={onSubmit} className="inline-flex min-h-12 items-center justify-center rounded-full bg-primary px-7 py-3 text-sm font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5">Preview message flow</button>
      <p aria-live="polite" className="flex min-h-6 items-start gap-2 text-sm leading-6 text-primary">{status && <><CheckCircle2 className="mt-0.5 size-4 shrink-0" />{status}</>}</p>
    </form>
  );
}

export function InterestForm({ interest }: { interest: string }) {
  const fieldPrefix = interest.toLowerCase().replace(/[^a-z0-9]+/g, "-");
  const [status, setStatus] = useState("");
  const { clearErrors, setError, formState: { errors } } = useForm<InterestValues>({
    resolver: zodResolver(interestSchema),
    defaultValues: { name: "", email: "", message: "" },
  });

  const onSubmit = () => {
    const form = document.querySelector<HTMLFormElement>(`form[data-demo-form="${interest.toLowerCase()}"]`);
    clearErrors();
    const parsed = interestSchema.safeParse({ name: fieldValue(`${fieldPrefix}-name`), email: fieldValue(`${fieldPrefix}-email`), message: fieldValue(`${fieldPrefix}-message`) });
    if (!parsed.success) {
      for (const issue of parsed.error.issues) setError(issue.path[0] as keyof InterestValues, { message: issue.message });
      return;
    }
    form?.reset();
    setStatus(`This is a demo. ${interest} registration will be available in the live version; nothing was sent or stored.`);
  };

  return (
    <form onSubmit={(event) => event.preventDefault()} noValidate data-demo-form={interest.toLowerCase()} className="space-y-4">
      <DemoNotice />
      <Field label="Your name" id={`${fieldPrefix}-name`} error={errors.name?.message}>
        <input id={`${fieldPrefix}-name`} name="name" autoComplete="name" className={fieldClass} aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? `${fieldPrefix}-name-error` : undefined} />
      </Field>
      <Field label="Email address" id={`${fieldPrefix}-email`} error={errors.email?.message}>
        <input id={`${fieldPrefix}-email`} name="email" autoComplete="email" type="email" className={fieldClass} aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? `${fieldPrefix}-email-error` : undefined} />
      </Field>
      <Field label="What would you like us to know?" id={`${fieldPrefix}-message`} error={errors.message?.message}>
        <textarea id={`${fieldPrefix}-message`} name="message" rows={4} className={fieldClass} aria-invalid={Boolean(errors.message)} aria-describedby={errors.message ? `${fieldPrefix}-message-error` : undefined} />
      </Field>
      <button type="button" onClick={onSubmit} className="rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground">Preview {interest.toLowerCase()} flow</button>
      <p aria-live="polite" className="min-h-6 text-sm leading-6 text-primary">{status}</p>
    </form>
  );
}

function Field({ label, id, error, children }: { label: string; id: string; error?: string; children: ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="text-sm font-semibold text-foreground">{label}</label>
      {children}
      {error && <p id={`${id}-error`} className="mt-2 text-sm text-destructive">{error}</p>}
    </div>
  );
}

function fieldValue(id: string) { return (document.getElementById(id) as HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement | null)?.value ?? ""; }

