import Image from "next/image";
import { ArrowDown, ArrowRight, Quote } from "lucide-react";
import { ScrollStory } from "@/components/story/scroll-story";
import { HeroBackgroundVideo } from "@/components/story/hero-background-video";
import { DiasporaMap } from "@/components/story/diaspora-map";
import { Roadmap } from "@/components/story/roadmap";
import { historyMoments } from "@/content/story";
import { values } from "@/content/site";

function ChapterLabel({ number, children, light = false }: { number: string; children: React.ReactNode; light?: boolean }) {
  return <p className={`eyebrow flex items-center gap-3 ${light ? "text-[#e5c67f]" : "text-primary"}`}><span className={`h-px w-8 ${light ? "bg-[#e5c67f]" : "bg-primary"}`} />Chapter {number} · {children}</p>;
}

export default function HomePage() {
  return <main id="main-content">
    <ScrollStory>
      <section id="land" data-story-chapter className="relative flex min-h-[100svh] items-end overflow-hidden bg-[#102d40] text-white">
        <div data-hero-media className="absolute inset-0">
          <Image src="/images/landscape/hero-taktsang.webp" alt="Taktsang Monastery on a forested mountain cliff in Bhutan" fill priority sizes="100vw" className="object-cover object-center" />
          <HeroBackgroundVideo />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-[#0d2535]/92 via-[#16394e]/54 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#102e42]/90 via-transparent to-black/20" />
        <div className="site-shell relative z-10 pb-16 pt-36 sm:pb-24 lg:pb-28">
          <ChapterLabel number="01" light>The Land of Happiness</ChapterLabel>
          <h1 data-reveal className="mt-7 max-w-5xl text-balance font-heading text-[clamp(4rem,9vw,8.6rem)] font-semibold leading-[.82] tracking-[-.045em]">Building Bridges.<br/><span className="text-[#e5c67f]">Inspiring Peace.</span></h1>
          <div className="mt-8 flex max-w-3xl flex-col gap-7 border-l border-white/30 pl-6 sm:flex-row sm:items-end sm:justify-between">
            <p data-reveal className="max-w-2xl text-base leading-8 text-white/78 sm:text-lg">Peace Initiative Bhutan nurtures trust, dialogue, reconciliation, and dignity—grounded in compassion and non-violence.</p>
            <a href="#history" className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-white">Begin the story <ArrowDown className="size-4" /></a>
          </div>
        </div>
        <p className="absolute bottom-3 right-4 z-20 max-w-[18rem] text-right text-[9px] leading-4 text-white/55 sm:bottom-5 sm:right-6 sm:text-[10px]">
          Festival footage: <a className="underline decoration-white/25 underline-offset-2 hover:text-white" href="https://commons.wikimedia.org/wiki/File:Ethnic_Festival_in_Paro_(Bhutan)_3.webm" target="_blank" rel="noreferrer">Viktor Pinchuk / CC BY 4.0</a>. Cropped, shortened, muted, and compressed.
        </p>
      </section>

      <section id="history" data-story-chapter className="paper-grain bg-background content-section">
        <div className="site-shell">
          <div className="grid items-start gap-12 lg:grid-cols-[.9fr_1.1fr] lg:gap-20">
            <div className="lg:sticky lg:top-28">
              <ChapterLabel number="02">A shared history</ChapterLabel>
              <h2 data-reveal className="mt-6 text-balance font-heading text-5xl font-semibold leading-[.95] tracking-tight sm:text-7xl">A History That Connects Us.</h2>
              <p data-reveal className="mt-7 max-w-xl text-lg leading-8 text-muted-foreground">The story of Bhutanese community life carries both belonging and rupture. We approach that history carefully—making space for truth without turning pain into spectacle.</p>
              <figure className="story-image-wrap mt-10 overflow-hidden rounded-[2rem] bg-muted">
                <div className="relative aspect-[4/3]"><Image src="/images/community/paro-community.webp" alt="People gathered outdoors in Paro, Bhutan" fill sizes="(min-width: 1024px) 42vw, 100vw" className="story-image object-cover" /></div>
                <figcaption className="px-5 py-4 text-xs leading-5 text-muted-foreground">Contemporary community scene in Paro, Bhutan. Photograph: Nimrod Sheinman / Unsplash. Used as present-day context, not an archival record.</figcaption>
              </figure>
            </div>
            <ol className="relative space-y-4 before:absolute before:bottom-16 before:left-7 before:top-16 before:w-px before:bg-primary/25">
              {historyMoments.map((moment, index) => <li data-reveal key={moment.label} className="relative grid grid-cols-[3.5rem_1fr] gap-5 rounded-[1.5rem] border border-border bg-card p-6 shadow-[0_14px_50px_rgba(29,72,96,.06)] sm:p-8">
                <span className="relative z-10 grid size-14 place-items-center rounded-full bg-primary font-heading text-xl text-white">{String(index + 1).padStart(2,"0")}</span>
                <div><p className="eyebrow text-primary">{moment.label}</p><p className="mt-3 text-base leading-8 text-foreground/78">{moment.text}</p></div>
              </li>)}
            </ol>
          </div>
        </div>
      </section>

      <section id="adversity" data-story-chapter className="bg-[#263641] py-24 text-white sm:py-32">
        <div className="site-shell grid gap-12 lg:grid-cols-[1.05fr_.95fr] lg:items-center lg:gap-20">
          <div className="relative order-2 lg:order-1">
            <div className="relative aspect-[4/5] overflow-hidden rounded-t-[8rem] rounded-b-[2rem]"><Image src="/images/landscape/thimphu-mist.webp" alt="A Bhutanese valley and town seen through mountain mist" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover grayscale-[35%]" /></div>
            <p className="mt-4 text-xs leading-5 text-white/55">Contemporary Bhutan landscape. Photograph: PENDEN Wangchuk / Unsplash. No historical date is implied.</p>
          </div>
          <div className="order-1 lg:order-2">
            <ChapterLabel number="03" light>Displacement and resilience</ChapterLabel>
            <h2 data-reveal className="mt-6 text-balance font-heading text-5xl font-semibold leading-[.95] sm:text-7xl">A Journey Through Adversity.</h2>
            <div data-reveal className="mt-8 space-y-6 text-base leading-8 text-white/72 sm:text-lg">
              <p>In the late 1980s and early 1990s, government policies and forced exile displaced tens of thousands of Bhutanese people from their homes.</p>
              <p>Many families lived for years in refugee camps in Nepal. Later resettlement opened new chapters across borders, while memories, family relationships, and questions of belonging remained.</p>
            </div>
            <blockquote data-reveal className="mt-10 border-l-2 border-accent pl-6"><Quote className="mb-4 size-7 text-accent"/><p className="font-heading text-3xl leading-snug">To remember with care is not to remain in the past. It is to create the conditions for a more honest future.</p></blockquote>
          </div>
        </div>
      </section>

      <section id="diaspora" data-story-chapter className="bg-[#e3ebef] content-section">
        <div className="site-shell">
          <div className="grid gap-8 lg:grid-cols-[.78fr_1.22fr] lg:items-end">
            <div><ChapterLabel number="04">Culture across distance</ChapterLabel><h2 data-reveal className="mt-6 text-balance font-heading text-5xl font-semibold leading-[.95] sm:text-7xl">Across Borders,<br/>Still Connected.</h2></div>
            <p data-reveal className="max-w-2xl text-lg leading-8 text-muted-foreground">Diaspora communities remain connected through culture, memory, family, and a shared interest in peace. Connection can cross distance without flattening different experiences.</p>
          </div>
          <div className="mt-12"><DiasporaMap /></div>
          <div className="mt-6 grid gap-6 sm:grid-cols-2">
            <figure className="overflow-hidden rounded-[1.5rem] bg-white"><div className="relative aspect-[16/10]"><Image src="/images/community/dochula-festival.webp" alt="People in traditional dress at a cultural gathering in Bhutan" fill sizes="(min-width: 640px) 50vw, 100vw" className="object-cover" /></div><figcaption className="p-4 text-xs leading-5 text-muted-foreground">Cultural gathering in Bhutan. Photograph: Pema Gyamtsho / Unsplash.</figcaption></figure>
            <div className="flex items-center rounded-[1.5rem] border border-primary/15 bg-white/55 p-8 sm:p-12"><p className="font-heading text-3xl leading-snug text-primary sm:text-4xl">Culture, memory, and dialogue keep relationships alive—even when communities are far apart.</p></div>
          </div>
        </div>
      </section>

      <section id="dialogue" data-story-chapter className="bg-background content-section">
        <div className="site-shell">
          <div className="grid gap-12 lg:grid-cols-[1.05fr_.95fr] lg:items-center lg:gap-20">
            <div><ChapterLabel number="05">Guiding principles</ChapterLabel><h2 data-reveal className="mt-6 text-balance font-heading text-5xl font-semibold leading-[.95] sm:text-7xl">Building Bridges Through Dialogue.</h2><p data-reveal className="mt-7 text-lg leading-8 text-muted-foreground">PIB’s approach begins with the dignity of every person. Reconciliation is treated as patient, community-led work—not a single event or imposed answer.</p></div>
            <figure className="story-image-wrap overflow-hidden rounded-[2rem]"><div className="relative aspect-[4/3]"><Image src="/images/dialogue/community-circle.webp" alt="A group of people seated in a circle for a community conversation" fill sizes="(min-width: 1024px) 45vw, 100vw" className="story-image object-cover" /></div><figcaption className="bg-card px-5 py-4 text-xs leading-5 text-muted-foreground">Illustrative community dialogue. Photograph: MD Duran / Unsplash. Participants are not identified as PIB members.</figcaption></figure>
          </div>
          <div className="mt-16 grid gap-px overflow-hidden rounded-[2rem] border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">{values.map((value) => <article data-reveal key={value.title} className="bg-card p-7 sm:p-8"><p className="font-heading text-lg text-accent">{value.number}</p><h3 className="mt-8 font-heading text-3xl font-semibold">{value.title}</h3><p className="mt-4 text-sm leading-7 text-muted-foreground">{value.description}</p></article>)}</div>
        </div>
      </section>

      <section id="roadmap" data-story-chapter className="paper-grain bg-[#e8e2d3] content-section">
        <div className="site-shell">
          <div className="max-w-4xl"><ChapterLabel number="06">A future-facing roadmap</ChapterLabel><h2 data-reveal className="mt-6 text-balance font-heading text-5xl font-semibold leading-[.95] sm:text-7xl">The Road Towards Peace.</h2><p data-reveal className="mt-7 text-lg leading-8 text-muted-foreground">These seven proposals are presented as possible pathways for reconciliation—not as completed PIB programs or guaranteed outcomes.</p></div>
          <div className="mt-14"><Roadmap /></div>
        </div>
      </section>

      <section className="relative min-h-[72vh] overflow-hidden bg-[#193f58] text-white">
        <Image src="/images/landscape/paro-river.webp" alt="A river winding through a Bhutanese mountain valley" fill sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-[#102d40]/78" />
        <div className="site-shell relative z-10 flex min-h-[72vh] flex-col items-center justify-center py-24 text-center"><p className="eyebrow text-accent">The story continues</p><h2 className="mt-6 max-w-4xl text-balance font-heading text-5xl font-semibold leading-[.95] sm:text-7xl">Peace grows through the courage to begin.</h2><p className="mt-7 max-w-2xl text-lg leading-8 text-white/72">Learn about the organization, explore its approach, or find a way to take part in this frontend demonstration.</p><div className="mt-10 flex flex-wrap justify-center gap-3">{[["Learn About PIB","/about"],["Explore Our Work","/our-work"],["Get Involved","/get-involved"]].map(([label,href],i)=><a key={href} href={href} className={`inline-flex min-h-12 items-center gap-2 rounded-full px-6 py-3 text-sm font-bold ${i===0?"bg-accent text-accent-foreground":"border border-white/30 bg-white/5 text-white hover:bg-white/10"}`}>{label}<ArrowRight className="size-4"/></a>)}</div></div>
      </section>
    </ScrollStory>
  </main>;
}
