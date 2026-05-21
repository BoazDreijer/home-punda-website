/**
 * The 6 residences. EDIT THIS FILE to update the whole site.
 *
 * Pricing ladder (USD):
 *   Floor 1 (entry):  $520,786.52  (unit A) — unit B priced modestly above A
 *   Floor 2 (mid):    around $694,382.02
 *   Floor 3 (top):    up to $954,775.28 (unit B is the top-priced penthouse)
 *
 * `gallery` and `floorPlan` use Unsplash placeholders — replace with real renders.
 */

export type Status = "Available" | "Reserved" | "Sold";

export interface Residence {
  slug: string;
  name: string;
  floor: 1 | 2 | 3;
  unitLabel: "A" | "B";
  status: Status;
  beds: number;
  baths: number;
  sizeSqm: number;
  priceUsd: number;
  balcony: string;       // e.g. "Private balcony, 14 m²"
  parking: string;       // e.g. "1 private parking space"
  shortDescription: string;
  features: string[];
  gallery: string[];     // image URLs
  floorPlan: string;     // image URL
  accent: "coral" | "ochre" | "teal" | "sky";
}

// Placeholder gallery sources (Unsplash). Replace with project photography/renders.
const g = (id: string) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1600&q=80`;

export const residences: Residence[] = [
  {
    slug: "residence-1a-bonaire",
    name: "Residence 1A · Bonaire",
    floor: 1,
    unitLabel: "A",
    status: "Available",
    beds: 2,
    baths: 2,
    sizeSqm: 104,
    priceUsd: 520786.52,
    balcony: "Private balcony, 11 m²",
    parking: "1 private parking space",
    shortDescription:
      "A bright ground-level home with a quiet inner-courtyard balcony, steps from Handelskade.",
    features: [
      "Open-plan kitchen with stone island",
      "European oak floors throughout",
      "Floor-to-ceiling sliding doors",
      "Smart climate control & blackout shades",
      "Heritage façade preserved per UNESCO guidance"
    ],
    gallery: [
      g("photo-1505691938895-1758d7feb511"),
      g("photo-1505693416388-ac5ce068fe85"),
      g("photo-1502672260266-1c1ef2d93688")
    ],
    floorPlan: g("photo-1503387762-592deb58ef4e"),
    accent: "coral"
  },
  {
    slug: "residence-1b-curacao",
    name: "Residence 1B · Curaçao",
    floor: 1,
    unitLabel: "B",
    status: "Available",
    beds: 2,
    baths: 2,
    sizeSqm: 112,
    priceUsd: 548921.40,
    balcony: "Private balcony, 13 m²",
    parking: "1 private parking space",
    shortDescription:
      "A slightly larger entry-floor home with afternoon light and a generous living room.",
    features: [
      "Corner orientation, dual aspect",
      "Stone kitchen island, induction cooktop",
      "European oak floors throughout",
      "Walk-in shower, freestanding tub",
      "Storage room on parking level"
    ],
    gallery: [
      g("photo-1493809842364-78817add7ffb"),
      g("photo-1484154218962-a197022b5858"),
      g("photo-1494526585095-c41746248156")
    ],
    floorPlan: g("photo-1503387762-592deb58ef4e"),
    accent: "ochre"
  },
  {
    slug: "residence-2a-aruba",
    name: "Residence 2A · Aruba",
    floor: 2,
    unitLabel: "A",
    status: "Reserved",
    beds: 3,
    baths: 2,
    sizeSqm: 128,
    priceUsd: 694382.02,
    balcony: "Private balcony, 16 m² with city view",
    parking: "1 private parking space",
    shortDescription:
      "Mid-level residence with three bedrooms and elevated views across Punda's painted rooftops.",
    features: [
      "Three bedrooms, two bathrooms",
      "Open kitchen-dining with island seating",
      "European oak floors throughout",
      "Heritage windows on protected façade",
      "Smart home: lighting, climate, audio"
    ],
    gallery: [
      g("photo-1512917774080-9991f1c4c750"),
      g("photo-1505691938895-1758d7feb511"),
      g("photo-1493809842364-78817add7ffb")
    ],
    floorPlan: g("photo-1503387762-592deb58ef4e"),
    accent: "teal"
  },
  {
    slug: "residence-2b-saba",
    name: "Residence 2B · Saba",
    floor: 2,
    unitLabel: "B",
    status: "Available",
    beds: 3,
    baths: 2,
    sizeSqm: 134,
    priceUsd: 721540.18,
    balcony: "Private balcony, 18 m² with city view",
    parking: "1 private parking space",
    shortDescription:
      "The brighter mid-floor home — larger living space, corner light, and a long balcony.",
    features: [
      "Corner unit, dual aspect",
      "Eat-in kitchen with marble counters",
      "Primary suite with walk-in wardrobe",
      "European oak floors throughout",
      "Heritage windows, double-glazed"
    ],
    gallery: [
      g("photo-1502005229762-cf1b2da7c5d6"),
      g("photo-1493809842364-78817add7ffb"),
      g("photo-1505691938895-1758d7feb511")
    ],
    floorPlan: g("photo-1503387762-592deb58ef4e"),
    accent: "sky"
  },
  {
    slug: "residence-3a-st-eustatius",
    name: "Residence 3A · St. Eustatius",
    floor: 3,
    unitLabel: "A",
    status: "Available",
    beds: 3,
    baths: 3,
    sizeSqm: 148,
    priceUsd: 882450.00,
    balcony: "Private balcony, 22 m² with rooftop view",
    parking: "1 private parking space",
    shortDescription:
      "Top-floor home with cathedral ceilings and long sightlines toward the Queen Emma bridge.",
    features: [
      "Top-floor ceilings to 3.4 m",
      "Three bedrooms, three bathrooms",
      "Chef's kitchen with full pantry",
      "European oak floors throughout",
      "Heritage rooftop terrace access"
    ],
    gallery: [
      g("photo-1505691938895-1758d7feb511"),
      g("photo-1502005229762-cf1b2da7c5d6"),
      g("photo-1493809842364-78817add7ffb")
    ],
    floorPlan: g("photo-1503387762-592deb58ef4e"),
    accent: "coral"
  },
  {
    slug: "residence-3b-st-maarten",
    name: "Residence 3B · St. Maarten",
    floor: 3,
    unitLabel: "B",
    status: "Available",
    beds: 3,
    baths: 3,
    sizeSqm: 162,
    priceUsd: 954775.28,
    balcony: "Wrap-around terrace, 28 m² with sea & bridge view",
    parking: "2 private parking spaces",
    shortDescription:
      "The penthouse. Wrap-around terrace, sea-and-bridge views, and the largest plan in the building.",
    features: [
      "Penthouse — largest plan",
      "Wrap-around private terrace",
      "Chef's kitchen with full pantry",
      "Primary suite with walk-in wardrobe & spa bath",
      "Two private parking spaces"
    ],
    gallery: [
      g("photo-1502005229762-cf1b2da7c5d6"),
      g("photo-1505691938895-1758d7feb511"),
      g("photo-1512917774080-9991f1c4c750")
    ],
    floorPlan: g("photo-1503387762-592deb58ef4e"),
    accent: "ochre"
  }
];

export const headlinePriceRange = {
  from: residences[0].priceUsd,
  to: residences[residences.length - 1].priceUsd
};
