import "../inner.css";
import { notFound } from "next/navigation";
import {
  pages,
  school,
  news,
  learning,
  seo,
  section,
} from "@/lib/content";
import { groups, years } from "@/lib/identity";
import { InnerCTA, InnerExploreStrip } from "@/components/inner/InnerKit";
import {
  AboutUsPage,
  LeadershipProfilePage,
  PeopleDirectoryPage,
} from "@/components/inner/AboutPages";
import {
  CurriculumPage,
  FacilityAndLifePage,
  StagePage,
} from "@/components/inner/AcademicsAndCampusPages";
import {
  AdmissionEnquiryPage,
  AdmissionProcedurePage,
  ContactUsPage,
  PoliciesPage,
} from "@/components/inner/AdmissionsAndContactPages";
import {
  AchievementsPage,
  MediaAndNewsPage,
  NewsReportPage,
  ResultsYearPage,
  TestimonialsPage,
} from "@/components/inner/AchievementsAndMediaPages";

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

function InnerPageBody({ slug }: { slug: string }) {
  const article = news.find((x) => x.slug === slug);
  if (article) return <NewsReportPage article={article} />;

  if (Object.hasOwn(school.profiles, slug)) {
    return (
      <LeadershipProfilePage slug={slug as keyof typeof school.profiles} />
    );
  }

  const stage = learning.stages.find((s) => s.slug === slug);
  if (stage) return <StagePage stage={stage} />;

  if (Object.hasOwn(learning.facilities, slug)) {
    return (
      <FacilityAndLifePage
        slug={slug as keyof typeof learning.facilities}
      />
    );
  }

  if (years.includes(slug)) return <ResultsYearPage slug={slug} />;

  switch (slug) {
    case "about-us":
      return <AboutUsPage />;
    case "our-teachers":
    case "core-team":
      return <PeopleDirectoryPage teachers={slug === "our-teachers"} />;
    case "curriculam":
      return <CurriculumPage />;
    case "admission-procedure":
      return <AdmissionProcedurePage />;
    case "admission-enquiry":
      return <AdmissionEnquiryPage />;
    case "contact-us":
      return <ContactUsPage />;
    case "school-policies":
    case "terms-conditions":
    case "privacy":
      return <PoliciesPage slug={slug} />;
    case "achievements":
      return <AchievementsPage />;
    case "students-testimonials":
    case "alumni-talks":
      return <TestimonialsPage alumni={slug === "alumni-talks"} />;
    case "photo-gallery":
    case "video-gallery":
    case "magazine":
    case "latest-news":
    case "events":
      return <MediaAndNewsPage slug={slug} />;
    default:
      notFound();
  }
}

export default async function Page(props: Props) {
  const slug = await resolvePage(props);
  const group = section(slug);
  const related = (
    groups[group] ?? ["about-us", "admission-procedure", "contact-us"]
  )
    .filter((x) => x !== slug)
    .map((key) => ({ slug: key, title: pages[key].title }));

  return (
    <div className="inner-page-root">
      <InnerPageBody slug={slug} />
      <InnerExploreStrip links={related} />
      {!["admission-enquiry", "contact-us", "admission-procedure"].includes(
        slug,
      ) && <InnerCTA />}
    </div>
  );
}
