import type { MetadataRoute } from "next";
import { SITE_URL } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["", "/about", "/our-work", "/resources", "/get-involved", "/contact", "/privacy", "/accessibility", "/donation-information"];
  return routes.map((route) => ({ url: `${SITE_URL}${route}`, changeFrequency: route === "" ? "monthly" : "yearly", priority: route === "" ? 1 : route === "/privacy" || route === "/accessibility" ? 0.4 : 0.7 }));
}
