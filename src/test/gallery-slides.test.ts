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
    expect(SLIDES).toHaveLength(20);
    expect(new Set(SLIDES.map((s) => s.img)).size).toBe(20);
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
    expect(BUILDING_SLIDES).toHaveLength(3);
    expect(GALLERY_SLIDES).toHaveLength(7);
    expect(EXPERIENCE_SLIDES).toHaveLength(10);
    expect(BUILDING_SLIDES.length + GALLERY_SLIDES.length + EXPERIENCE_SLIDES.length).toBe(
      SLIDES.length,
    );
  });

  it("keeps all nine pencil sketches out of the Home slider", () => {
    expect(SKETCH_SLIDES).toHaveLength(9);
    expect(RENDER_SLIDES).toHaveLength(11);
    for (const s of SKETCH_SLIDES) expect(RENDER_SLIDES.map((r) => r.img)).not.toContain(s.img);
  });
});
