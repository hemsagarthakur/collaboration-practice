"use client";

import { useEffect, useState } from "react";
import { storyChapters } from "@/content/story";

export function ScrollStory({ children }: { children: React.ReactNode }) {
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let context: { revert: () => void } | undefined;
    let cancelled = false;
    void Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(([gsapModule, triggerModule]) => {
      if (cancelled) return;
      const gsap = gsapModule.default;
      const ScrollTrigger = triggerModule.ScrollTrigger;
      gsap.registerPlugin(ScrollTrigger);
      context = gsap.context(() => {
        gsap.utils.toArray<HTMLElement>("[data-story-chapter]").forEach((section, index) => {
          ScrollTrigger.create({ trigger: section, start: "top 55%", end: "bottom 45%", onEnter: () => setActive(index), onEnterBack: () => setActive(index) });
          const reveal = section.querySelectorAll("[data-reveal]");
          if (reveal.length) gsap.from(reveal, { y: 34, opacity: .25, duration: .9, stagger: .1, ease: "power2.out", scrollTrigger: { trigger: section, start: "top 75%", once: true } });
        });
        gsap.fromTo("[data-hero-media]", { scale: 1.04 }, { scale: 1.09, ease: "none", scrollTrigger: { trigger: "#land", start: "top top", end: "bottom top", scrub: .6 } });
        document.querySelectorAll<SVGPathElement>("[data-map-line]").forEach((line) => { const length = line.getTotalLength(); gsap.fromTo(line, { strokeDasharray: length, strokeDashoffset: length }, { strokeDashoffset: 0, duration: 1.4, ease: "power1.inOut", scrollTrigger: { trigger: line.closest("figure"), start: "top 70%", once: true } }); });
      });
    });
    return () => { cancelled = true; context?.revert(); };
  }, []);

  return <div>{children}<nav aria-label="Homepage story progress" className="fixed bottom-7 left-1/2 z-40 hidden -translate-x-1/2 items-center gap-1 rounded-full border border-white/15 bg-[#162f42]/90 p-1.5 text-white shadow-xl backdrop-blur-lg lg:flex">{storyChapters.map((chapter, index) => <a key={chapter.id} href={`#${chapter.id}`} aria-current={active === index ? "step" : undefined} className={`grid size-8 place-items-center rounded-full text-[10px] font-bold transition ${active === index ? "bg-accent text-accent-foreground" : "text-white/55 hover:bg-white/10 hover:text-white"}`}><span className="sr-only">{chapter.label}, chapter </span>{chapter.number}</a>)}</nav></div>;
}
