import { createFileRoute, Link } from "@tanstack/react-router";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Callout, SectionHeading, Timeline } from "@/components/site/Section";
import { GallerySlider } from "@/components/site/GallerySlider";
import { CountUp } from "@/components/site/CountUp";
import { MILESTONES } from "@/lib/milestones";
import {
  COST_INCLUDES,
  MUSEUMS,
  SUPPORT_OPTIONS,
  TOTAL_COST_USD,
  WHY_DUBAI,
  formatUsdMillions,
  neighbouringStatesSentence,
} from "@/lib/site";
import { RENDER_SLIDES, SKETCH_SLIDES } from "@/lib/gallery-slides";
import facade from "@/assets/museum_golden_facade.jpg.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "The Museum of the Church | A proposed museum in Abuja" },
      {
        name: "description",
        content:
          "Nigeria has no central museum of its faith. The Museum of the Church will be built in Abuja and then Dubai, $40 million each, so the story of Jesus can be seen, felt and handled.",
      },
      { property: "og:title", content: "The Museum of the Church | Abuja" },
      {
        property: "og:description",
        content: "Two proposed museums, in Abuja and Dubai, telling the story of Jesus and the Church. Help us build them.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Home,
});

function Home() {
  useScrollReveal();
  return (
    <>
      {/* Hero: the image already carries the museum mark, so text sits below it */}
      <section className="relative bg-navy" data-no-reveal>
        <div className="relative overflow-hidden">
          <img
            src={facade.url}
            alt="Concept rendering of the front of The Museum of the Church: golden stone, tall columns and a glass entrance lit from within"
            className="animate-slow-zoom aspect-[16/10] max-h-[86vh] w-full object-cover md:aspect-[16/9]"
            fetchPriority="high"
          />
          <div className="hero-fade pointer-events-none absolute inset-0" />
        </div>
        <div className="mx-auto max-w-6xl px-5 pb-16 pt-10 text-navy-foreground md:pb-24 md:pt-14">
          <p className="display animate-rise text-2xl text-navy-foreground md:text-3xl">
            A proposed museum <span className="mx-1 text-gold">·</span> Abuja, Nigeria
          </p>
          <h1 className="display animate-rise mt-4 max-w-3xl text-4xl md:text-6xl" style={{ animationDelay: "120ms" }}>
            A home for the story of the Church, in the heart of Nigeria.
          </h1>
          <p className="animate-rise mt-5 max-w-xl text-[0.95rem] leading-7 text-navy-muted" style={{ animationDelay: "240ms" }}>
            Nigeria is full of believers, yet the things our faith can be held in the hand are far away.
            We are raising support to build a museum where what we have seen, what we have felt and what we
            have handled can be brought near, in the centre of the country, open to every Nigerian.
          </p>
          <div className="animate-rise mt-8 flex flex-col gap-3 sm:flex-row" style={{ animationDelay: "360ms" }}>
            <Button asChild variant="accent" size="xl">
              <Link to="/support">
                Support the vision <ArrowRight />
              </Link>
            </Button>
            <Button asChild variant="onDark" size="xl">
              <Link to="/vision">Explore the vision</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Why */}
      <section className="mx-auto grid max-w-6xl gap-12 px-5 py-20 md:grid-cols-2 md:items-center md:py-28">
        <div>
          <SectionHeading
            eyebrow="Why this museum"
            title={<>Nigeria has no central museum <em className="text-accent">of its own faith.</em></>}
            intro="Millions of Nigerians believe, but our faith has no central home of art and artefacts. The landmarks we could touch (the first mission stations, the caves, the battlefields of the Gospel) sit in remote places most families will never reach. The Museum of the Church is built to close that distance."
          />
          <ul className="mt-8 space-y-4">
            {[
              ["The gap", "No national museum anywhere in Nigeria recounts the Christian experience in art, artefact and story."],
              ["The distance", "The physical landmarks of our faith lie far from the towns where most believers actually live."],
              ["The bridge", "One building in the centre of the country where the story can be seen, felt and handled."],
            ].map(([t, d]) => (
              <li key={t} className="flex gap-4 border-b pb-4">
                <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-accent" />
                <p className="text-sm leading-6 text-muted-foreground">
                  <span className="font-semibold text-foreground">{t}. </span>
                  {d}
                </p>
              </li>
            ))}
          </ul>
        </div>
        <div data-why-slider>
          <GallerySlider slides={RENDER_SLIDES} stacked />
          <Link to="/galleries" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-accent">
            See all galleries <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* Why Abuja */}
      <section className="border-t bg-cream py-20 md:py-28">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 md:grid-cols-[1.1fr_1fr] md:items-center">
          <div>
            <SectionHeading
              eyebrow="Why Abuja"
              title="Close to the North, open to everyone"
              intro="Abuja sits at the centre of the country and is nearer to the Northern regions than any other major city. A museum here can make God tangible, seen, felt and handled, for the people who live in those areas."
            />
            <p className="mt-6 text-[0.95rem] leading-7 text-muted-foreground" data-states-paragraph>
              The Federal Capital Territory is bordered by {neighbouringStatesSentence()}. Through these
              states, Abuja is the doorway to the North, where many states are largely Islamic. Families from
              there will be within reach of a place where they can encounter the truth of God&rsquo;s word for
              themselves, in their own country, close to home, without needing to travel far away.
            </p>
          </div>
          <figure className="group overflow-hidden rounded-2xl border shadow-soft">
            <img src={facade.url} alt="Rendering of the front of the museum with its columns and lit glass entrance" className="w-full transition-transform duration-1000 group-hover:scale-[1.03]" loading="lazy" />
            <figcaption className="bg-card px-5 py-3 text-xs text-muted-foreground">
              A national museum in the centre of the country
            </figcaption>
          </figure>
        </div>
      </section>

      {/* Two museums and what they cost */}
      <section className="bg-navy py-20 text-navy-foreground md:py-28" data-two-museums>
        <div className="mx-auto max-w-6xl px-5">
          <div className="max-w-2xl">
            <p className="eyebrow text-gold">Two museums, one story</p>
            <h2 className="display mt-4 text-4xl md:text-5xl">Abuja first, then Dubai</h2>
            <p className="mt-5 text-[0.95rem] leading-7 text-navy-muted">
              We are raising support for two museums. Each will cost {formatUsdMillions(MUSEUMS[0]?.costUsd ?? 0)}
              {" "}to bring to life, {formatUsdMillions(TOTAL_COST_USD)} for both.
            </p>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {MUSEUMS.map((m) => (
              <div key={m.city} className="hover-lift rounded-2xl border border-navy-foreground/15 bg-navy-foreground/5 p-7 hover:border-gold/50">
                <p className="eyebrow text-navy-muted">{m.country}</p>
                <h3 className="display mt-2 text-3xl">{m.city}</h3>
                <p className="display mt-5 text-5xl text-gold md:text-6xl" data-cost>
                  <CountUp value={m.costUsd} format={formatUsdMillions} />
                </p>
                <p className="mt-4 text-sm leading-6 text-navy-muted">{m.note}</p>
              </div>
            ))}
          </div>
          <div className="mt-6 rounded-2xl border border-navy-foreground/15 px-7 py-6">
            <p className="text-sm font-semibold">Each budget covers</p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {COST_INCLUDES.map((c) => (
                <li key={c} className="rounded-full border border-gold/40 px-4 py-1.5 text-sm text-navy-foreground">
                  {c}
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-20 grid gap-10 md:grid-cols-[1fr_1.6fr] md:gap-16">
            <div>
              <p className="eyebrow text-gold">Why Dubai</p>
              <h2 className="display mt-4 text-4xl md:text-5xl">A second doorway, in the heart of the Gulf</h2>
              <p className="mt-5 text-[0.95rem] leading-7 text-navy-muted">
                Dubai, like the North of Nigeria, sits in an Islamic inclined region. A museum there carries the
                same mission further: to let people see, feel and handle the story of Jesus close to where they live.
              </p>
            </div>
            <ol className="space-y-6">
              {WHY_DUBAI.map((r, i) => (
                <li key={r.t} className="grid grid-cols-[3rem_1fr] gap-4 border-b border-navy-foreground/10 pb-6">
                  <span className="display text-3xl text-gold">{String(i + 1).padStart(2, "0")}</span>
                  <div>
                    <h3 className="text-base font-semibold">{r.t}</h3>
                    <p className="mt-1 text-sm leading-6 text-navy-muted">{r.d}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Every pencil sketch, zig-zagging with numbered notes like the user's sample */}
      <section className="bg-background py-20 md:py-28" data-sketches>
        <div className="mx-auto max-w-6xl px-5">
          <SectionHeading
            eyebrow="From the sketchbook"
            title="Drawn by hand, room by room"
            intro="Before a single stone is laid, the museum lives on paper. These pencil sketches show what visitors will walk into."
            align="center"
          />
          <div className="mt-14 space-y-14 md:mt-20 md:space-y-6">
            {SKETCH_SLIDES.map((k, i) => {
              const flip = i % 2 === 1;
              return (
                <div key={k.title} className="grid items-center gap-6 md:grid-cols-[1.5fr_1fr] md:gap-12">
                  <img
                    src={k.img}
                    alt={k.alt}
                    loading="lazy"
                    data-reveal={flip ? "right" : "left"}
                    className={`soft-edge w-full transition-transform duration-700 hover:scale-[1.02] ${flip ? "md:order-2" : ""}`}
                  />
                  <div data-reveal="up" className={`mx-auto max-w-xs text-center ${flip ? "md:order-1" : ""}`}>
                    <span className="display text-4xl text-accent">{String(i + 1).padStart(2, "0")}</span>
                    <h3 className="mt-3 text-base font-semibold text-foreground">{k.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-muted-foreground">{k.caption}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="mx-auto max-w-4xl px-5 py-20 md:py-28">
        <SectionHeading eyebrow="The road ahead" title="From vision to open doors" />
        <div className="mt-10">
          <Timeline items={MILESTONES} />
        </div>
        <p className="mt-4 text-xs text-muted-foreground">Proposed timeline. Dates to be confirmed by the organising team.</p>
      </section>

      {/* Support */}
      <section className="border-t bg-background py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-5">
          <SectionHeading
            eyebrow="Stand with us"
            title="Help us build it"
            intro="We are at the very beginning. The support we gather now will decide what this museum becomes."
          />
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {SUPPORT_OPTIONS.map((o) => (
              <div key={o.id} className="hover-lift flex flex-col rounded-2xl border bg-card p-6">
                <p className="eyebrow text-accent">{o.label}</p>
                <h3 className="mt-3 text-lg font-semibold text-foreground">{o.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-6 text-muted-foreground">{o.summary}</p>
                <Link to="/support" hash={o.id} className="group mt-5 inline-flex items-center gap-2 text-sm font-semibold text-foreground">
                  Learn more <ArrowRight className="h-4 w-4 text-accent transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            ))}
          </div>
          <div className="mt-8">
            <Callout label="Every gift counts">
              Founding supporters will be honoured in the museum's Founders' Hall when the doors open.
            </Callout>
          </div>
        </div>
      </section>
    </>
  );
}
