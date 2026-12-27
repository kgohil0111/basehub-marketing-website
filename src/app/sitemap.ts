import type { MetadataRoute } from "next";

import { footerNav } from "@/content/site";
import { siteUrl } from "@/lib/site-url";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", ...footerNav.map((link) => link.href)].map((path) => ({
    url: new URL(path, siteUrl).toString(),
  }));
}
