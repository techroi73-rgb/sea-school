import { origin } from "@/lib/identity";
export default function robots() {
  return {
    rules: { userAgent: "*", allow: "/", disallow: "/forms/" },
    sitemap: origin + "/sitemap.xml",
  };
}
