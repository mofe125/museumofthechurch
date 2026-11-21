import { describe, expect, it } from "vitest";
import { SUPPORT_OPTIONS } from "@/lib/site";

describe("support options", () => {
  it("offers exactly donations, corporate sponsorship and church partnerships", () => {
    expect(SUPPORT_OPTIONS.map((o) => o.title)).toEqual([
      "Donations",
      "Corporate sponsorship",
      "Church partnerships",
    ]);
  });
});
