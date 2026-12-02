import type { ReactNode } from "react";

export function PageHero({ eyebrow, title, description, children }: { eyebrow: string; title: ReactNode; description: string; children?: ReactNode }) {
  return (
    <section className="relative overflow-hidden border-b border-border bg-[radial-gradient(circle_at_80%_10%,rgba(62,117,147,.15),transparent_34%),radial-gradient(circle_at_18%_90%,rgba(214,166,74,.07),transparent_28%),linear-gradient(180deg,#f9f8f3,#f1f4f5)] pt-36 pb-20 sm:pt-44 sm:pb-28">
      <div aria-hidden="true" className="absolute -right-28 top-12 size-80 rounded-full border border-accent/15" />
      <div aria-hidden="true" className="absolute -right-8 top-36 size-48 rounded-full border border-primary/12" />
      <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <p className="eyebrow text-primary">{eyebrow}</p>
        <h1 className="mt-5 max-w-5xl font-heading text-5xl font-semibold leading-[0.98] tracking-[-0.035em] text-balance sm:text-7xl lg:text-[6.5rem]">{title}</h1>
        <div className="mt-8 grid gap-6 md:grid-cols-[1fr_1fr] md:items-end">
          <p className="max-w-2xl text-lg leading-8 text-muted-foreground sm:text-xl">{description}</p>
          {children && <div className="md:justify-self-end">{children}</div>}
        </div>
      </div>
    </section>
  );
}

