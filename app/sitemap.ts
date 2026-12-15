import type { MetadataRoute } from "next";

const BASE = "https://www.lococlinic.com";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { path: "", priority: 1.0 },
    { path: "/futoukou", priority: 0.8 },
    { path: "/hikikomori", priority: 0.8 },
    { path: "/recruit", priority: 0.6 },
    { path: "/morning", priority: 0.8 },
    { path: "/privacy-policy", priority: 0.3 },
  ].map(({ path, priority }) => ({
    url: `${BASE}${path}`,
    lastModified: new Date(),
    priority,
  }));
}
