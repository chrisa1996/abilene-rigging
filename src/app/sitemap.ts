import type { MetadataRoute } from "next";
import { absoluteUrl, services } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/",
    "/quote",
    "/services",
    "/service-areas",
    "/guides/machinery-rigging-cost-abilene-tx",
    ...services.map((service) => service.href),
  ];

  return paths.map((path) => ({
    url: absoluteUrl(path),
    lastModified: new Date("2026-12-27"),
    changeFrequency: path === "/" ? "weekly" : "monthly",
    priority: path === "/" ? 1 : 0.8,
  }));
}
