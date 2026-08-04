import type { MetadataRoute } from "next";

const base = "https://aria-health-mp.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${base}/`, lastModified: new Date() },
    { url: `${base}/chat`, lastModified: new Date() },
    { url: `${base}/journey`, lastModified: new Date() },
    { url: `${base}/dashboard`, lastModified: new Date() },
    { url: `${base}/about`, lastModified: new Date() },
  ];
}
