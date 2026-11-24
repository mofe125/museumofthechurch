// Every picture on the site, with its caption. Sketches and renders are split below.
import facade from "@/assets/museum_golden_facade.jpg.asset.json";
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
import churchHistoryNight from "@/assets/church_history_night.jpg.asset.json";
import blackBoxTheatreRender from "@/assets/black_box_theatre_render.jpg.asset.json";
import immersiveTheatreRender from "@/assets/immersive_theatre_render.jpg.asset.json";
import burningBush from "@/assets/burning_bush.jpg.asset.json";
import grandPianoAlcove from "@/assets/grand_piano_alcove.jpg.asset.json";

export type Slide = {
  img: string;
  group: string;
  title: string;
  caption: string;
  alt: string;
};

export const SLIDES: Slide[] = [
  {
    img: facade.url,
    group: "The building",
    title: "The front of the museum",
    caption:
      "Golden stone, tall carved columns and a glass entrance lit from within, with the museum's name set in stone above the doors.",
    alt: "Concept rendering of the front of The Museum of the Church with tall columns, trees and a lit glass entrance",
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
      "Visitors enter a tall, hall filled with light. Galleries open on every side, with balconies above for reflection.",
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
    alt: "Coloured render of the Church History gallery with display cases, portraits and a stained glass panel",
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
    img: churchHistoryNight.url,
    group: "Galleries",
    title: "Church History, after dark",
    caption:
      "The same gallery in low light: vitrines of open books and manuscripts, walls of portraits and documents, and the early Church on the far wall.",
    alt: "Coloured render of the Church History gallery at night with glass cases of open books and illuminated wall panels",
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
      "A mosaic of light twelve metres wide: a prayer submitted at a kiosk or on a phone becomes a single particle in a living artwork.",
    alt: "Pencil sketch of the Prayer Wall installation with a large illuminated cross of light particles",
  },
  {
    img: prayerWallRender.url,
    group: "Experiences",
    title: "The Prayer Wall",
    caption:
      "The same wall as a finished render. Prayers are shown without names and cleared from public display every 24 hours.",
    alt: "Coloured render of the Prayer Wall, a digital mosaic of an illuminated cross, twelve metres wide",
  },
  {
    img: arMirror.url,
    group: "Experiences",
    title: "The AR Mirror",
    caption:
      "An interactive mirror that places visitors among the twelve disciples. Jesus shows us not only who we are, but who we can become.",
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
    img: immersiveTheatreRender.url,
    group: "Experiences",
    title: "The immersive theatre, performed",
    caption:
      "The panorama brought to life: Christ reaching out to a follower, performed around the visitor on a screen that wraps all the way around.",
    alt: "Coloured render of a circular immersive theatre with an audience watching a panorama of Jesus reaching to a kneeling figure",
  },
  {
    img: blackBoxTheatreRender.url,
    group: "Experiences",
    title: "The Black Box Theatre, on stage",
    caption:
      "Stone blocks, pillars and draped cloth under warm lights, ready for a passion play, a gospel concert or a school performance.",
    alt: "Coloured render of the black box theatre with tiered seating and a lit stage set of stone blocks and pillars",
  },
  {
    img: burningBush.url,
    group: "Experiences",
    title: "The Burning Bush",
    caption:
      "A room of its own: a burning bush of light among rocks, with the words of Exodus 3:5: 'the place where you are standing is holy ground.'",
    alt: "Coloured render of an immersive gallery with a glowing burning bush sculpture in a curved alcove",
  },
  {
    img: grandPianoAlcove.url,
    group: "Experiences",
    title: "The Grand Piano Alcove",
    caption:
      "A black grand piano on a lit dais, with vitrines of sheet music beside it. Music, like faith, has the power to draw the soul closer to God.",
    alt: "Coloured render of a gallery alcove with a black grand piano on a glowing circular dais and a lit painting behind it",
  },
  {
    img: blackBoxTheatre.url,
    group: "Experiences",
    title: "The Black Box Theatre",
    caption:
      "A theatre of 300 seats beside the galleries for passion plays, gospel concerts, choir festivals and school performances.",
    alt: "Pencil sketch of a black box theatre auditorium with tiered seating and stage columns",
  },
];

export const GALLERY_SLIDES = SLIDES.filter((s) => s.group === "Galleries");
export const EXPERIENCE_SLIDES = SLIDES.filter((s) => s.group === "Experiences");
export const BUILDING_SLIDES = SLIDES.filter((s) => s.group === "The building");

/** The pencil sketches. They are shown in the zig-zag on Home, not in the Home slider. */
const SKETCH_IMGS = new Set<string>([
  facadeSketch.url,
  atrium.url,
  lifeOfChrist.url,
  historySketch.url,
  faith.url,
  immersiveGallery.url,
  prayerWallSketch.url,
  immersiveTheatre.url,
  blackBoxTheatre.url,
]);
export const SKETCH_SLIDES = SLIDES.filter((s) => SKETCH_IMGS.has(s.img));
/** Coloured renders only: what the Home slider shows. */
export const RENDER_SLIDES = SLIDES.filter((s) => !SKETCH_IMGS.has(s.img));
