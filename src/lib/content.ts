import school from "@/school.json";
import catalog from "./catalog.json";
import learning from "./learning.json";
import { groups, media, name, origin, url } from "./identity";
import type { Metadata } from "next";
export { school, learning };
export const news = school.news.map((n, i) => ({
  ...n,
  slug: n.link?.replace(/\.html$/, "") || "news-" + (i + 1),
}));
export type Story = (typeof news)[number];
export type Entry = { title: string; photo: number; summary: string };
export const pages: Record<string, Entry> = { ...catalog };
for (const article of news)
  pages[article.slug] = {
    title: article.title,
    photo: article.img,
    summary: article.date,
  };
export const section = (slug: string) =>
  Object.keys(groups).find((g) => groups[g].includes(slug)) ??
  (slug in school.profiles
    ? "About Us"
    : slug === "contact-us" || slug === "privacy"
      ? "School information"
      : "News & Events");
export function seo(slug: string): Metadata {
  const page = pages[slug],
    story = news.find((n) => n.slug === slug);
  const title = page
    ? page.title + " | " + name
    : name + " | K.R. Puram, Bengaluru";
  const description = page
    ? (
        page.title +
        " · " +
        (story ? story.date + " · " + story.text : page.summary)
      )
        .replace(/\s+/g, " ")
        .slice(0, 165)
    : name +
      " in K.R. Puram, Bengaluru. Affiliated to Karnataka State Board. Explore Nursery to Class 10, campus life and admissions for 2027–28.";
  return {
    title,
    description,
    alternates: { canonical: origin + url(slug) },
    openGraph: {
      siteName: name,
      title,
      description,
      type: story ? "article" : "website",
      url: origin + url(slug),
      images: [
        { url: origin + media(page?.photo ?? 368), alt: page?.title ?? name },
      ],
    },
  };
}

