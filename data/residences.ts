/**
 * Home Punda — 3 floors of residences, between Prinsenstraat 84 and Wolkstraat.
 *
 * EACH FLOOR is sold either as:
 *   - TWO half-floor residences of ~150 m² (units A and B), or
 *   - ONE full-floor residence of ~300 m² (the same two units combined).
 *
 * The site renders both options per floor; final configuration is decided
 * during pre-sales.
 *
 * EDIT THIS FILE to update pricing, availability, copy, or imagery.
 *
 * Pricing (USD) — half-floor (150 m²) units:
 *   Floor 1 (entry):  $520,786.52  (1A)  /  $548,921.40  (1B)
 *   Floor 2 (mid):    $694,382.02  (2A)  /  $721,540.18  (2B)
 *   Floor 3 (top):    $882,450.00  (3A)  /  $954,775.28  (3B)
 *
 * Full-floor (300 m²) prices default to the sum of the two units.
 *
 * `gallery` and `floorPlan*` use Unsplash placeholders — replace with real renders.
 */

export type Status = "Available" | "Reserved" | "Sold";

/** A 150 m² half-floor unit. Two per floor. */
export interface HalfFloorUnit {
  code: "A" | "B";
  name: string;          // "Residence 1A"
  status: Status;
  priceUsd: number;
  beds: number;
  baths: number;
  balcony: string;
  parking: string;
  shortDescription: string;
}

/** The combined 300 m² option for an entire floor. */
export interface FullFloorOption {
  name: string;          // "Residence 1 · Full Floor"
  status: Status;        // Available only if BOTH half-floor units are Available
  priceUsd: number;
  beds: number;
  baths: number;
  balcony: string;
  parking: string;
  shortDescription: string;
}

/** A whole floor of the building. */
export interface Floor {
  slug: string;          // "floor-1"
  number: 1 | 2 | 3;
  label: string;         // "Entry level" | "Mid floor" | "Top floor"
  shortDescription: string;
  description: string;
  sizeSqmHalf: 150;
  sizeSqmFull: 300;
  features: string[];    // applies to both half- and full-floor variants
  gallery: string[];
  floorPlanHalf: string; // diagram showing the two-unit split
  floorPlanFull: string; // diagram showing the combined 300 m² layout
  units: [HalfFloorUnit, HalfFloorUnit];
  fullFloor: FullFloorOption;
  accent: "forest";
}

// Placeholder gallery sources (Unsplash). Replace with project photography / renders.
const g = (id: string) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1600&q=80`;

// Status of a full-floor option = the "weakest" status of the two half units.
const fullStatus = (a: Status, b: Status): Status => {
  if (a === "Sold" || b === "Sold") return "Sold";
  if (a === "Reserved" || b === "Reserved") return "Reserved";
  return "Available";
};

const sharedFeatures = [
  "Open-plan living with kitchen island",
  "European oak floors throughout",
  "3.00 m ceiling heights",
  "Loggia 20–24 m² with planters & irrigation tap",
  "Smart climate control · all-electric",
  "Private elevator access · own parking space",
  "Acoustic-premium walls between residences",
  "Heritage façade restored per UNESCO bufferzone guidance"
];

export const floors: Floor[] = [
  {
    slug: "floor-1",
    number: 1,
    label: "Entry level",
    shortDescription:
      "The entry-level floor — bright residences with the calm of being one flight up from the street.",
    description:
      "One flight up from the Prinsenstraat shopfronts. Two residences of approximately 150 m², or one full-floor residence of approximately 300 m².",
    sizeSqmHalf: 150,
    sizeSqmFull: 300,
    features: sharedFeatures,
    gallery: [
      g("photo-1505691938895-1758d7feb511"),
      g("photo-1505693416388-ac5ce068fe85"),
      g("photo-1502672260266-1c1ef2d93688")
    ],
    floorPlanHalf: g("photo-1503387762-592deb58ef4e"),
    floorPlanFull: g("photo-1503387762-592deb58ef4e"),
    units: [
      {
        code: "A",
        name: "Residence 1A",
        status: "Available",
        priceUsd: 520786.52,
        beds: 2,
        baths: 2,
        balcony: "Private loggia, 20 m²",
        parking: "1 private parking space",
        shortDescription:
          "Half-floor residence on the entry level — open-plan living, two bedrooms, and a private loggia."
      },
      {
        code: "B",
        name: "Residence 1B",
        status: "Available",
        priceUsd: 548921.40,
        beds: 2,
        baths: 2,
        balcony: "Private loggia, 22 m²",
        parking: "1 private parking space",
        shortDescription:
          "Half-floor residence on the entry level — slightly larger plan with a longer loggia."
      }
    ],
    fullFloor: {
      name: "Residence 1 · Full Floor",
      status: fullStatus("Available", "Available"),
      priceUsd: 1069707.92,
      beds: 4,
      baths: 4,
      balcony: "Two private loggias · 42 m² combined",
      parking: "2 private parking spaces",
      shortDescription:
        "The full entry-level floor as one residence — approximately 300 m² of continuous living space."
    },
    accent: "forest"
  },
  {
    slug: "floor-2",
    number: 2,
    label: "Mid floor",
    shortDescription:
      "The middle floor — elevated views across Punda’s painted rooftops, with the building’s warmest light.",
    description:
      "The middle of the building, with elevated sightlines toward the colonial rooftops of Punda. Two residences of approximately 150 m², or one full-floor residence of approximately 300 m².",
    sizeSqmHalf: 150,
    sizeSqmFull: 300,
    features: sharedFeatures,
    gallery: [
      g("photo-1512917774080-9991f1c4c750"),
      g("photo-1505691938895-1758d7feb511"),
      g("photo-1493809842364-78817add7ffb")
    ],
    floorPlanHalf: g("photo-1503387762-592deb58ef4e"),
    floorPlanFull: g("photo-1503387762-592deb58ef4e"),
    units: [
      {
        code: "A",
        name: "Residence 2A",
        status: "Reserved",
        priceUsd: 694382.02,
        beds: 3,
        baths: 2,
        balcony: "Private loggia, 22 m²",
        parking: "1 private parking space",
        shortDescription:
          "Half-floor residence on the mid level — three bedrooms and an elevated loggia."
      },
      {
        code: "B",
        name: "Residence 2B",
        status: "Available",
        priceUsd: 721540.18,
        beds: 3,
        baths: 2,
        balcony: "Private loggia, 24 m²",
        parking: "1 private parking space",
        shortDescription:
          "Half-floor residence on the mid level — corner light and the building’s longest loggia."
      }
    ],
    fullFloor: {
      name: "Residence 2 · Full Floor",
      status: fullStatus("Reserved", "Available"),
      priceUsd: 1415922.20,
      beds: 5,
      baths: 4,
      balcony: "Two private loggias · 46 m² combined",
      parking: "2 private parking spaces",
      shortDescription:
        "The full mid-floor as one residence — approximately 300 m² with two loggias and dual aspect."
    },
    accent: "forest"
  },
  {
    slug: "floor-3",
    number: 3,
    label: "Top floor · Penthouse",
    shortDescription:
      "The penthouse floor — extra ceiling height, the longest loggias, and the option of a private plunge pool.",
    description:
      "The top of the building. Two penthouse residences of approximately 150 m², or one full-floor penthouse of approximately 300 m². Wow-factor materialisation and the option of a private plunge pool integrated into the loggia.",
    sizeSqmHalf: 150,
    sizeSqmFull: 300,
    features: [
      ...sharedFeatures,
      "Extra ceiling height where permitted",
      "Optional plunge pool integrated in the loggia",
      "Premium materialisation — top-floor finish package"
    ],
    gallery: [
      g("photo-1502005229762-cf1b2da7c5d6"),
      g("photo-1505691938895-1758d7feb511"),
      g("photo-1512917774080-9991f1c4c750")
    ],
    floorPlanHalf: g("photo-1503387762-592deb58ef4e"),
    floorPlanFull: g("photo-1503387762-592deb58ef4e"),
    units: [
      {
        code: "A",
        name: "Residence 3A",
        status: "Available",
        priceUsd: 882450.00,
        beds: 3,
        baths: 3,
        balcony: "Private penthouse loggia, 24 m² · plunge-pool option",
        parking: "1 private parking space",
        shortDescription:
          "Half-floor penthouse — extra ceiling height, premium finish, optional plunge pool in the loggia."
      },
      {
        code: "B",
        name: "Residence 3B",
        status: "Available",
        priceUsd: 954775.28,
        beds: 3,
        baths: 3,
        balcony: "Private penthouse loggia, 24 m² · plunge-pool option",
        parking: "2 private parking spaces",
        shortDescription:
          "Half-floor penthouse — corner orientation, two parking spaces, optional plunge pool in the loggia."
      }
    ],
    fullFloor: {
      name: "Residence 3 · Full-Floor Penthouse",
      status: fullStatus("Available", "Available"),
      priceUsd: 1837225.28,
      beds: 5,
      baths: 5,
      balcony: "Two penthouse loggias · 48 m² combined · plunge-pool option",
      parking: "3 private parking spaces",
      shortDescription:
        "The full top-floor as a single penthouse — approximately 300 m², the building’s largest plan, with the option of a private plunge pool."
    },
    accent: "forest"
  }
];

/**
 * Flat list of half-floor units. Kept for components that present
 * individual residences (cards, selectors, sitemap).
 *
 * Each unit's `slug` is the floor slug + the unit code, e.g. `floor-1-a`.
 */
export interface Residence {
  slug: string;
  floorSlug: string;
  name: string;
  floor: 1 | 2 | 3;
  unitLabel: "A" | "B";
  status: Status;
  beds: number;
  baths: number;
  sizeSqm: number;
  priceUsd: number;
  balcony: string;
  parking: string;
  shortDescription: string;
  features: string[];
  gallery: string[];
  floorPlan: string;
  accent: "forest";
}

export const residences: Residence[] = floors.flatMap((f) =>
  f.units.map<Residence>((u) => ({
    slug: `${f.slug}-${u.code.toLowerCase()}`,
    floorSlug: f.slug,
    name: u.name,
    floor: f.number,
    unitLabel: u.code,
    status: u.status,
    beds: u.beds,
    baths: u.baths,
    sizeSqm: f.sizeSqmHalf,
    priceUsd: u.priceUsd,
    balcony: u.balcony,
    parking: u.parking,
    shortDescription: u.shortDescription,
    features: f.features,
    gallery: f.gallery,
    floorPlan: f.floorPlanHalf,
    accent: f.accent
  }))
);

/**
 * Headline price range across the whole project, spanning the cheapest
 * half-floor unit to the most expensive full-floor penthouse.
 */
export const headlinePriceRange = {
  from: floors[0].units[0].priceUsd,
  to: floors[floors.length - 1].fullFloor.priceUsd,
  // Range across only the half-floor (150 m²) units, if needed separately.
  halfFloorFrom: floors[0].units[0].priceUsd,
  halfFloorTo: floors[floors.length - 1].units[1].priceUsd
};
