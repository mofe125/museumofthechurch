import { createFileRoute, Link } from "@tanstack/react-router";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Callout, SectionHeading, Timeline } from "@/components/site/Section";
import { GallerySlider } from "@/components/site/GallerySlider";
import { BUILDING_SLIDES } from "@/lib/gallery-slides";
import { MILESTONES } from "@/lib/milestones";
import { neighbouringStatesSentence, WHY_DUBAI, MUSEUMS, COST_INCLUDES, TOTAL_COST_USD, formatUsdMillions } from "@/lib/site";
import facadeSketch from "@/assets/museum_front_sketch.jpg.asset.json";
import atrium from "@/assets/hall_of_encounter_sketch.jpg.asset.json";

export const Route = createFileRoute("/vision")({
  head: () => ({
    meta: [
      { title: "The Vision | The Museum of the Church, Abuja and Dubai" },
      {
        name: "description",
        content:
          "Nigeria has no central museum of its faith, and its landmarks are far from most believers. Our vision for The Museum of the Church in Abuja and Dubai, and what both museums will hold.",
      },
      { property: "og:title", content: "The Vision | The Museum of the Church" },
      { property: "og:description", content: "Why Nigeria needs a central museum of its faith in Abuja, and why the vision extends to Dubai." },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:type", content: "article" },
      { property: "og:url", content: "/vision" },
    ],
    links: [{ rel: "canonical", href: "/vision" }],
  }),
  component: Vision,
});

const PILLARS = [
  { n: "01", t: "A place of memory", d: "Safeguard Bibles, manuscripts, vestments, photographs and oral histories of the Church, including the story of faith in Nigeria and across Africa." },
  { n: "02", t: "A place of learning", d: "Guided tours, school programmes and a research library that help young people understand where the Church came from." },
  { n: "03", t: "A place of unity", d: "A shared home where churches of every tradition can tell their story side by side." },
  { n: "04", t: "A place of encounter", d: "Quiet rooms and reflective spaces where visitors can pause, pray and consider the hope of the Gospel." },
];

function Vision() {
  useScrollReveal();
  return (
    <>
      <section className="mx-auto max-w-6xl px-5 pb-12 pt-16 md:pt-24">
        <p className="eyebrow text-accent">The Vision</p>
        <h1 className="display mt-4 max-w-4xl text-5xl text-foreground md:text-7xl">
          Two thousand years of faith, <em className="text-accent">under one roof.</em>
        </h1>
        <p className="mt-6 max-w-2xl text-[0.95rem] leading-7 text-muted-foreground">
          Nigeria has millions of believers and no central museum of their faith. The landmarks we could
          touch lie in remote places most families will never reach. The Museum of the Church brings the
          story of Jesus and of the Church He built, from Jerusalem to Nigeria, into one building in the
          centre of the country, where it can be seen, felt and handled.
        </p>
      </section>

      <figure className="mx-auto max-w-6xl px-5">
        <img src={facadeSketch.url} alt="Pencil sketch of the front of the museum with carved columns, the museum's name above the doors and a tall glass entrance" className="w-full rounded-2xl border shadow-soft" />
        <figcaption className="mt-3 text-xs text-muted-foreground">
          The front: carved columns on either side, the museum's name set in stone and a tall glass entrance at the centre.
        </figcaption>
      </figure>

      <section className="mx-auto max-w-6xl px-5 py-16 md:py-20">
        <GallerySlider slides={BUILDING_SLIDES} label="building" />
      </section>

      <section className="mx-auto max-w-6xl px-5 py-20 md:py-28">
        <SectionHeading eyebrow="What it will be" title="Four purposes, one house" />
        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {PILLARS.map((p) => (
            <div key={p.n} className="rounded-2xl border bg-card p-7">
              <span className="text-sm font-bold text-accent">{p.n}</span>
              <h3 className="mt-3 text-lg font-semibold text-foreground">{p.t}</h3>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">{p.d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-t bg-background py-20 md:py-28">
        <div className="mx-auto max-w-4xl px-5">
          <SectionHeading
            eyebrow="Why Abuja"
            title="Near the North, reachable by everyone"
            intro="Abuja is closer to the Northern regions than any other major city, so the museum can make the reality of God tangible to the people who live in those areas, not only to those who can travel far."
          />
          <p className="mt-8 text-[0.95rem] leading-7 text-muted-foreground" data-states-paragraph>
            The Federal Capital Territory is bordered by {neighbouringStatesSentence()}. Through these
            states, Abuja gives access to the North, where many states are largely Islamic. Here, people from
            those states can come and see the truth of God&rsquo;s word for themselves, in a museum that sits
            at the heart of their own country.
          </p>
        </div>
      </section>

      <section className="bg-cream py-20 md:py-28">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 md:grid-cols-[1.1fr_1fr] md:items-center">
          <img src={atrium.url} alt="Pencil sketch of the central atrium with Jesus reaching out to a seated follower beneath a ring of light" className="w-full rounded-2xl border shadow-soft" loading="lazy" />
          <div>
            <SectionHeading
              eyebrow="The building"
              title="A great atrium of light"
              intro="At the heart of the museum, Jesus reaches out to a seated follower beneath a ring of light. Statues and glass cases holding a cross, a Bible and a chalice invite visitors to pause before exploring the galleries."
            />
            <Button asChild variant="default" size="xl" className="mt-8">
              <Link to="/galleries">
                Walk through the galleries <ArrowRight />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="bg-navy py-20 text-navy-foreground md:py-28">
        <div className="mx-auto max-w-6xl px-5">
          <p className="eyebrow text-gold">Two museums, one story</p>
          <h2 className="display mt-4 text-4xl md:text-5xl">Abuja first, then Dubai</h2>
          <p className="mt-5 max-w-2xl text-sm leading-7 text-navy-muted">The same vision reaches beyond Nigeria: a second museum in Dubai brings the story of Jesus near to people in the Gulf, in a quiet, respectful place.</p>
          <div className="mt-10 grid gap-8 md:grid-cols-2">
            {MUSEUMS.map((m) => <div key={m.city} className="border-t border-navy-foreground/20 pt-6"><h3 className="display text-3xl">{m.city}</h3><p className="display mt-3 text-4xl text-gold">{formatUsdMillions(m.costUsd)}</p><p className="mt-3 text-sm leading-6 text-navy-muted">{m.note}</p></div>)}
          </div>
          <p className="mt-8 text-sm leading-7 text-navy-muted">{formatUsdMillions(TOTAL_COST_USD)} for both museums. Each budget includes {COST_INCLUDES.map((c) => c.toLowerCase()).join(", ")}.</p>
          <h2 className="display mt-14 text-4xl">Why Dubai</h2>
          <ol className="mt-8 grid gap-8 md:grid-cols-3">{WHY_DUBAI.map((r, i) => <li key={r.t} className="border-t border-navy-foreground/20 pt-5"><span className="display text-3xl text-gold">{String(i + 1).padStart(2, "0")}</span><h3 className="mt-3 font-semibold">{r.t}</h3><p className="mt-2 text-sm leading-6 text-navy-muted">{r.d}</p></li>)}</ol>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-5 py-20 md:py-28">
        <SectionHeading eyebrow="The road ahead" title="How we get there" />
        <div className="mt-10">
          <Timeline items={MILESTONES} />
        </div>
        <p className="mt-4 text-xs text-muted-foreground">Proposed timeline. Dates to be confirmed by the organising team.</p>
        <div className="mt-10">
          <Callout label="Where we are now">
            We are in Phase 1, sharing the vision and building a community of founding supporters.{" "}
            <Link to="/support" className="font-semibold text-foreground underline underline-offset-4">Join them</Link>.
          </Callout>
        </div>
      </section>
    </>
  );
}
