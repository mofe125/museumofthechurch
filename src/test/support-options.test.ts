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
