import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/"],
      },
    ],
    sitemap: "https://bigbendesigns.co.uk/sitemap.xml",
    host: "https://bigbendesigns.co.uk",
  };
}

