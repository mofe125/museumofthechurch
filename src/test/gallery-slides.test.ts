import { describe, expect, it } from "vitest";
import {
  BUILDING_SLIDES,
  EXPERIENCE_SLIDES,
  GALLERY_SLIDES,
  RENDER_SLIDES,
  SKETCH_SLIDES,
  SLIDES,
} from "@/lib/gallery-slides";

describe("gallery slider pictures", () => {
  it("shows every uploaded picture exactly once", () => {
    expect(SLIDES).toHaveLength(27);
    expect(new Set(SLIDES.map((s) => s.img)).size).toBe(27);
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
    expect(BUILDING_SLIDES).toHaveLength(5);
    expect(GALLERY_SLIDES).toHaveLength(9);
    expect(EXPERIENCE_SLIDES).toHaveLength(13);
    expect(BUILDING_SLIDES.length + GALLERY_SLIDES.length + EXPERIENCE_SLIDES.length).toBe(
      SLIDES.length,
    );
  });

  it("keeps all eleven pencil sketches out of the Home slider", () => {
    expect(SKETCH_SLIDES).toHaveLength(11);
    expect(RENDER_SLIDES).toHaveLength(16);
    for (const s of SKETCH_SLIDES) expect(RENDER_SLIDES.map((r) => r.img)).not.toContain(s.img);
  });
});

describe("revised museum pictures", () => {
  it("uses the encounter picture as the only central atrium", async () => {
    const encounter = await import("@/assets/hall_of_encounter_sketch.jpg.asset.json");
    const oldAtrium = await import("@/assets/museum_atrium_sketch.jpg.asset.json");
    expect(SLIDES.filter((s) => s.title === "The central atrium").map((s) => s.img)).toEqual([encounter.default.url]);
    expect(SLIDES.some((s) => s.img === oldAtrium.default.url)).toBe(false);
  });
  it("puts the empty tomb second in the Home slider and first among experiences", () => {
    expect(RENDER_SLIDES[1]?.title).toBe("The empty tomb");
    expect(EXPERIENCE_SLIDES[0]?.title).toBe("The empty tomb");
  });
});
