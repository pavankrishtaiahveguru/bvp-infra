import { routes } from "@/data/site";

// Lists the six pages once NEXT_PUBLIC_SITE_URL is set; no domain is assumed.
export default function sitemap() {
  const base = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "");
  if (!base) return [];
  return routes.map((r) => ({ url: `${base}${r === "/" ? "" : r}`, lastModified: new Date(), changeFrequency: "monthly", priority: r === "/" ? 1 : 0.7 }));
}
