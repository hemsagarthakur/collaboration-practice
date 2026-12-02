"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowRight } from "lucide-react";
import { newsletterSchema, type NewsletterValues } from "@/lib/form-schemas";

export function NewsletterForm() {
  const [message, setMessage] = useState("");
  const { clearErrors, setError, formState: { errors } } = useForm<NewsletterValues>({
    resolver: zodResolver(newsletterSchema),
    defaultValues: { email: "" },
  });

  const onSubmit = () => {
    const form = document.querySelector<HTMLFormElement>('form[data-demo-form="newsletter"]');
    clearErrors();
    const field = document.getElementById("newsletter-email") as HTMLInputElement | null;
    const parsed = newsletterSchema.safeParse({ email: field?.value ?? "" });
    if (!parsed.success) { setError("email", { message: parsed.error.issues[0]?.message }); return; }
    form?.reset();
    setMessage("This is a demo. Newsletter signup will be available in the live version; nothing was sent or stored.");
  };

  return (
    <form onSubmit={(event) => event.preventDefault()} noValidate data-demo-form="newsletter" className="space-y-3">
      <p className="text-xs leading-relaxed text-white/62">Frontend demonstration only. Nothing entered here is sent or stored.</p>
      <label htmlFor="newsletter-email" className="sr-only">Email address</label>
      <div className="flex rounded-full border border-white/20 bg-white/7 p-1.5 focus-within:border-accent">
        <input
          id="newsletter-email"
          type="email"
          placeholder="Email address"
          className="min-w-0 flex-1 bg-transparent px-4 py-2 text-sm text-white outline-none placeholder:text-white/45"
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? "newsletter-error" : undefined}
          name="email"
        />
        <button type="button" onClick={onSubmit} className="grid size-10 place-items-center rounded-full bg-accent text-accent-foreground transition-transform hover:scale-105" aria-label="Join newsletter demo">
          <ArrowRight className="size-4" />
        </button>
      </div>
      {errors.email && <p id="newsletter-error" className="text-xs text-red-200">{errors.email.message}</p>}
      <p className="text-xs leading-relaxed text-white/75" aria-live="polite">{message}</p>
    </form>
  );
}

