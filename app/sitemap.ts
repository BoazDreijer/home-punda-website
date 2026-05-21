import { MetadataRoute } from "next";
import { residences } from "@/data/residences";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://homepunda.example"; // TODO: real domain
  const pages = ["", "/residences", "/location", "/why-punda", "/contact"];
  return [
    ...pages.map((p) => ({ url: `${base}${p}`, lastModified: new Date() })),
    ...residences.map((r) => ({ url: `${base}/residences/${r.slug}`, lastModified: new Date() }))
  ];
}
