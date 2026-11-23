import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

// Only public pages belong here; the rest of the app needs a login
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: `${SITE_URL}/login`, changeFrequency: "yearly" }];
}
