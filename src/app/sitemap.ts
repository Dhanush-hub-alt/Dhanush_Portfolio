import type { MetadataRoute } from "next";
import { getSiteUrl } from "@/lib/utils/cn";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = getSiteUrl();
  const routes = [
    "",
    "/about",
    "/projects",
    "/projects/agricare-ai",
    "/projects/car-to-car-emergency",
    "/experience",
    "/education",
    "/achievements",
    "/certifications",
    "/resume",
    "/contact",
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.8,
  }));
}
