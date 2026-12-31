import { notFound } from "next/navigation";
import { ChevronRight } from "lucide-react";
import {
  pages,
  school,
  news,
  learning,
  seo,
  section,
  type Entry,
} from "@/lib/content";
import { groups, years } from "@/lib/identity";
import {
  Introduction,
  Academics,
  Honours,
  NewsCard,
  AdmissionsCTA,
  Strengths,
} from "@/components/Sections";
import {
  Application,
  Office,
  Privacy,
  Rules,
  Terms,
} from "@/components/Admissions";
import { Photo, Heading, Action, ArrowLink } from "@/components/UI";
import { Gallery } from "@/components/Gallery";
import {
  Album,
  Archive,
  Events,
  Magazines,
  Profile,
  Report,
  Team,
  Testimonials,
  Videos,
} from "@/components/Archive";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return Object.keys(pages).map((slug) => ({ slug: slug + ".html" }));
}
async function resolvePage({ params }: Props) {
  const { slug } = await params;
  const key = slug.slice(0, -5);
  if (!slug.endsWith(".html") || !Object.hasOwn(pages, key)) notFound();
  return key;
}
export async function generateMetadata(props: Props) {
  return seo(await resolvePage(props));
}
function Breadcrumbs({ group, title }: { group: string; title: string }) {
  return (
    <nav
      aria-label="Breadcrumb"
      className="crumb flex flex-wrap items-center gap-2"
    >
      <a href="/">Home</a>
      <ChevronRight />
      {group}
      <ChevronRight />
      <span aria-current="page">{title}</span>
    </nav>
  );
}
function Banner({ page, group }: { page: Entry; group: string }) {
  return (
    <section className="banner">
      <Photo id={page.photo} sizes="(max-width: 720px) 100vw, 60vw" eager />
      <div className="wrap">
        <Breadcrumbs group={group} title={page.title} />
        <h1>{page.title}</h1>
        <p>{page.summary}</p>
      </div>
    </section>
  );
}
function Body({ slug }: { slug: string }) {
  const article = news.find((x) => x.slug === slug);
  if (article) return <Report article={article} />;
  if (Object.hasOwn(school.profiles, slug))
    return <Profile slug={slug as keyof typeof school.profiles} />;
  const stage = learning.stages.find((s) => s.slug === slug);
  if (stage)
    return (
      <>
        <div className="split">
          <div>
            <Heading label="Academics" title={stage.summary} />
            <p className="mb-5">{stage.description}</p>
            <Action to="school-policies" style="text">
              School policies
            </Action>
          </div>
          <div className="crop">
            <Photo id={stage.image} alt={stage.title} />
          </div>
        </div>
        <Academics />
      </>
    );
  if (Object.hasOwn(learning.facilities, slug)) {
    const details =
      learning.facilities[slug as keyof typeof learning.facilities];
    return (
      <>
        <article className="split">
          <div>
            <Heading label={section(slug)} title={pages[slug].title} />
            <p>{details.description}</p>
          </div>
          <div className="crop">
            <Photo id={details.photos[0]} alt={pages[slug].title} />
          </div>
        </article>
        <Album
          title={pages[slug].title}
          ids={details.photos.slice(1)}
          posters={slug === "atal"}
        />
        {slug === "ncc" && (
          <div className="grid3">
            {news.slice(1, 3).map((n) => (
              <NewsCard key={n.slug} story={n} />
            ))}
          </div>
        )}
      </>
    );
  }
  if (years.includes(slug))
    return (
      <Album
        posters
        ids={[298 + years.indexOf(slug)]}
        title={pages[slug].title}
      />
    );
  switch (slug) {
    case "about-us":
      return (
        <>
          <Introduction full />
          <Strengths />
          <Academics />
        </>
      );
    case "our-teachers":
    case "core-team":
      return <Team teachers={slug === "our-teachers"} />;
    case "students-testimonials":
    case "alumni-talks":
      return <Testimonials alumni={slug === "alumni-talks"} />;
    case "admission-procedure":
      return <Application />;
    case "admission-enquiry":
      return <Office admission />;
    case "contact-us":
      return <Office />;
    case "terms-conditions":
      return <Terms />;
    case "school-policies":
      return <Rules />;
    case "privacy":
      return <Privacy />;
    case "photo-gallery":
      return (
        <Gallery
          items={school.gallery.map(([id, c], i) => ({
            id: Number(id),
            category: String(c),
            alt: c + " · school gallery photo " + (i + 1),
          }))}
        />
      );
    case "video-gallery":
      return <Videos />;
    case "magazine":
      return <Magazines />;
    case "latest-news":
      return <Archive />;
    case "events":
      return <Events />;
    case "achievements":
      return (
        <>
          <Honours />
          <div className="grid3">
            {[43, 22, 23].map((i) => (
              <NewsCard key={i} story={news[i]} />
            ))}
          </div>
          <Album
            posters
            ids={[301, 302, 303, 304, 305, 306, 307, 308]}
            title="Student honours"
          />
        </>
      );
    case "curriculam":
      return (
        <>
          <Academics />
          <div className="split start prose">
            <div>
              <h2>Building competence</h2>
              <p>
                Students move from remembering and understanding to applying,
                analysing, evaluating and creating. Multilingual learning,
                sport, toys and work with artisans connect lessons to daily
                life.
              </p>
              <p>
                The curriculum also encourages subject choice in secondary
                school, citizenship, respect for elders, care for public
                property and an appreciation of Indian heritage.
              </p>
            </div>
            <div className="panel">
              <h2>Areas of learning</h2>
              <ul>
                <li>Languages and mathematics</li>
                <li>Social, environmental and natural sciences</li>
                <li>Visual and performing arts</li>
                <li>Health, values, leadership and life skills</li>
                <li>Information and communication technology</li>
              </ul>
            </div>
          </div>
        </>
      );
    default:
      notFound();
  }
}
export default async function Page(props: Props) {
  const slug = await resolvePage(props),
    group = section(slug);
  const related = (
    groups[group] ?? ["about-us", "admission-procedure", "contact-us"]
  ).filter((x) => x !== slug);
  return (
    <>
      <Banner group={group} page={pages[slug]} />
      <div className="wrap block-pad inner">
        <Body slug={slug} />
        <aside>
          <div className="eyebrow">Keep exploring</div>
          <div className="related">
            {related.map((key) => (
              <ArrowLink key={key} slug={key} title={pages[key].title} />
            ))}
          </div>
        </aside>
      </div>
      {!["admission-enquiry", "contact-us", "admission-procedure"].includes(
        slug,
      ) && <AdmissionsCTA />}
    </>
  );
}
