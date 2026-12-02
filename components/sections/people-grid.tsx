"use client";

import type { Person } from "@/content/people";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

export function PeopleGrid({ people }: { people: Person[] }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {people.map((person) => (
        <Dialog key={`${person.name}-${person.role}`}>
          <article className="group rounded-[1.5rem] border border-border bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_60px_rgba(45,40,38,.08)]">
            <div className="flex items-start justify-between gap-4">
              <div className="grid size-16 shrink-0 place-items-center rounded-full bg-primary/9 font-heading text-xl font-semibold text-primary ring-1 ring-primary/15">{person.initials}</div>
              <span className="text-xs uppercase tracking-[0.18em] text-muted-foreground">PIB</span>
            </div>
            <h3 className="mt-6 font-heading text-2xl font-semibold">{person.name}</h3>
            <p className="mt-1 text-sm font-semibold text-primary">{person.role}</p>
            <p className="mt-4 line-clamp-3 text-sm leading-6 text-muted-foreground">{person.summary}</p>
            <DialogTrigger asChild>
              <button className="mt-6 text-sm font-semibold underline decoration-accent decoration-2 underline-offset-4">Read biography</button>
            </DialogTrigger>
          </article>
          <DialogContent className="border-border bg-background sm:max-w-xl">
            <DialogHeader>
              <div className="mb-3 grid size-16 place-items-center rounded-full bg-primary/10 font-heading text-xl font-semibold text-primary">{person.initials}</div>
              <DialogTitle className="font-heading text-3xl">{person.name}</DialogTitle>
              <p className="font-semibold text-primary">{person.role}</p>
              <DialogDescription className="pt-4 text-base leading-7 text-muted-foreground">{person.summary}</DialogDescription>
            </DialogHeader>
          </DialogContent>
        </Dialog>
      ))}
    </div>
  );
}

