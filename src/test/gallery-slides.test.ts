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
    expect(SLIDES).toHaveLength(44);
    expect(new Set(SLIDES.map((s) => s.img)).size).toBe(44);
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
    expect(GALLERY_SLIDES).toHaveLength(16);
    expect(EXPERIENCE_SLIDES).toHaveLength(22);
    expect(BUILDING_SLIDES.length + GALLERY_SLIDES.length + EXPERIENCE_SLIDES.length).toBe(
      SLIDES.length,
    );
  });

  it("keeps all eleven pencil sketches out of the Home slider", () => {
    expect(SKETCH_SLIDES).toHaveLength(11);
    expect(RENDER_SLIDES).toHaveLength(33);
    for (const s of SKETCH_SLIDES) expect(RENDER_SLIDES.map((r) => r.img)).not.toContain(s.img);
  });
});

describe("slider section order", () => {
  it("places the Holy Land immediately before the Gallery of Icons", () => {
    for (const slides of [RENDER_SLIDES, GALLERY_SLIDES]) {
      const titles = slides.map((slide) => slide.title);
      const index = titles.indexOf("The Gallery of Icons");
      expect(index).toBeGreaterThan(0);
      expect(titles[index - 1]).toBe("The Holy Land");
    }
  });

  it("places the Catholic Church immediately after the Ancient Scrolls", () => {
    for (const slides of [RENDER_SLIDES, GALLERY_SLIDES]) {
      const titles = slides.map((slide) => slide.title);
      const index = titles.indexOf("The Ancient Scrolls");
      expect(index).toBeGreaterThan(-1);
      expect(titles[index + 1]).toBe("The Catholic Church");
    }
  });

  it("places Glow of Faith immediately after Zacchaeus", () => {
    for (const slides of [SLIDES, RENDER_SLIDES]) {
      const titles = slides.map((slide) => slide.title);
      const index = titles.indexOf("Zacchaeus");
      expect(index).toBeGreaterThan(-1);
      expect(titles[index + 1]).toBe("Glow of Faith");
    }
  });

  it("orders Africa, both Fathers of Faith pictures, Missionaries and Churches and Movements", () => {
    for (const slides of [RENDER_SLIDES, GALLERY_SLIDES]) {
      const index = slides.findIndex((slide) => slide.img.includes("christianity_in_africa.jpg"));
      expect(index).toBeGreaterThan(-1);
      expect(slides[index + 1]?.img).toContain("fathers_of_faith_portraits.jpg");
      expect(slides[index + 2]?.img).toContain("fathers_of_faith.jpg");
      expect(slides[index + 3]?.img).toContain("missionaries_in_nigeria.jpg");
      expect(slides[index + 4]?.img).toContain("churches_and_movements.jpg");
    }
  });
  it("places the new portraits immediately before Fathers of Faith in Nigeria", () => {
    for (const slides of [RENDER_SLIDES, GALLERY_SLIDES]) {
      const index = slides.findIndex((slide) => slide.img.includes("fathers_of_faith.jpg"));
      expect(index).toBeGreaterThan(0);
      expect(slides[index - 1]?.img).toContain("fathers_of_faith_portraits.jpg");
    }
  });
  it("preserves the previous order with new pictures inserted and gift shops at the end", () => {
    expect(renderTitles()).toEqual([
      "The front of the museum",
      "The museum from the corner",
      "The central atrium",
      "The Ten Commandments",
      "The Ark of the Covenant",
      "Zacchaeus",
      "Glow of Faith",
      "The empty tomb",
      "The Burial of Jesus",
      "Church History, in daylight",
      "The Holy Land",
      "The Gallery of Icons",
      "The Ancient Scrolls",
      "The Catholic Church",
      "Christianity in Africa",
      "Fathers of Faith, inspiring generations",
      "Fathers of Faith",
      "The Missionaries in Nigeria",
      "The Churches and Movements",
      "The children's gallery: Garden of Eden",
      "When God Spoke Through His Creation",
      "The Prayer Wall",
      "The AR Mirror",
      "The immersive theatre, performed",
      "The Burning Bush",
      "The Vision of Isaiah",
      "The Library",
      "The Chapel",
      "The Black Box Theatre, on stage",
      "The Grand Piano Alcove",
      "The Baptism Court",
      "The Gift Shop",
      "Inside the Gift Shop",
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

  it("keeps the children's gallery pictures together before the AR Mirror", () => {
    for (const slides of [RENDER_SLIDES, EXPERIENCE_SLIDES]) {
      const titles = slides.map((s) => s.title);
      const edenIndex = titles.indexOf("The children's gallery: Garden of Eden");
      expect(edenIndex).toBeGreaterThan(-1);
      expect(titles.slice(edenIndex + 1, edenIndex + 4)).toEqual([
        "When God Spoke Through His Creation",
        "The Prayer Wall",
        "The AR Mirror",
      ]);
    }
  });

  it("places the Prayer Wall directly after When God Spoke Through His Creation", () => {
    for (const slides of [RENDER_SLIDES, EXPERIENCE_SLIDES]) {
      const titles = slides.map((slide) => slide.title);
      const index = titles.indexOf("When God Spoke Through His Creation");
      expect(index).toBeGreaterThan(-1);
      expect(titles[index + 1]).toBe("The Prayer Wall");
    }
  });

  it("places the gift shops after the baptism court at the end", () => {
    const titles = renderTitles();
    expect(titles.slice(-3)).toEqual(["The Baptism Court", "The Gift Shop", "Inside the Gift Shop"]);
    expect(SLIDES.at(-1)?.title).toBe("Inside the Gift Shop");
  });

  it("adds the Ark immediately after the Ten Commandments in gallery and Home sliders", () => {
    for (const slides of [RENDER_SLIDES, GALLERY_SLIDES]) {
      const index = slides.findIndex((slide) => slide.img.includes("ten_commandments_hall"));
      expect(index).toBeGreaterThan(-1);
      expect(slides[index + 1]?.img).toContain("ark_of_the_covenant.jpg");
    }
  });

  it("removes the journey of faith picture from all slider groups", () => {
    expect(SLIDES.some((s) => s.img.includes("journey_of_faith"))).toBe(false);
  });

  it("places Isaiah immediately before the Library in Home and experience sliders", () => {
    for (const slides of [RENDER_SLIDES, EXPERIENCE_SLIDES]) {
      const index = slides.findIndex((slide) => slide.img.includes("museum_library.jpg"));
      expect(index).toBeGreaterThan(0);
      expect(slides[index - 1]?.img).toContain("vision_of_isaiah.jpg");
    }
  });

  it("places the Chapel immediately after the Library in Home and experience sliders", () => {
    for (const slides of [RENDER_SLIDES, EXPERIENCE_SLIDES]) {
      const index = slides.findIndex((slide) => slide.img.includes("museum_library.jpg"));
      expect(index).toBeGreaterThan(-1);
      expect(slides[index + 1]?.img).toContain("museum_chapel.jpg");
    }
  });
});
