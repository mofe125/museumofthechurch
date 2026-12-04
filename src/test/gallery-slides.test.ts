import { describe, expect, it } from "vitest";
import {
  BUILDING_SLIDES,
  EXPERIENCE_SLIDES,
  GALLERY_SLIDES,
  RENDER_SLIDES,
  SKETCH_SLIDES,
  SLIDES,
} from "@/lib/gallery-slides";

const renderTitles = () => RENDER_SLIDES.map((s) => s.title);

describe("gallery slider pictures", () => {
  it("shows every uploaded picture exactly once", () => {
    expect(SLIDES).toHaveLength(38);
    expect(new Set(SLIDES.map((s) => s.img)).size).toBe(38);
  });

  it("gives every slide a caption, alt text and a real picture", () => {
    for (const s of SLIDES) {
      expect(s.title.trim().length).toBeGreaterThan(0);
      expect(s.caption.trim().length).toBeGreaterThan(0);
      expect(s.alt.trim().length).toBeGreaterThan(0);
      expect(s.img).toMatch(/\/assets\/images\/.+\.(jpg|png)/);
    }
  });

  it("splits into the three groups the pages show", () => {
    expect(BUILDING_SLIDES).toHaveLength(6);
    expect(GALLERY_SLIDES).toHaveLength(20);
    expect(EXPERIENCE_SLIDES).toHaveLength(12);
    expect(BUILDING_SLIDES.length + GALLERY_SLIDES.length + EXPERIENCE_SLIDES.length).toBe(
      SLIDES.length,
    );
  });

  it("keeps all eleven pencil sketches out of the Home slider", () => {
    expect(SKETCH_SLIDES).toHaveLength(11);
    expect(RENDER_SLIDES).toHaveLength(27);
    for (const s of SKETCH_SLIDES) expect(RENDER_SLIDES.map((r) => r.img)).not.toContain(s.img);
  });
});

describe("slider section order", () => {
  it("runs exterior, church history, Jesus, Nigerian history, tech, children, piano, theatre, baptism", () => {
    expect(renderTitles()).toEqual([
      "The front of the museum",
      "The museum from the corner",
      "The central atrium",
      "Church History, in daylight",
      "The Ancient Scrolls",
      "The Gallery of Icons",
      "The Catholic Church",
      "The Library",
      "The Ten Commandments",
      "The Holy Land",
      "Zacchaeus",
      "The empty tomb",
      "The Burial of Jesus",
      "Glow of Faith",
      "The Burning Bush",
      "The Missionaries in Nigeria",
      "Christianity in Africa",
      "The Churches and Movements",
      "Fathers of Faith",
      "The Prayer Wall",
      "The AR Mirror",
      "The children's gallery: Garden of Eden",
      "When God Spoke Through His Creation",
      "The Grand Piano Alcove",
      "The immersive theatre, performed",
      "The Black Box Theatre, on stage",
      "The Baptism Court",
    ]);
  });

  it("shows the Church History gallery once in the Home slider", () => {
    const titles = renderTitles();
    expect(titles.filter((t) => t.startsWith("Church History"))).toEqual([
      "Church History, in daylight",
    ]);
    expect(titles).not.toContain("Church History, after dark");
    expect(titles).not.toContain("The gallery of reflection");
  });

  it("puts the burial of Jesus straight after the empty tomb", () => {
    const titles = renderTitles();
    expect(titles.indexOf("The empty tomb") + 1).toBe(titles.indexOf("The Burial of Jesus"));
  });

  it("keeps the children's gallery pictures together before the piano", () => {
    for (const slides of [RENDER_SLIDES, EXPERIENCE_SLIDES]) {
      const titles = slides.map((s) => s.title);
      const edenIndex = titles.indexOf("The children's gallery: Garden of Eden");
      expect(edenIndex).toBeGreaterThan(-1);
      expect(titles.slice(edenIndex + 1, edenIndex + 3)).toEqual([
        "When God Spoke Through His Creation",
        "The Grand Piano Alcove",
      ]);
    }
  });

  it("ends with the baptism court", () => {
    const titles = renderTitles();
    expect(titles[titles.length - 1]).toBe("The Baptism Court");
    expect(SLIDES.at(-1)?.title).toBe("The Baptism Court");
  });

  it("removes the journey of faith picture from all slider groups", () => {
    expect(SLIDES.some((s) => s.img.includes("journey_of_faith"))).toBe(false);
  });
});
