import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Callout, SectionHeading, Timeline } from "@/components/site/Section";
import { GallerySlider } from "@/components/site/GallerySlider";
import { MILESTONES } from "@/lib/milestones";
import { SUPPORT_OPTIONS, neighbouringStatesSentence } from "@/lib/site";
import { SLIDES } from "@/lib/gallery-slides";
import nightFacade from "@/assets/museum_night_facade_clean.jpg.asset.json";
import facadeSketch from "@/assets/museum_facade_sketch.jpg.asset.json";
import lifeOfChrist from "@/assets/life_of_christ_hall.jpg.asset.json";
import immersiveGallery from "@/assets/immersive_gallery.jpg.asset.json";
import prayerWallSketch from "@/assets/prayer_wall_sketch.jpg.asset.json";

const MORE_SKETCHES = [
  { img: lifeOfChrist.url, caption: "The Life of Christ hall", alt: "Pencil sketch of the Life of Christ hall with a large Crucifixion painting and display cases" },
  { img: immersiveGallery.url, caption: "The immersive gallery", alt: "Pencil sketch of the immersive gallery with a glowing cross in an arched alcove and touch-screen kiosks" },
  { img: prayerWallSketch.url, caption: "The Prayer Wall", alt: "Pencil sketch of the Prayer Wall, a large mosaic cross of light with visitors at kiosks" },
];

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "The Museum of the Church — A proposed museum in Abuja" },
      {
        name: "description",
        content:
          "Nigeria has no central museum of its faith. The Museum of the Church in Abuja brings the story of Jesus and the Church near, where it can be seen, felt and handled.",
      },
      { property: "og:title", content: "The Museum of the Church — Abuja" },
      {
        property: "og:description",
        content: "A proposed museum in Abuja telling the story of Jesus and the Church. Help us build it.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Home,
});

function Home() {
  return (
    <>
      {/* Hero: the image already carries the museum mark, so text sits below it */}
      <section className="relative bg-navy">
        <div className="relative">
          <img
            src={nightFacade.url}
            alt="Concept rendering of The Museum of the Church at dusk, with visitors walking toward the lit entrance"
            className="aspect-[16/10] max-h-[86vh] w-full object-cover md:aspect-[16/9]"
            fetchPriority="high"
          />
          <div className="hero-fade pointer-events-none absolute inset-0" />
        </div>
        <div className="mx-auto max-w-6xl px-5 pb-16 pt-10 text-navy-foreground md:pb-24 md:pt-14">
          <p className="eyebrow animate-rise text-gold">A proposed museum · Abuja, Nigeria</p>
          <h1 className="display animate-rise mt-4 max-w-3xl text-4xl md:text-6xl" style={{ animationDelay: "120ms" }}>
            A home for the story of the Church, in the heart of Nigeria.
          </h1>
          <p className="animate-rise mt-5 max-w-xl text-[0.95rem] leading-7 text-navy-muted" style={{ animationDelay: "240ms" }}>
            Nigeria is full of believers, yet the things our faith can be held in the hand are far away.
            We are raising support to build a museum where what we have seen, what we have felt and what we
            have handled can be brought near — in the centre of the country, open to every Nigerian.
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
            intro="Millions of Nigerians believe, but our faith has no central home of art and artefacts. The landmarks we could touch — the first mission stations, the caves, the battlefields of the Gospel — sit in remote places most families will never reach. The Museum of the Church is built to close that distance."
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
        <div className="space-y-3">
          <figure className="overflow-hidden rounded-2xl border shadow-soft">
            <img src={facadeSketch.url} alt="Pencil sketch of the museum's front entrance" className="w-full" loading="lazy" />
            <figcaption className="bg-card px-5 py-3 text-xs text-muted-foreground">Concept sketch · main entrance</figcaption>
          </figure>
          <div className="grid grid-cols-3 gap-3" data-more-sketches>
            {MORE_SKETCHES.map((m) => (
              <figure key={m.caption} className="overflow-hidden rounded-xl border bg-card shadow-soft">
                <img src={m.img} alt={m.alt} className="aspect-[4/3] w-full object-cover" loading="lazy" />
                <figcaption className="px-3 py-2 text-[0.7rem] leading-4 text-muted-foreground">{m.caption}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Why Abuja */}
      <section className="border-t bg-cream py-20 md:py-28">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 md:grid-cols-[1.1fr_1fr] md:items-center">
          <div>
            <SectionHeading
              eyebrow="Why Abuja"
              title="Close to the North, open to everyone"
              intro="Abuja sits at the centre of the country and is nearer to the Northern regions than any other major city. A museum here can make God tangible — seen, felt and handled — for the people who live in those areas."
            />
            <p className="mt-6 text-[0.95rem] leading-7 text-muted-foreground" data-states-paragraph>
              The Federal Capital Territory is bordered by {neighbouringStatesSentence()}. Through these
              states, Abuja is the doorway to the North, where many states are largely Islamic. Families from
              there will be within reach of a place where they can encounter the truth of God&rsquo;s word for
              themselves — in their own country, close to home, without needing to travel far away.
            </p>
          </div>
          <figure className="overflow-hidden rounded-2xl border shadow-soft">
            <img src={nightFacade.url} alt="Rendering of the museum at dusk with visitors approaching the lit entrance" className="w-full" loading="lazy" />
            <figcaption className="bg-card px-5 py-3 text-xs text-muted-foreground">
              A national museum in the centre of the country
            </figcaption>
          </figure>
        </div>
      </section>

      {/* Picture slider: every sketch and render in one place */}
      <section className="bg-cream py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-5">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="Inside the museum"
              title="See it for yourself"
              intro="Twenty sketches and renders of the museum as it is being designed. Use the arrows, the dots, or swipe through them."
            />
            <Link to="/galleries" className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-accent">
              See all galleries <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <GallerySlider slides={SLIDES} className="mt-10" />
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
              <div key={o.id} className="flex flex-col rounded-2xl border bg-card p-6">
                <p className="eyebrow text-accent">{o.label}</p>
                <h3 className="mt-3 text-lg font-semibold text-foreground">{o.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-6 text-muted-foreground">{o.summary}</p>
                <Link to="/support" hash={o.id} className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-foreground">
                  Learn more <ArrowRight className="h-4 w-4 text-accent" />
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
