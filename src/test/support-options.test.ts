import { describe, expect, it } from "vitest";
import { SUPPORT_OPTIONS, neighbouringStatesSentence } from "@/lib/site";

describe("support options", () => {
  it("offers exactly donations, corporate sponsorship and church partnerships", () => {
    expect(SUPPORT_OPTIONS.map((o) => o.title)).toEqual([
      "Donations",
      "Corporate sponsorship",
      "Church partnerships",
    ]);
  });
});

describe("neighbouring states", () => {
  it("names the four states around Abuja with their directions", () => {
    expect(neighbouringStatesSentence()).toBe(
      "Kaduna to the north, Niger to the west, Kogi to the southwest and Nasarawa to the southeast",
    );
  });
});

describe("museum budgets", () => {
  it("budgets Abuja at $120 million", async () => {
    const { MUSEUMS } = await import("@/lib/site");
    expect(MUSEUMS.find((m) => m.city === "Abuja")?.costUsd).toBe(120_000_000);
  });

  it("budgets Dubai at $120 million", async () => {
    const { MUSEUMS } = await import("@/lib/site");
    expect(MUSEUMS.find((m) => m.city === "Dubai")?.costUsd).toBe(120_000_000);
  });

  it("adds up to $240 million for both", async () => {
    const { TOTAL_COST_USD } = await import("@/lib/site");
    expect(TOTAL_COST_USD).toBe(240_000_000);
  });

  it("covers land, building, art commissioning, installations and post-building costs", async () => {
    const { COST_INCLUDES } = await import("@/lib/site");
    expect([...COST_INCLUDES].sort()).toEqual(
      ["Art commissioning", "Building", "Installations", "Land", "Post building costs"],
    );
  });
});

describe("contact email", () => {
  it("is info@museumofthechurch.com", async () => {
    const { SITE } = await import("@/lib/site");
    expect(SITE.email).toBe("info@museumofthechurch.com");
  });
});

describe("Dubai reasons", () => {
  it("keeps the three strongest reasons", async () => {
    const { WHY_DUBAI } = await import("@/lib/site");
    expect(WHY_DUBAI).toHaveLength(3);
  });
});
