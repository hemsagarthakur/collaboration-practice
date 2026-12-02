"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu } from "lucide-react";
import { navigation } from "@/content/site";
import { BrandMark } from "@/components/layout/brand-mark";

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const home = pathname === "/";
  const transparent = home && !scrolled;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,box-shadow] duration-500 ${
        transparent
          ? "border-transparent bg-transparent text-white"
          : "border-b border-border/80 bg-background/92 text-foreground shadow-[0_8px_35px_rgba(45,40,38,0.06)] backdrop-blur-xl"
      }`}
    >
      <nav className="mx-auto flex h-[78px] max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12" aria-label="Primary navigation">
        <BrandMark inverted={transparent} />

        <div className="hidden items-center gap-7 xl:flex">
          {navigation.slice(0, -1).map((item) => {
            const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
            return (
              <a
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`relative py-2 text-sm font-medium transition-colors after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-left after:scale-x-0 after:bg-current after:transition-transform hover:after:scale-x-100 ${
                  active ? "after:scale-x-100" : transparent ? "text-white/78 hover:text-white" : "text-foreground/70 hover:text-foreground"
                }`}
              >
                {item.label}
              </a>
            );
          })}
          <a
            href="/contact"
            className={`text-sm font-medium ${transparent ? "text-white/78 hover:text-white" : "text-foreground/70 hover:text-foreground"}`}
          >
            Contact
          </a>
          <a href="/get-involved" className={`rounded-full px-5 py-2.5 text-sm font-semibold transition-transform hover:-translate-y-0.5 ${transparent ? "bg-white text-foreground" : "bg-primary text-primary-foreground"}`}>
            Get Involved
          </a>
        </div>

        <details className="group xl:hidden" suppressHydrationWarning>
          <summary className={`grid size-11 cursor-pointer list-none place-items-center rounded-full border [&::-webkit-details-marker]:hidden ${transparent ? "border-white/35 bg-black/10 text-white" : "border-border bg-card"}`} aria-label="Open navigation menu">
            <Menu className="size-5" />
          </summary>
          <div className="fixed inset-0 top-[78px] bg-[#102d40]/55" aria-hidden="true" />
          <div className="fixed inset-y-0 left-auto right-0 top-[78px] w-[min(88vw,420px)] border-l border-border bg-background text-foreground shadow-2xl">
            <div className="border-b border-border px-6 py-6"><p className="font-heading text-2xl font-semibold">Peace Initiative Bhutan</p><p className="mt-1 text-sm text-muted-foreground">Navigate the PIB website.</p></div>
            <nav aria-label="Mobile navigation" className="flex flex-col px-6 py-6">
            {navigation.map((item, index) => (
              <a key={item.href} href={item.href} className="flex items-center justify-between border-b border-border py-4 text-lg font-medium">
                <span>{item.label}</span>
                <span className="text-xs text-muted-foreground">0{index + 1}</span>
              </a>
            ))}
            <a href="/get-involved" className="mt-8 rounded-full bg-primary px-5 py-3 text-center font-semibold text-primary-foreground">Get Involved</a>
            </nav>
          </div>
        </details>
      </nav>
    </header>
  );
}

