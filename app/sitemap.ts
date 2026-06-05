import { MetadataRoute } from "next";
import { floors } from "@/data/residences";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://homepunda.example"; // TODO: real domain
  const pages = ["", "/residences", "/location", "/why-punda", "/contact"];
  return [
    ...pages.map((p) => ({ url: `${base}${p}`, lastModified: new Date() })),
    ...floors.map((f) => ({ url: `${base}/residences/${f.slug}`, lastModified: new Date() }))
  ];
}
