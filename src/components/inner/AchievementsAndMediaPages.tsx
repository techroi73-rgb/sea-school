import {
  Award,
  BookOpen,
  Calendar,
  Film,
  Heart,
  Image as ImageIcon,
  Medal,
  Newspaper,
  Quote,
  Sparkles,
  Trophy,
  Users,
} from "lucide-react";
import { news, pages, school, type Story } from "@/lib/content";
import { film, url, years } from "@/lib/identity";
import { Honours, NewsCard } from "@/components/Sections";
import {
  Album,
  Archive,
  Events,
  Magazines,
  Report,
  Testimonials,
  Videos,
} from "@/components/Archive";
import { Gallery } from "@/components/Gallery";
import {
  InnerFeatureGrid,
  InnerHero,
  InnerHighlightQuote,
  InnerSection,
  InnerSectionHead,
  InnerStatsBand,
} from "./InnerKit";

export function AchievementsPage() {
  return (
    <>
      <InnerHero
        variant="editorial"
        group="Achievements"
        title={pages.achievements.title}
        summary={pages.achievements.summary}
        eyebrow="Excellence & Honours"
        badges={["SSLC Board Distinctions", "Academic & Co-Curricular Awards"]}
      />

      <InnerSection tone="navy">
        <InnerStatsBand
          stats={[
            { value: 100, suffix: "%", label: "Commitment to Board Readiness" },
            { value: 25, suffix: " Yrs", label: "Educational Legacy" },
            { value: 3, label: "Published Result Archives" },
            { value: 65, suffix: "+", label: "Mentoring Educators" },
          ]}
        />
      </InnerSection>

      <InnerSection tone="white">
        <InnerSectionHead
          eyebrow="Board results & honours"
          title="Verified school"
          accent="achievements"
        />
        <Honours />
      </InnerSection>

      <InnerSection tone="sky">
        <InnerSectionHead
          eyebrow="In the spotlight"
          title="Featured achievement"
          accent="stories"
        />
        <div className="grid3">
          {[43, 22, 23].map((i) => (
            <NewsCard key={i} story={news[i]} />
          ))}
        </div>
      </InnerSection>

      <InnerSection tone="white">
        <InnerSectionHead
          eyebrow="Merit gallery"
          title="Student"
          accent="honours"
        />
        <Album
          posters
          ids={[301, 302, 303, 304, 305, 306, 307, 308]}
          title="Student honours"
        />
      </InnerSection>
    </>
  );
}

export function ResultsYearPage({ slug }: { slug: string }) {
  const page = pages[slug];
  const idx = years.indexOf(slug);
  return (
    <>
      <InnerHero
        variant="editorial"
        group="Achievements"
        title={page.title}
        summary={page.summary}
        eyebrow="SSLC Board Results"
        badges={["Karnataka State Board", "Merit Roll"]}
      />

      <InnerSection tone="sky">
        <InnerFeatureGrid
          cols={3}
          items={[
            {
              icon: Trophy,
              title: "Consistent Merit",
              text: "Focused preparation, regular assessments, and supportive mentoring.",
              tone: "blue",
            },
            {
              icon: Award,
              title: "Topper Recognition",
              text: "Celebrating academic dedication and subject-wise excellence.",
              tone: "gold",
            },
            {
              icon: Medal,
              title: "All-Round Growth",
              text: "Balancing board readiness with sports, labs, and character values.",
              tone: "red",
            },
          ]}
        />
      </InnerSection>

      <InnerSection tone="white">
        <InnerSectionHead
          eyebrow="Official merit roll"
          title={page.title}
          accent="showcase"
        />
        <Album posters ids={[298 + idx]} title={page.title} />
      </InnerSection>
    </>
  );
}

export function TestimonialsPage({ alumni }: { alumni: boolean }) {
  const slug = alumni ? "alumni-talks" : "students-testimonials";
  const page = pages[slug];
  return (
    <>
      <InnerHero
        variant="split"
        group="Student Life"
        title={page.title}
        summary={page.summary}
        photoId={325}
        eyebrow={alumni ? "Alumni Voices" : "Student Voices"}
        badges={["K.R. Puram Community", "Real Experiences"]}
      />

      <InnerSection tone="sky">
        <InnerHighlightQuote
          quote={
            alumni
              ? "The values, discipline, and encouragement from our teachers at S.E.A. School stayed with us long after graduation."
              : "Our teachers make every lesson clear and encourage us to participate in labs, sports, and school events."
          }
          author={alumni ? "S.E.A. Alumni Community" : "S.E.A. Student Community"}
        />
      </InnerSection>

      <InnerSection tone="white">
        <InnerSectionHead
          eyebrow="Reflections"
          title={alumni ? "Alumni" : "Student"}
          accent="stories"
          subtitle="Search reflections by name or topic."
        />
        <Testimonials alumni={alumni} />
      </InnerSection>

      <InnerSection tone="cream">
        <InnerFeatureGrid
          cols={3}
          items={[
            {
              icon: Heart,
              title: "Supportive mentors",
              text: "Approachable teachers who know and encourage every student.",
              tone: "red",
            },
            {
              icon: Users,
              title: "Lifelong friendships",
              text: "Collaborative classrooms, clubs, and annual celebrations.",
              tone: "blue",
            },
            {
              icon: Sparkles,
              title: "Confidence for life",
              text: "Strong academics paired with communication and leadership skills.",
              tone: "gold",
            },
          ]}
        />
      </InnerSection>
    </>
  );
}

export function MediaAndNewsPage({
  slug,
}: {
  slug: "photo-gallery" | "video-gallery" | "magazine" | "latest-news" | "events";
}) {
  const page = pages[slug];
  const eyebrowMap = {
    "photo-gallery": "Campus Moments",
    "video-gallery": "Campus Films",
    magazine: "School Publications",
    "latest-news": "News & Updates",
    events: "School Calendar",
  };

  return (
    <>
      <InnerHero
        variant="brand"
        group={slug === "photo-gallery" || slug === "video-gallery" ? "Gallery" : "News & Events"}
        title={page.title}
        summary={page.summary}
        eyebrow={eyebrowMap[slug]}
        badges={["S.E.A. School", "K.R. Puram Campus"]}
      />

      <InnerSection tone="white">
        {slug === "photo-gallery" && (
          <>
            <InnerSectionHead
              eyebrow="Filter by category"
              title="Campus"
              accent="photo archive"
            />
            <Gallery
              items={school.gallery.map(([id, c], i) => ({
                id: Number(id),
                category: String(c),
                alt: c + " · school gallery photo " + (i + 1),
              }))}
            />
          </>
        )}
        {slug === "video-gallery" && (
          <>
            <InnerSectionHead
              eyebrow="Watch campus life"
              title="Featured"
              accent="school videos"
            />
            <Videos videos={[film, ...school.video]} />
          </>
        )}
        {slug === "magazine" && (
          <>
            <InnerSectionHead
              eyebrow="Monthly editions"
              title="School"
              accent="magazines"
            />
            <Magazines />
          </>
        )}
        {slug === "latest-news" && (
          <>
            <InnerSectionHead
              eyebrow="All campus dispatches"
              title="Latest"
              accent="news & notices"
            />
            <Archive />
          </>
        )}
        {slug === "events" && (
          <>
            <InnerSectionHead
              eyebrow="Upcoming & recent"
              title="School"
              accent="events & calendar"
            />
            <Events />
          </>
        )}
      </InnerSection>
    </>
  );
}

export function NewsReportPage({ article }: { article: Story }) {
  return (
    <>
      <InnerHero
        variant="split"
        group="News & Events"
        title={article.title}
        summary={article.date}
        photoId={article.img}
        eyebrow="Campus Dispatch"
        badges={[article.date, "S.E.A. School"]}
        actions={
          <a href={url("latest-news")} className="ip-btn ip-btn-outline">
            All latest news
          </a>
        }
      />

      <InnerSection tone="white">
        <Report article={article} />
      </InnerSection>

      <InnerSection tone="sky">
        <InnerSectionHead
          eyebrow="Continue reading"
          title="More campus"
          accent="updates"
          action={{ label: "View all news", href: url("latest-news") }}
        />
        <div className="grid3">
          {news
            .filter((n) => n.slug !== article.slug)
            .slice(0, 3)
            .map((n) => (
              <NewsCard key={n.slug} story={n} />
            ))}
        </div>
      </InnerSection>
    </>
  );
}
