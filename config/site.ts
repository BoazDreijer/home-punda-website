/**
 * Single source of truth for brand/identity.
 * Rename the project here in one place.
 */
export const site = {
  projectName: "Home Punda",
  projectTagline: "Six residences in the heart of Willemstad's UNESCO old town.",
  shortName: "Punda",
  location: "Punda, Willemstad, Curaçao",
  developer: "TODO: Developer name",
  architect: "TODO: Architect studio",
  broker: "TODO: Listing broker",
  contact: {
    email: "hello@homepunda.example", // TODO: real email
    phone: "+599 9 000 0000",         // TODO: real phone
    whatsapp: "+5999000000",          // digits only for wa.me link
    address: "Handelskade, Punda, Willemstad, Curaçao"
  },
  social: {
    instagram: "https://instagram.com/" // TODO
  },
  priceRange: {
    fromUsd: 520786.52,
    toUsd: 954775.28
  },
  // Accent palette mapped to tailwind tokens, for reference in components.
  accents: ["coral", "ochre", "teal", "sky"] as const
};

export type SiteConfig = typeof site;
