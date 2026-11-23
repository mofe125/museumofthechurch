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
      "Kaduna to the north, Niger to the west, Kogi to the south-west and Nasarawa to the south-east",
    );
  });
});

describe("museum budgets", () => {
  it("costs $40 million for each museum, in Abuja and Dubai", async () => {
    const { MUSEUMS, formatUsdMillions } = await import("@/lib/site");
    expect(MUSEUMS.map((m) => m.city)).toEqual(["Abuja", "Dubai"]);
    for (const m of MUSEUMS) expect(formatUsdMillions(m.costUsd)).toBe("$40 million");
  });

  it("adds up to $80 million for both", async () => {
    const { TOTAL_COST_USD } = await import("@/lib/site");
    expect(TOTAL_COST_USD).toBe(80_000_000);
  });

  it("covers land, building, art commissioning, installations and post-building costs", async () => {
    const { COST_INCLUDES } = await import("@/lib/site");
    expect([...COST_INCLUDES].sort()).toEqual(
      ["Art commissioning", "Building", "Installations", "Land", "Post-building costs"],
    );
  });
});

describe("contact email", () => {
  it("is info@museumofthechurch.com", async () => {
    const { SITE } = await import("@/lib/site");
    expect(SITE.email).toBe("info@museumofthechurch.com");
  });
});
