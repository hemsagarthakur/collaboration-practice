/* eslint-disable @next/next/no-html-link-for-pages -- Vinext's client Link runtime currently cancels navigation in production. */
import Image from "next/image";

export function BrandMark({ inverted = false }: { inverted?: boolean }) {
  return (
    <a
      href="/"
      className={`group inline-flex items-center gap-3 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
        inverted ? "text-white" : "text-foreground"
      }`}
      aria-label="Peace Initiative Bhutan — home"
    >
      <span
        aria-hidden="true"
        className={`relative size-11 shrink-0 overflow-hidden rounded-full bg-white shadow-sm ring-1 transition-transform duration-500 group-hover:scale-105 ${
          inverted ? "ring-white/45" : "ring-primary/15"
        }`}
      >
        <Image src="/brand/pib-logo.webp" alt="" width={96} height={96} sizes="44px" className="size-full object-contain" />
      </span>
      <span className="leading-tight">
        <span className="block font-heading text-[1.08rem] font-semibold tracking-tight">Peace Initiative</span>
        <span className={`block text-[0.58rem] font-semibold uppercase tracking-[0.28em] ${inverted ? "text-white/65" : "text-muted-foreground"}`}>
          Bhutan
        </span>
      </span>
    </a>
  );
}

