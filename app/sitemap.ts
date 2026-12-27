import type { MetadataRoute } from "next";
export const dynamic = "force-static";
import { site } from "@/lib/data";
import { courses } from "@/lib/syllabus";

const routes = ["", "/courses", "/curriculum", "/placements", "/campus", "/corporate", "/resources", "/about", "/contact", "/demo", "/privacy-policy"];

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...routes.map((r) => ({ url: `${site.url}${r}`, changeFrequency: "monthly" as const, priority: r === "" ? 1 : 0.7 })),
    ...courses.map((c) => ({ url: `${site.url}/courses/${c.slug}`, changeFrequency: "monthly" as const, priority: 0.6 })),
  ];
}
