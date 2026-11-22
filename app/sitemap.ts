import { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://bigbendesigns.co.uk";
  const now = new Date();

  const routes = [
    "",
    "/services",
    "/services/ai-video-editing",
    "/packages",
    "/portfolio",
    "/about",
    "/contact",
    "/privacy-policy",
    "/terms",
    "/cookies",
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: now,
    changeFrequency: route === "" || route === "/packages" || route === "/portfolio" ? "weekly" : "monthly",
    priority: route === "" ? 1.0 : route === "/services" || route === "/contact" || route === "/packages" ? 0.9 : 0.7,
  }));
}

