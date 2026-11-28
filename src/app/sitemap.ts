import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://binodstark.com";
  return [
    { url: base, lastModified: new Date(), changeFrequency: "monthly", priority: 1 },
    { url: `${base}/#agent-network`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.8 },
    { url: `${base}/#ecosystem`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.8 },
    { url: `${base}/#projects`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.8 },
    { url: `${base}/#skills`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.6 },
    { url: `${base}/#experience`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.6 },
    { url: `${base}/#contact`, lastModified: new Date(), changeFrequency: "yearly", priority: 0.4 },
  ];
}
