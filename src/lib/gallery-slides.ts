// Every picture shown in the sliders. Add a slide here and it appears site-wide.
import nightFacade from "@/assets/museum_night_facade.jpg.asset.json";
import facadeSketch from "@/assets/museum_facade_sketch.jpg.asset.json";
import atrium from "@/assets/museum_atrium_sketch.jpg.asset.json";
import historySketch from "@/assets/church_history_gallery.jpg.asset.json";
import faith from "@/assets/story_of_faith_gallery.jpg.asset.json";
import lifeOfChrist from "@/assets/life_of_christ_hall.jpg.asset.json";
import historyBright from "@/assets/church_history_bright.jpg.asset.json";
import historyReflection from "@/assets/church_history_reflection.jpg.asset.json";
import glowOfFaith from "@/assets/glow_of_faith.jpg.asset.json";
import prayerWallSketch from "@/assets/prayer_wall_sketch.jpg.asset.json";
import prayerWallRender from "@/assets/prayer_wall_render.jpg.asset.json";
import arMirror from "@/assets/ar_mirror.jpg.asset.json";
import immersiveGallery from "@/assets/immersive_gallery.jpg.asset.json";
import immersiveTheatre from "@/assets/immersive_theatre.jpg.asset.json";
import blackBoxTheatre from "@/assets/black_box_theatre.jpg.asset.json";

export type Slide = {
  img: string;
  group: string;
  title: string;
  caption: string;
  alt: string;
};

export const SLIDES: Slide[] = [
  {
    img: nightFacade.url,
    group: "The building",
    title: "The museum at dusk",
    caption:
      "Pale stone, tall fins and a glass entrance lit from within — the first thing visitors see as evening falls over Abuja.",
    alt: "Concept rendering of The Museum of the Church at dusk with visitors walking toward the lit entrance",
  },
  {
    img: facadeSketch.url,
    group: "The building",
    title: "The front entrance",
    caption:
      "The concept sketch of the façade: pale stone, vertical fins and a cross of light above the doors.",
    alt: "Pencil sketch of the museum's stone façade and tall glass entrance",
  },
  {
    img: atrium.url,
    group: "The building",
    title: "The central atrium",
    caption:
      "Visitors enter a tall, light-filled hall. Galleries open on every side, with balconies above for reflection.",
    alt: "Pencil sketch of the museum atrium with gallery entrances on either side",
  },
  {
    img: lifeOfChrist.url,
    group: "Galleries",
    title: "The Life of Christ hall",
    caption:
      "Exhibition bays hold the Gospel story: a crucifixion painting above an open Bible, a crown of thorns, ancient books and a chalice.",
    alt: "Pencil sketch of a gallery hall with a crucifixion painting, display cases and an open Bible",
  },
  {
    img: historySketch.url,
    group: "Galleries",
    title: "Church History",
    caption:
      "Display cases of historic Bibles and documents trace the Church through the centuries, including its arrival in Nigeria.",
    alt: "Pencil sketch of the Church History gallery with display cases and large paintings",
  },
  {
    img: historyBright.url,
    group: "Galleries",
    title: "Church History, in daylight",
    caption:
      "A bright hall of manuscripts, portraits and stained glass, telling the story in four chapters: the early Church, the Reformation, the modern Church and global impact.",
    alt: "Coloured render of the Church History gallery with display cases, portraits and a stained-glass panel",
  },
  {
    img: historyReflection.url,
    group: "Galleries",
    title: "The gallery of reflection",
    caption:
      "The same gallery at low light, with benches and rugs so visitors can sit quietly with what they have seen.",
    alt: "Coloured render of the Church History gallery at low light with benches and illuminated display cases",
  },
  {
    img: faith.url,
    group: "Galleries",
    title: "The Story of Faith",
    caption:
      "A quiet room at the heart of the museum: an open Bible, a crown of thorns and a chalice beneath a single cross. Hope lives.",
    alt: "Pencil sketch of The Story of Faith gallery with a cross, an open Bible and artefacts in glass cases",
  },
  {
    img: glowOfFaith.url,
    group: "Galleries",
    title: "Glow of Faith",
    caption:
      "A backlit painting of Jesus with His disciples, lit so the room itself feels like dusk. Faith recognises the presence beyond the seen.",
    alt: "Coloured render of a gallery with a large backlit painting of Jesus among His disciples",
  },
  {
    img: prayerWallSketch.url,
    group: "Experiences",
    title: "The Prayer Wall, concept sketch",
    caption:
      "A twelve-metre mosaic of light: a prayer submitted at a kiosk or on a phone becomes a single particle in a living artwork.",
    alt: "Pencil sketch of the Prayer Wall installation with a large illuminated cross of light particles",
  },
  {
    img: prayerWallRender.url,
    group: "Experiences",
    title: "The Prayer Wall",
    caption:
      "The same wall as a finished render. Prayers are shown without names and cleared from public display every twenty-four hours.",
    alt: "Coloured render of the Prayer Wall, a twelve-metre digital mosaic of an illuminated cross",
  },
  {
    img: arMirror.url,
    group: "Experiences",
    title: "The AR Mirror",
    caption:
      "An interactive mirror that places visitors among the twelve disciples — Jesus shows us not only who we are, but who we can become.",
    alt: "Coloured render of the AR Mirror installation with an arched illuminated mirror and a wooden table of books",
  },
  {
    img: immersiveGallery.url,
    group: "Experiences",
    title: "The immersive gallery",
    caption:
      "An arched alcove with a glowing cross at its centre, ringed by touch screens where visitors choose their own path through the story.",
    alt: "Pencil sketch of an interactive gallery with a glowing cross in an arched alcove and visitor touch screens",
  },
  {
    img: immersiveTheatre.url,
    group: "Experiences",
    title: "The immersive theatre",
    caption:
      "A circular theatre with tiered seating and a full panorama, so the story is performed around the visitor rather than in front of them.",
    alt: "Pencil sketch of a circular immersive theatre with tiered seating and a panorama of a biblical landscape",
  },
  {
    img: blackBoxTheatre.url,
    group: "Experiences",
    title: "The Black Box Theatre",
    caption:
      "A 300-seat theatre beside the galleries for passion plays, gospel concerts, choir festivals and school performances.",
    alt: "Pencil sketch of a black box theatre auditorium with tiered seating and stage columns",
  },
];

export const GALLERY_SLIDES = SLIDES.filter((s) => s.group === "Galleries");
export const EXPERIENCE_SLIDES = SLIDES.filter((s) => s.group === "Experiences");
export const BUILDING_SLIDES = SLIDES.filter((s) => s.group === "The building");
