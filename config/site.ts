/**
 * Single source of truth for brand/identity.
 * Rename the project here in one place.
 */
export const site = {
  projectName: "Home Punda",
  projectTagline:
    "Six residences in the heart of Willemstad’s UNESCO old town — between Prinsenstraat and Wolkstraat.",
  shortName: "Punda",
  location: "Prinsenstraat 84 / Wolkstraat, Willemstad, Curaçao",
  developer: "HOME Pietermaai District BV",
  architect: "TODO: Architect studio",
  broker: "TODO: Listing broker",
  contact: {
    name: "David Dreijer",
    email: "hello@homepunda.example", // TODO: real email
    phone: "+599 9 000 0000",         // TODO: real phone
    whatsapp: "+5999000000",          // digits only for wa.me link
    address: "Prinsenstraat 84, Willemstad, Curaçao"
  },
  social: {
    instagram: "https://instagram.com/" // TODO
  },
  // Single dark-green brand accent, paired with the cream/beige neutrals.
  accents: ["forest"] as const
};

export type SiteConfig = typeof site;
