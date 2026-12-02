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
    expect(SLIDES).toHaveLength(33);
    expect(new Set(SLIDES.map((s) => s.img)).size).toBe(33);
  });

  it("gives every slide a caption, alt text and a real picture", () => {
    for (const s of SLIDES) {
      expect(s.title.trim().length).toBeGreaterThan(0);
      expect(s.caption.trim().length).toBeGreaterThan(0);
      expect(s.alt.trim().length).toBeGreaterThan(0);
      expect(s.img).toMatch(/^\/__l5e\/assets-v1\//);
    }
  });

  it("splits into the three groups the pages show", () => {
    expect(BUILDING_SLIDES).toHaveLength(6);
    expect(GALLERY_SLIDES).toHaveLength(10);
    expect(EXPERIENCE_SLIDES).toHaveLength(17);
    expect(BUILDING_SLIDES.length + GALLERY_SLIDES.length + EXPERIENCE_SLIDES.length).toBe(
      SLIDES.length,
    );
  });

  it("keeps all eleven pencil sketches out of the Home slider", () => {
    expect(SKETCH_SLIDES).toHaveLength(11);
    expect(RENDER_SLIDES).toHaveLength(22);
    for (const s of SKETCH_SLIDES) expect(RENDER_SLIDES.map((r) => r.img)).not.toContain(s.img);
  });
});

describe("revised museum pictures", () => {
  it("places the icons gallery and remaining new displays immediately after Church History", () => {
    const titles = renderTitles();
    const historyIndex = titles.indexOf("Church History, in daylight");
    expect(titles.slice(historyIndex + 1, historyIndex + 4)).toEqual([
      "The Gallery of Icons",
      "The Missionaries in Nigeria",
      "The Catholic Church",
    ]);
  });

  it("places the animals of creation picture straight after Garden of Eden", () => {
    for (const slides of [RENDER_SLIDES, EXPERIENCE_SLIDES]) {
      const titles = slides.map((s) => s.title);
      const edenIndex = titles.indexOf("The children's gallery: Garden of Eden");
      expect(edenIndex).toBeGreaterThan(-1);
      expect(titles.slice(edenIndex + 1, edenIndex + 3)).toEqual([
        "When God Spoke Through His Creation",
        "The AR Mirror",
      ]);
    }
  });

  it("removes the journey of faith picture from all slider groups", async () => {
    const journey = await import("@/assets/journey_of_faith.png.asset.json");
    expect(SLIDES.some((s) => s.img === journey.default.url)).toBe(false);
  });

  it("shows the new atrium render as the central atrium, straight after the side view", async () => {
    const atrium = await import("@/assets/central_atrium_render.jpg.asset.json");
    const encounter = await import("@/assets/hall_of_encounter_sketch.jpg.asset.json");
    const oldAtrium = await import("@/assets/museum_atrium_sketch.jpg.asset.json");
    expect(SLIDES.filter((s) => s.title === "The central atrium").map((s) => s.img)).toEqual([
      atrium.default.url,
    ]);
    expect(SLIDES.filter((s) => s.title === "The central atrium, concept sketch").map((s) => s.img)).toEqual([
      encounter.default.url,
    ]);
    expect(SLIDES.some((s) => s.img === oldAtrium.default.url)).toBe(false);
    const titles = renderTitles();
    expect(titles.slice(1, 3)).toEqual(["The museum from the corner", "The central atrium"]);
  });

  it("puts Zacchaeus and then the tomb straight after the Ten Commandments", () => {
    const titles = renderTitles();
    expect(titles.indexOf("The Ten Commandments")).toBe(3);
    expect(titles.slice(3, 6)).toEqual(["The Ten Commandments", "Zacchaeus", "The empty tomb"]);
  });

  it("puts Fathers of Faith straight before Church History", () => {
    const titles = renderTitles();
    expect(titles.indexOf("Fathers of Faith") + 1).toBe(titles.indexOf("Church History, in daylight"));
  });

  it("shows the Church History gallery once in the Home slider", () => {
    const titles = renderTitles();
    expect(titles.filter((t) => t.startsWith("Church History"))).toEqual(["Church History, in daylight"]);
    expect(titles).not.toContain("Church History, after dark");
    expect(titles).not.toContain("The gallery of reflection");
  });

  it("keeps the tomb before the piano and puts the baptism court last", () => {
    const titles = renderTitles();
    expect(titles.indexOf("The empty tomb")).toBeLessThan(titles.indexOf("The Grand Piano Alcove"));
    expect(titles[titles.length - 1]).toBe("The Baptism Court");
    expect(SLIDES.at(-1)?.title).toBe("The Baptism Court");
  });

  it("puts the library straight before the theatre and the piano", () => {
    const titles = renderTitles();
    const libraryIndex = titles.indexOf("The Library");
    expect(libraryIndex).toBeGreaterThan(-1);
    expect(titles.slice(libraryIndex + 1, libraryIndex + 3)).toEqual([
      "The Black Box Theatre, on stage",
      "The Grand Piano Alcove",
    ]);
    const experiences = EXPERIENCE_SLIDES.map((s) => s.title);
    expect(experiences.indexOf("The Library") + 1).toBe(
      experiences.indexOf("The Black Box Theatre, on stage"),
    );
  });
});
