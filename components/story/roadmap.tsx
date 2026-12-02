"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { roadmap } from "@/content/roadmap";

export function Roadmap() {
  const [active, setActive] = useState(0);
  return (
    <div className="roadmap-grid lg:grid lg:grid-cols-[minmax(0,1.05fr)_minmax(20rem,.75fr)] lg:gap-12">
      <ol className="relative space-y-2 before:absolute before:bottom-7 before:left-[1.15rem] before:top-7 before:w-px before:bg-primary/20">
        {roadmap.map((step, index) => {
          const open = active === index;
          return <li key={step.number} className="relative">
            <button type="button" onClick={() => setActive(index)} aria-expanded={open} aria-controls={`roadmap-panel-${index}`} className={`group relative z-10 flex w-full items-center gap-5 rounded-2xl p-4 text-left transition ${open ? "bg-primary text-white shadow-lg" : "hover:bg-white/70"}`}>
              <span className={`grid size-10 shrink-0 place-items-center rounded-full border text-xs font-bold ${open ? "border-accent bg-accent text-accent-foreground" : "border-primary/30 bg-background text-primary"}`}>{step.number}</span>
              <span className="flex-1 font-heading text-2xl font-semibold">{step.title}</span>
              <ChevronDown className={`size-5 transition-transform ${open ? "rotate-180" : ""}`} />
            </button>
            <div id={`roadmap-panel-${index}`} className={`overflow-hidden lg:hidden ${open ? "max-h-60" : "max-h-0"}`} aria-hidden={!open}><p className="px-16 py-4 text-sm leading-7 text-muted-foreground">{step.description}</p></div>
          </li>;
        })}
      </ol>
      <div className="sticky top-32 hidden h-fit rounded-[2rem] bg-[#193f58] p-10 text-white shadow-2xl lg:block" aria-live="polite">
        <p className="eyebrow text-accent">Proposed pathway {roadmap[active].number}</p>
        <h3 className="mt-5 font-heading text-4xl leading-tight">{roadmap[active].title}</h3>
        <p className="mt-6 text-base leading-8 text-white/72">{roadmap[active].description}</p>
        <div className="mt-9 h-1.5 overflow-hidden rounded-full bg-white/12"><span className="block h-full rounded-full bg-accent transition-all duration-500" style={{ width: `${((active + 1) / roadmap.length) * 100}%` }} /></div>
        <p className="mt-3 text-xs text-white/52">Step {active + 1} of {roadmap.length}</p>
      </div>
    </div>
  );
}
