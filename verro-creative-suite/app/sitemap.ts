import { MetadataRoute } from "next";
import { site } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["", "/writing", "/video", "/thumbnails", "/scheduler", "/blog", "/privacy", "/terms"];
  return routes.map((r) => ({
    url: `${site.siteUrl}${r || "/"}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: r === "" ? 1 : 0.7
  }));
}
