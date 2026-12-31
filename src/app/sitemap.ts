import type { MetadataRoute } from "next";
import { projectPagesContent, townPages } from "@/lib/landings";
import { absoluteUrl, services } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/",
    "/quote",
    "/services",
    "/service-areas",
    "/locations",
    "/projects",
    "/guides/machinery-rigging-cost-abilene-tx",
    "/privacy",
    ...services.map((service) => service.href),
    ...townPages.map((page) => page.path),
    ...projectPagesContent.map((page) => page.path),
  ];

  return paths.map((path) => ({
    url: absoluteUrl(path),
    lastModified: new Date("2026-12-31"),
    changeFrequency: path === "/" ? "weekly" : "monthly",
    priority: path === "/" ? 1 : 0.8,
  }));
}
