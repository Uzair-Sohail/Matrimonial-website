import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/config";
import { getAllPublishedIds } from "@/lib/queries";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = siteConfig.url;
  const ids = await getAllPublishedIds();
  return [
    ...["", "/rishtas", "/rishtas/male", "/rishtas/female", "/about", "/contact"].map((p) => ({
      url: `${base}${p}`, changeFrequency: "daily" as const, priority: p === "" ? 1 : 0.7,
    })),
    ...ids.map((r) => ({ url: `${base}/rishtas/${r.id}`, lastModified: new Date(r.updated_at), changeFrequency: "weekly" as const, priority: 0.6 })),
  ];
}
