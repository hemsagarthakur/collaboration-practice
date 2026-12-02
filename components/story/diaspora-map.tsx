export function DiasporaMap() {
  return (
    <figure className="rounded-[2rem] border border-white/15 bg-[#14384e] p-4 text-white shadow-2xl sm:p-8">
      <svg viewBox="0 0 900 500" role="img" aria-labelledby="map-title map-desc" className="h-auto w-full">
        <title id="map-title">Abstract connections between Bhutan, Nepal, and Columbus, USA</title>
        <desc id="map-desc">A symbolic map showing labeled paths between the three confirmed locations and several unlabeled arcs representing wider diaspora connection.</desc>
        <defs><linearGradient id="mapGlow" x1="0" x2="1"><stop stopColor="#d8a94e"/><stop offset="1" stopColor="#f2db9b"/></linearGradient></defs>
        <path d="M86 105c70-55 154-59 225-27 55-46 145-41 189 8 71-13 151 19 190 66 82 4 129 42 143 94-34 66-93 88-155 76-36 61-118 88-194 60-63 43-152 38-207-14-80 24-160-3-191-63-51-51-44-140 0-200Z" fill="#1d4b64" stroke="#4f7890" strokeWidth="2"/>
        <g fill="none" stroke="url(#mapGlow)" strokeLinecap="round" className="map-lines">
          <path data-map-line d="M690 210 Q580 90 446 232" strokeWidth="3"/>
          <path data-map-line d="M446 232 Q424 249 405 263" strokeWidth="3"/>
          <path data-map-line d="M690 210 Q510 380 405 263" strokeWidth="1.5" opacity=".45"/>
          <path data-map-line d="M690 210 Q390 40 192 160" strokeWidth="1.5" opacity=".28"/>
          <path data-map-line d="M446 232 Q590 332 770 330" strokeWidth="1.5" opacity=".28"/>
          <path data-map-line d="M405 263 Q255 370 126 308" strokeWidth="1.5" opacity=".28"/>
        </g>
        {[{x:690,y:210,label:"Columbus / USA",a:"end"},{x:446,y:232,label:"Bhutan",a:"start"},{x:405,y:263,label:"Nepal",a:"end"}].map((p) => <g key={p.label} data-map-label><circle cx={p.x} cy={p.y} r="9" fill="#d8a94e"/><circle cx={p.x} cy={p.y} r="18" fill="none" stroke="#d8a94e" opacity=".4"/><text x={p.x + (p.a === "start" ? 22 : -22)} y={p.y - 18} textAnchor={p.a as "start" | "end"} fill="#fff" fontSize="18" fontWeight="700">{p.label}</text></g>)}
      </svg>
      <figcaption className="mt-3 text-sm leading-6 text-white/62">An abstract illustration of connection. Only confirmed locations are labeled; additional lines are intentionally unlabeled.</figcaption>
    </figure>
  );
}
