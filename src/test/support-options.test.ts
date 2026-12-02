import { describe, expect, it } from "vitest";
import { SPONSORSHIP_TIERS, SUPPORT_OPTIONS, neighbouringStatesSentence, sponsorshipAmount, supportMailto } from "@/lib/site";

describe("sponsorship amounts", () => {
  it("offers a ₦500 million and above tier", () => {
    const tier = SPONSORSHIP_TIERS.find((t) => t.id === "legacy-patron");
    expect(tier?.amountNgn).toBe(500_000_000);
    expect(tier?.andAbove).toBe(true);
  });

  it("offers a ₦250 million tier", () => {
    const tier = SPONSORSHIP_TIERS.find((t) => t.id === "heritage-partner");
    expect(tier?.amountNgn).toBe(250_000_000);
    expect(tier?.andAbove).toBe(false);
  });

  it("offers a ₦100 million tier", () => {
    const tier = SPONSORSHIP_TIERS.find((t) => t.id === "faith-builder");
    expect(tier?.amountNgn).toBe(100_000_000);
    expect(tier?.andAbove).toBe(false);
  });

  it("includes the selected tier and naira amount in its email enquiry", () => {
    const tier = SPONSORSHIP_TIERS[0];
    const href = supportMailto(`Sponsorship: ${tier.name}`, sponsorshipAmount(tier));
    const query = new URLSearchParams(href.split("?")[1]);
    expect(href.startsWith("mailto:info@museumofthechurch.com?")).toBe(true);
    expect(query.get("subject")).toBe("Sponsorship: Legacy Patron");
    expect(query.get("body")).toBe("₦500 million and above");
  });
});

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
