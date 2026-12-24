import type { MetadataRoute } from "next";
import { DOCS } from "../lib/nav";
import { registry } from "../lib/registry";
import { SITE_URL } from "../lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITE_URL, changeFrequency: "weekly", priority: 1 },
    { url: `${SITE_URL}/components`, changeFrequency: "weekly", priority: 0.9 },
    ...DOCS.map((d) => ({ url: `${SITE_URL}${d.href}`, changeFrequency: "monthly" as const, priority: 0.8 })),
    ...registry.map((c) => ({ url: `${SITE_URL}/components/${c.slug}`, changeFrequency: "monthly" as const, priority: 0.7 })),
  ];
}
