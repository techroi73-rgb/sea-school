import { pages } from "@/lib/content";
import { origin, url } from "@/lib/identity";
export default function sitemap() {
  return ["index", ...Object.keys(pages)].map((p) => ({
    url: origin + url(p),
  }));
}
