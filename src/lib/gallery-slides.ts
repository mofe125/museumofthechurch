// Every picture on the site, with its caption. Sketches and renders are split below.
import facade from "@/assets/museum_golden_facade.jpg.asset.json";
import facadeSketch from "@/assets/museum_front_sketch.jpg.asset.json";
import cornerSketch from "@/assets/museum_corner_sketch.jpg.asset.json";
import cornerRender from "@/assets/museum_corner_render.jpg.asset.json";
import centralAtrium from "@/assets/central_atrium_render.jpg.asset.json";
import encounterSketch from "@/assets/hall_of_encounter_sketch.jpg.asset.json";
import emptyTombRender from "@/assets/empty_tomb_render.jpg.asset.json";
import emptyTombSketch from "@/assets/empty_tomb_sketch.jpg.asset.json";
import tenCommandments from "@/assets/ten_commandments_hall.jpg.asset.json";
import historySketch from "@/assets/church_history_gallery.jpg.asset.json";
import faith from "@/assets/story_of_faith_gallery.jpg.asset.json";
import lifeOfChrist from "@/assets/life_of_christ_hall.jpg.asset.json";
import historyBright from "@/assets/church_history_bright.jpg.asset.json";
import glowOfFaith from "@/assets/glow_of_faith.jpg.asset.json";
import prayerWallSketch from "@/assets/prayer_wall_sketch.jpg.asset.json";
import prayerWallRender from "@/assets/prayer_wall_render.jpg.asset.json";
import arMirror from "@/assets/ar_mirror.jpg.asset.json";
import immersiveGallery from "@/assets/immersive_gallery.jpg.asset.json";
import immersiveTheatre from "@/assets/immersive_theatre.jpg.asset.json";
import blackBoxTheatre from "@/assets/black_box_theatre.jpg.asset.json";
import blackBoxTheatreRender from "@/assets/black_box_theatre_render.jpg.asset.json";
import immersiveTheatreRender from "@/assets/immersive_theatre_render.jpg.asset.json";
import burningBush from "@/assets/burning_bush.jpg.asset.json";
import fathersOfFaith from "@/assets/fathers_of_faith.jpg.asset.json";
import zacchaeus from "@/assets/zacchaeus_tree.jpg.asset.json";
import grandPianoAlcove from "@/assets/grand_piano_alcove.jpg.asset.json";
import missionaries from "@/assets/missionaries_in_nigeria.png.asset.json";
import animalsOfCreation from "@/assets/animals_of_creation.jpg.asset.json";
import catholicChurch from "@/assets/catholic_church_updated.png.asset.json";
import gardenOfEden from "@/assets/childrens_garden_of_eden.png.asset.json";
import library from "@/assets/museum_library.jpg.asset.json";
import iconsGallery from "@/assets/icons_gallery_updated.jpg.asset.json";
import baptismCourt from "@/assets/baptism_court.jpg.asset.json";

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
      "The front drawn by hand: carved columns on either side, the museum's name set in stone and a tall glass entrance at the centre.",
    alt: "Pencil sketch of the front of the museum with carved columns, the museum's name above the doors and a tall glass entrance",
  },
  {
    img: cornerRender.url,
    group: "The building",
    title: "The museum from the corner",
    caption:
      "Seen from the corner, a long colonnade runs the length of the building under a crown of carved stone, lit warmly at its base.",
    alt: "Concept rendering of the museum seen from the corner, with a long row of columns under a blue evening sky",
  },
  {
    img: cornerSketch.url,
    group: "The building",
    title: "The colonnade, concept sketch",
    caption:
      "The same view in pencil: the entrance with the museum's name, and a row of columns stretching back along the side.",
    alt: "Pencil sketch of the museum from the corner with its entrance and a long row of columns",
  },
  {
    img: centralAtrium.url,
    group: "The building",
    title: "The central atrium",
    caption:
      "The heart of the museum: a marble hall of columns and gold, with a statue of Jesus with outstretched arms at the far end, paintings of His crown of thorns and His resurrection, and open books in glass cases along the way.",
    alt: "Coloured render of the museum's central atrium: a marble hall with columns, a white statue of Jesus with outstretched arms in an arched alcove, framed paintings and glass cases holding open books",
  },
  {
    img: encounterSketch.url,
    group: "The building",
    title: "The central atrium, concept sketch",
    caption:
      "Under a ring of light, Jesus reaches out to a seated follower, surrounded by statues and glass cases holding a cross, a Bible and a chalice.",
    alt: "Pencil sketch of a columned hall with a sculpture of Jesus speaking to a seated man beneath beams of light",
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
    img: tenCommandments.url,
    group: "Galleries",
    title: "The Ten Commandments",
    caption:
      "Two great tablets of stone carry the Ten Commandments, with a golden lampstand and the Ark of the Covenant shown in cases on either side.",
    alt: "Coloured render of a gallery with large stone tablets of the Ten Commandments, a golden menorah and a model of the Ark of the Covenant",
  },
  {
    img: zacchaeus.url,
    group: "Experiences",
    title: "Zacchaeus",
    caption:
      "Jesus calls Zacchaeus down from the sycamore tree, shown life size. Today salvation has come to this house (Luke 19:9).",
    alt: "Coloured render of a life size sculpture of Jesus reaching up to Zacchaeus sitting in a tree",
  },
  {
    img: emptyTombRender.url,
    group: "Experiences",
    title: "The empty tomb",
    caption:
      "Visitors walk into a garden tomb with its great stone rolled away and the grave clothes left behind. He is not here; He is risen.",
    alt: "Coloured render of a full size garden tomb with the round stone rolled aside and linen cloths inside",
  },
  {
    img: emptyTombSketch.url,
    group: "Experiences",
    title: "The empty tomb, concept sketch",
    caption:
      "The tomb in pencil, beside the museum's name on the wall: olive trees, the rolled stone and a quiet path inside.",
    alt: "Pencil sketch of the garden tomb with the stone rolled away and the museum's name on the wall beside it",
  },
  {
    img: fathersOfFaith.url,
    group: "Galleries",
    title: "Fathers of Faith",
    caption:
      "Portraits of the fathers of faith in Nigeria, honouring the men whose ministry has inspired generations. For we walk by faith, not by sight.",
    alt: "Coloured render of a dark gallery with tall portraits of Nigerian church leaders above an open Bible in a glass case",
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
    img: iconsGallery.url,
    group: "Galleries",
    title: "The Gallery of Icons",
    caption:
      "Icons of the Virgin and Child and of the saints, displayed in glass cases in a bright gallery. The Church's memory, kept in paint and gold leaf across the centuries.",
    alt: "Coloured render of a bright gallery of church icons displayed upright in glass cases on white pedestals, with gold framed icons on white walls",
  },
  {
    img: missionaries.url,
    group: "Galleries",
    title: "The Missionaries in Nigeria",
    caption:
      "A proposed exhibition exploring the missionary story in Nigeria through portraits, an open Bible and the legacy of faith, education and healthcare.",
    alt: "Concept rendering of the Missionaries in Nigeria exhibition with framed portraits, an open Bible in a glass case and a visitor bench",
  },
  {
    img: catholicChurch.url,
    group: "Galleries",
    title: "The Catholic Church",
    caption:
      "An exhibition of Catholic tradition, with an altar, a crucifix and a view of St. Peter's Basilica, reflecting a global family rooted in the teachings of Christ and the Apostles.",
    alt: "Concept rendering of a Catholic Church exhibition with an altar, crucifix, candles and a framed view of St. Peter's Basilica",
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
    img: gardenOfEden.url,
    group: "Experiences",
    title: "The children's gallery: Garden of Eden",
    caption:
      "A garden of discovery for children, bringing the creation story near through Adam and Eve, animals, a waterfall and displays about God's love and the first family.",
    alt: "Concept rendering of the children's Garden of Eden gallery with Adam and Eve beneath a fruit tree, animals, a waterfall and discovery screens",
  },
  {
    img: animalsOfCreation.url,
    group: "Experiences",
    title: "When God Spoke Through His Creation",
    caption:
      "The serpent, donkey, raven, great fish and dove bring together the biblical stories of animals that carried God's message.",
    alt: "Concept rendering of an exhibition titled When God Spoke Through His Creation, with a serpent, donkey, raven, great fish and dove on labelled pedestals",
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
    img: burningBush.url,
    group: "Experiences",
    title: "The Burning Bush",
    caption:
      "A room of its own: a burning bush of light among rocks, with the words of Exodus 3:5: 'the place where you are standing is holy ground.'",
    alt: "Coloured render of an immersive gallery with a glowing burning bush sculpture in a curved alcove",
  },
  {
    img: library.url,
    group: "Experiences",
    title: "The Library",
    caption:
      "A quiet reading room of tall shelves and long tables, with an historic Bible open in a glass case and the words of Psalm 119:105 on the wall: 'your word is a lamp to my feet and a light to my path.'",
    alt: "Coloured render of the museum library with tall white bookshelves, long wooden reading tables, an open historic Bible in a glass case and a backlit alcove holding a dove",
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
  {
    img: baptismCourt.url,
    group: "Experiences",
    title: "The Baptism Court",
    caption:
      "An open court at the front of the museum: a circular pool of clear water, benches in the shade and a wall carrying the words of Matthew 28:19, go and make disciples of all nations, baptising them.",
    alt: "Coloured render of the museum's baptism court with a circular pool of turquoise water, wooden benches, a feature wall with the museum's name and scripture set on the wall beside it",
  },
];

export const GALLERY_SLIDES = SLIDES.filter((s) => s.group === "Galleries");
export const EXPERIENCE_SLIDES = SLIDES.filter((s) => s.group === "Experiences");
export const BUILDING_SLIDES = SLIDES.filter((s) => s.group === "The building");

/** The pencil sketches. They are shown in the zig-zag on Home, not in the Home slider. */
const SKETCH_IMGS = new Set<string>([
  facadeSketch.url,
  cornerSketch.url,
  encounterSketch.url,
  lifeOfChrist.url,
  historySketch.url,
  faith.url,
  immersiveGallery.url,
  prayerWallSketch.url,
  immersiveTheatre.url,
  blackBoxTheatre.url,
  emptyTombSketch.url,
]);
export const SKETCH_SLIDES = SLIDES.filter((s) => SKETCH_IMGS.has(s.img));
/** Coloured renders only: what the Home slider shows. */
export const RENDER_SLIDES = SLIDES.filter((s) => !SKETCH_IMGS.has(s.img));
