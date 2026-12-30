import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://www.mentroid.co.in";

  const routes = [
    "",
    "/about",
    "/services",
    "/solutions",
    "/expertise",
    "/industries",
    "/contact",
    
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: route === "" ? 1 : 0.8,
  }));
}