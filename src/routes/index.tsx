import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Callout, SectionHeading, Timeline } from "@/components/site/Section";
import { MILESTONES } from "@/lib/milestones";
import { SUPPORT_OPTIONS } from "@/lib/site";
import nightFacade from "@/assets/museum_night_facade.jpg.asset.json";
import facadeSketch from "@/assets/museum_facade_sketch.jpg.asset.json";
import atrium from "@/assets/museum_atrium_sketch.jpg.asset.json";
import history from "@/assets/church_history_gallery.jpg.asset.json";
import faith from "@/assets/story_of_faith_gallery.jpg.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "The Museum of the Church — A proposed museum in Abuja" },
      {
        name: "description",
        content:
          "See the vision for The Museum of the Church in Abuja: galleries on the life of Jesus and two thousand years of Church history. Help us build it.",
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

const PREVIEW = [
  { img: atrium.url, title: "The Life of Jesus", text: "From Bethlehem to the empty tomb, told through art, scripture and sculpture." },
  { img: history.url, title: "Church History", text: "The early Church, the Reformation, the modern Church and its global impact." },
  { img: faith.url, title: "The Story of Faith", text: "From the Upper Room to the Cross, and beyond. Hope lives." },
];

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
          <p className="eyebrow animate-rise text-accent">A proposed museum · Abuja, Nigeria</p>
          <h1 className="display animate-rise mt-4 max-w-3xl text-4xl md:text-6xl" style={{ animationDelay: "120ms" }}>
            A home for the story of the Church, in the heart of Nigeria.
          </h1>
          <p className="animate-rise mt-5 max-w-xl text-[0.95rem] leading-7 text-navy-muted" style={{ animationDelay: "240ms" }}>
            We are raising support to build a museum where every visitor can walk through the life of
            Jesus and two thousand years of faith, from the first believers to the Church in Africa today.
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
            title={<>The story is ours. <em className="text-accent">It deserves a home.</em></>}
            intro="Abuja sits at the centre of a nation where faith shapes daily life. Yet there is no single place where families, students and pilgrims can see, touch and learn the story of the Church together."
          />
          <ul className="mt-8 space-y-4">
            {[
              ["Remember", "Preserve Bibles, artefacts, records and testimonies before they are lost."],
              ["Learn", "Give schools and churches a place to teach history with care and accuracy."],
              ["Inspire", "Invite every visitor to encounter the hope at the heart of the Christian story."],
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
        <figure className="overflow-hidden rounded-2xl border shadow-soft">
          <img src={facadeSketch.url} alt="Pencil sketch of the museum's front entrance" className="w-full" loading="lazy" />
          <figcaption className="bg-card px-5 py-3 text-xs text-muted-foreground">Concept sketch · main entrance</figcaption>
        </figure>
      </section>

      {/* Galleries preview */}
      <section className="bg-cream py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-5">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading eyebrow="Inside the museum" title="Three journeys through faith" />
            <Link to="/galleries" className="inline-flex items-center gap-2 text-sm font-semibold text-accent">
              See all galleries <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {PREVIEW.map((g) => (
              <Link key={g.title} to="/galleries" className="group overflow-hidden rounded-2xl border bg-card shadow-soft">
                <div className="overflow-hidden">
                  <img src={g.img} alt={`${g.title} gallery concept sketch`} className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-105" loading="lazy" />
                </div>
                <div className="p-6">
                  <h3 className="display text-2xl text-foreground">{g.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">{g.text}</p>
                </div>
              </Link>
            ))}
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
