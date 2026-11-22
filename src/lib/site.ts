// Shared site facts. Update the contact email here once confirmed.
export const SITE = {
  name: "The Museum of the Church",
  city: "Abuja, Nigeria",
  email: "info@museumofthechurch.org",
  tagline: "What we have seen, what we have felt, what we have handled",
} as const;

// States that border the FCT, with the direction they lie from Abuja.
export const NEIGHBOURING_STATES = [
  { name: "Kaduna", direction: "north" },
  { name: "Niger", direction: "west" },
  { name: "Kogi", direction: "south-west" },
  { name: "Nasarawa", direction: "south-east" },
] as const;

/** "Kaduna to the north, Niger to the west, Kogi to the south-west and Nasarawa to the south-east" */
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
    points: ["One-time or monthly gifts", "Gifts in honour of a loved one", "Founding donor recognition"],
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
