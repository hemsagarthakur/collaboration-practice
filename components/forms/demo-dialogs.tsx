"use client";

import { CreditCard, HeartHandshake } from "lucide-react";
import { InterestForm } from "@/components/forms/demo-form";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

export function InterestDialog({ interest, label, className = "" }: { interest: string; label: string; className?: string }) {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <button className={`inline-flex min-h-11 items-center justify-center rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5 ${className}`}>{label}</button>
      </DialogTrigger>
      <DialogContent className="max-h-[90vh] overflow-y-auto border-border bg-background sm:max-w-xl">
        <DialogHeader>
          <HeartHandshake className="mb-2 size-8 text-primary" />
          <DialogTitle className="font-heading text-3xl">{interest} interest</DialogTitle>
          <DialogDescription className="text-base leading-7">Preview how a future {interest.toLowerCase()} inquiry could work.</DialogDescription>
        </DialogHeader>
        <InterestForm interest={interest} />
      </DialogContent>
    </Dialog>
  );
}

export function DonationDialog({ label = "Preview donation flow", className = "" }: { label?: string; className?: string }) {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <button className={`inline-flex min-h-11 items-center justify-center rounded-full bg-accent px-6 py-3 text-sm font-semibold text-accent-foreground transition-transform hover:-translate-y-0.5 ${className}`}>{label}</button>
      </DialogTrigger>
      <DialogContent className="border-border bg-background sm:max-w-lg">
        <DialogHeader>
          <CreditCard className="mb-2 size-8 text-primary" />
          <DialogTitle className="font-heading text-3xl">Donation demonstration</DialogTitle>
          <DialogDescription className="pt-3 text-base leading-7 text-muted-foreground">
            This is a frontend demonstration. No payment will be processed, and this website will never ask for card, bank, or PayPal credentials.
          </DialogDescription>
        </DialogHeader>
        <div className="rounded-xl border border-accent/30 bg-accent/10 p-4 text-sm leading-6">
          A live version would connect to an organization-owned payment provider, issue a receipt, and clearly identify whether support is a donation or membership payment.
        </div>
      </DialogContent>
    </Dialog>
  );
}

