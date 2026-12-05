// Shared site facts: one edit here updates every page.
export const SITE = {
  name: "The Museum of the Church",
  city: "Abuja, Nigeria",
  email: "info@museumofthechurch.com",
  tagline: "What we have seen, what we have felt, what we have handled",
  ideaCredit: "This idea is the sole innovation of Jesunimofe Henry-Adelegan",
} as const;

// States that border the FCT, with the direction they lie from Abuja.
export const NEIGHBOURING_STATES = [
  { name: "Kaduna", direction: "north" },
  { name: "Niger", direction: "west" },
  { name: "Kogi", direction: "southwest" },
  { name: "Nasarawa", direction: "southeast" },
] as const;

/** "Kaduna to the north, Niger to the west, Kogi to the southwest and Nasarawa to the southeast" */
export function neighbouringStatesSentence() {
  const parts = NEIGHBOURING_STATES.map((s) => `${s.name} to the ${s.direction}`);
  return `${parts.slice(0, -1).join(", ")} and ${parts[parts.length - 1]}`;
}

export type SupportOption = {
  id: "donation" | "sponsorship" | "partnership";
  label: string;
  title: string;
  summary: string;
  points: string[];
};

export const SUPPORT_OPTIONS: SupportOption[] = [
  {
    id: "donation",
    label: "Give",
    title: "Donations",
    summary:
      "Individual gifts of every size help fund the design, land and first galleries of the museum.",
    points: ["Single or monthly gifts", "Gifts in honour of a loved one", "Founding donor recognition"],
  },
  {
    id: "sponsorship",
    label: "Sponsor",
    title: "Corporate sponsorship",
    summary:
      "Companies can sponsor a gallery, an exhibit or an education programme and be named alongside it.",
    points: ["Named gallery and exhibit sponsorship", "Education and schools programmes", "Visible recognition on site"],
  },
  {
    id: "partnership",
    label: "Partner",
    title: "Church partnerships",
    summary:
      "Churches and denominations can partner with us to tell their story and share in building the museum.",
    points: ["Share archives, artefacts and stories", "Congregation giving drives", "A place in the Church History gallery"],
  },
];

export function supportMailto(subject: string, body: string) {
  return `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export const SPONSORSHIP_TIERS = [
  {
    id: "legacy-patron",
    name: "Legacy Patron",
    amountNgn: 500_000_000,
    andAbove: true,
    summary: "Help lay the foundation for a lasting home for the story of the Church.",
  },
  {
    id: "heritage-partner",
    name: "Heritage Partner",
    amountNgn: 250_000_000,
    andAbove: false,
    summary: "Help preserve the art, artefacts and stories of our faith for generations to come.",
  },
  {
    id: "faith-builder",
    name: "Faith Builder",
    amountNgn: 100_000_000,
    andAbove: false,
    summary: "Help bring the museum vision closer, so our faith can be seen, felt and handled.",
  },
] as const;

export function sponsorshipAmount(tier: (typeof SPONSORSHIP_TIERS)[number]) {
  return `₦${(tier.amountNgn / 1_000_000).toLocaleString("en-NG")} million${tier.andAbove ? " and above" : ""}`;
}

/* ---------- The two museums and what they cost ---------- */

/** Budgets are specific to each proposed location. */
export const ABUJA_COST_USD = 120_000_000;
export const DUBAI_COST_USD = 120_000_000;

/** What each museum's budget covers. */
export const COST_INCLUDES = [
  "Land",
  "Building",
  "Art commissioning",
  "Installations",
  "Post building costs",
] as const;

export type MuseumSite = { city: string; country: string; costUsd: number; note: string };

export const MUSEUMS: MuseumSite[] = [
  {
    city: "Abuja",
    country: "Nigeria",
    costUsd: ABUJA_COST_USD,
    note: "The first museum, in the centre of Nigeria and the doorway to the North.",
  },
  {
    city: "Dubai",
    country: "United Arab Emirates",
    costUsd: DUBAI_COST_USD,
    note: "The second museum, in an Islamic inclined land at the crossroads of the world.",
  },
];

export const TOTAL_COST_USD = MUSEUMS.reduce((sum, m) => sum + m.costUsd, 0);

/** 40_000_000 -> "$40 million" */
export function formatUsdMillions(usd: number) {
  return `$${(usd / 1_000_000).toLocaleString("en-US")} million`;
}

export const WHY_DUBAI = [
  {
    t: "An Islamic inclined land",
    d: "Like Northern Nigeria, the region around Dubai is largely Muslim. A museum there lets people who may never step into a church meet the story of Jesus in a quiet, respectful place.",
  },
  {
    t: "Christians far from home",
    d: "Many Christians from Nigeria, India, the Philippines and beyond live and work in the Gulf. The museum gives them a place to bring their families and friends.",
  },
  {
    t: "The crossroads of the world",
    d: "Dubai's airport is one of the busiest on earth, and millions of travellers pass through the city every year from Africa, Asia, Europe and the Middle East.",
  },
] as const;
