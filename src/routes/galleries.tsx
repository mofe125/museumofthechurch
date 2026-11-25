import { createFileRoute, Link } from "@tanstack/react-router";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/site/Section";
import { GallerySlider } from "@/components/site/GallerySlider";
import { EXPERIENCE_SLIDES, GALLERY_SLIDES } from "@/lib/gallery-slides";
import lifeOfChrist from "@/assets/life_of_christ_hall.jpg.asset.json";
import history from "@/assets/church_history_gallery.jpg.asset.json";
import faith from "@/assets/story_of_faith_gallery.jpg.asset.json";

export const Route = createFileRoute("/galleries")({
  head: () => ({
    meta: [
      { title: "Galleries | The Museum of the Church, Abuja" },
      {
        name: "description",
        content:
          "The planned galleries of Nigeria's first central museum of its faith: The Life of Jesus, Church History and The Story of Faith, in Abuja.",
      },
      { property: "og:title", content: "Galleries | The Museum of the Church" },
      { property: "og:description", content: "The Life of Jesus, Church History and The Story of Faith: the planned galleries." },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:type", content: "article" },
      { property: "og:url", content: "/galleries" },
    ],
    links: [{ rel: "canonical", href: "/galleries" }],
  }),
  component: Galleries,
});

const GALLERIES = [
  {
    n: "Gallery I",
    title: "The Life of Jesus",
    img: lifeOfChrist.url,
    alt: "Pencil sketch of the Life of Christ gallery with a crucifixion painting and display cases",
    text: "Opening off the central atrium, this gallery follows Jesus from His birth in Bethlehem through His ministry, His death and His resurrection. Sculpture, painting and scripture lead visitors step by step through the Gospel story.",
    themes: ["The Nativity", "Ministry and miracles", "The Passion", "The Resurrection"],
  },
  {
    n: "Gallery II",
    title: "Church History",
    img: history.url,
    alt: "Concept sketch of the Church History gallery with display cases and large paintings",
    text: "\u201CThe story of the Church is the story of God\u2019s faithfulness through every generation.\u201D Display cases of historic Bibles and documents trace the Church through the centuries, including the arrival and growth of the Church in Nigeria.",
    themes: ["The Early Church", "The Reformation", "The Modern Church", "Global Impact"],
  },
  {
    n: "Gallery III",
    title: "The Story of Faith",
    img: faith.url,
    alt: "Concept sketch of The Story of Faith gallery with a cross, an open Bible and artefacts in glass cases",
    text: "A quiet, reflective room at the heart of the museum. \u201CFrom the Upper Room to the Cross, and beyond.\u201D An open Bible, a crown of thorns and objects from the ancient world stand beneath a single cross, ending with the message that Hope Lives.",
    themes: ["The Upper Room", "The Cross", "The empty tomb", "Hope lives"],
  },
];

function Galleries() {
  useScrollReveal();
  return (
    <>
      <section className="mx-auto max-w-6xl px-5 pb-6 pt-16 md:pt-24">
        <p className="eyebrow text-accent">Inside the museum</p>
        <h1 className="display mt-4 max-w-3xl text-5xl text-foreground md:text-7xl">The galleries</h1>
        <p className="mt-6 max-w-2xl text-[0.95rem] leading-7 text-muted-foreground">
          The landmarks of our faith lie far from most Nigerians. These galleries bring them near: three
          permanent galleries, each a chapter in one story, with a prayer wall, an AR mirror, an immersive
          theatre and a black box theatre alongside them: places to see, feel and handle what the Church has
          carried for two thousand years.
        </p>
      </section>

      <div className="mx-auto max-w-6xl space-y-20 px-5 py-16 md:space-y-28 md:py-20">
        {GALLERIES.map((g, i) => (
          <article key={g.title} className="grid gap-8 md:grid-cols-2 md:items-center md:gap-14">
            <img
              src={g.img}
              alt={g.alt}
              className={`w-full rounded-2xl border shadow-soft ${i % 2 ? "md:order-2" : ""}`}
              loading={i === 0 ? "eager" : "lazy"}
            />
            <div>
              <p className="eyebrow text-accent">{g.n}</p>
              <h2 className="display mt-3 text-4xl text-foreground md:text-5xl">{g.title}</h2>
              <p className="mt-5 text-[0.95rem] leading-7 text-muted-foreground">{g.text}</p>
              <ul className="mt-6 grid grid-cols-2 gap-x-4 gap-y-2 border-t pt-5">
                {g.themes.map((t) => (
                  <li key={t} className="flex items-center gap-2 text-sm text-foreground">
                    <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>

      <section className="bg-cream py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-5">
          <SectionHeading
            eyebrow="More of the galleries"
            title="The same story, in daylight and in low light"
            intro="The galleries are being drawn in two moods: a bright hall for learning, and a quieter room for reflection. Slide between them."
          />
          <GallerySlider slides={GALLERY_SLIDES} label="gallery" className="mt-10" />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-20 md:py-28">
        <SectionHeading
          eyebrow="Places to experience"
          title="Beyond the display cases"
          intro="Four spaces where visitors take part rather than only look: a prayer wall of light, an AR mirror, an immersive theatre and a black box theatre with 300 seats."
        />
        <GallerySlider slides={EXPERIENCE_SLIDES} label="experience" className="mt-10" />
      </section>

      <section className="bg-cream py-20 text-foreground">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-8 px-5 md:flex-row md:items-center">
          <div>
            <p className="eyebrow text-accent">Name a gallery</p>
            <h2 className="display mt-3 max-w-xl text-4xl">Sponsor a gallery or exhibit and be part of its story.</h2>
          </div>
          <Button asChild variant="accent" size="xl">
            <Link to="/support" hash="sponsorship">
              Explore sponsorship <ArrowRight />
            </Link>
          </Button>
        </div>
      </section>
    </>
  );
}
