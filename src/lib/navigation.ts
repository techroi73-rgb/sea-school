import { groups } from "./identity";
import { pages, news, school } from "./content";
export type Destination = { slug: string; title: string };
export type Section = {
  label: string;
  links: Destination[];
  collections: { label: string; links: Destination[] }[];
};
export const direct = {
  home: { title: "Home", slug: "index" },
  contact: { title: "Contact Us", slug: "contact-us" },
};
const link = (slug: string): Destination => ({
  slug,
  title: pages[slug].title,
});
const archive = Array.from(
  new Set(news.map((n) => n.date.match(/20\d{2}/)?.[0] ?? "Earlier news")),
).map((year) => ({
  label: year + " news",
  links: news
    .filter((n) => n.date.includes(year))
    .map((n) => ({ slug: n.slug, title: n.title + " · " + n.date })),
}));
const leadership = {
  label: "Leadership profiles",
  links: Object.keys(school.profiles)
    .filter((k) => !groups["About Us"].includes(k))
    .map(link),
};
export const navigation: Section[] = Object.entries(groups).map(
  ([label, keys]) => ({
    label,
    links: keys
      .map(link)
      .concat(label === "Admissions" ? [link("privacy")] : []),
    collections:
      label === "News & Events"
        ? archive
        : label === "About Us"
          ? [leadership]
          : [],
  }),
);
