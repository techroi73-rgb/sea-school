import Image from "next/image";
import { ArrowRight, Award, MessageCircle, Phone } from "lucide-react";
import { news, school } from "@/lib/content";
import announcements from "@/lib/announcements.json";
import { url } from "@/lib/identity";
import { Photo } from "./UI";
import {
  AdventureInteractiveCTA,
  GalleryVideoTrigger,
  HomeHeroSlider,
  NewsSocialGridSection,
  SeaNowBento,
  TeachersCarouselSection,
} from "./HomeInteractive";

export function HomeHero() {
  return <HomeHeroSlider />;
}

export function HomeStatsStrip() {
  return (
    <section
      aria-label="Key highlights"
      className="home-stats-strip"
      data-scout-section="stats"
    >
      <div className="home-wrap home-stats-grid">
        <div className="home-stat-item">
          <span className="home-stat-num" data-count-target="25">
            25
          </span>
          <div className="home-stat-label">
            <strong>Years of excellence</strong>
            <span>Serving families since 2001</span>
          </div>
        </div>
        <div className="home-stat-item">
          <div className="home-stat-label">
            <strong>2027–28 admissions</strong>
            <span>Nursery to Class 10</span>
          </div>
        </div>
        <div className="home-stat-item">
          <div className="home-stat-label">
            <strong>State syllabus · NCERT</strong>
            <span>Learning with purpose</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export function HomeSeaLetters() {
  const letters = [
    {
      letter: "S",
      cls: "sea-card-s",
      img: 172,
      title: "Smart Education",
      desc: "Learning by doing, dedicated teachers and an innovative curriculum.",
      slug: "curriculam",
    },
    {
      letter: "E",
      cls: "sea-card-e",
      img: 324,
      title: "Excellent Infrastructure",
      desc: "Spacious classrooms, science & ATL labs, library and green grounds.",
      slug: "infrastructure",
    },
    {
      letter: "A",
      cls: "sea-card-a",
      img: 309,
      title: "Amazing Activities",
      desc: "A stage for expression, culture, sports, confidence and life skills.",
      slug: "activities",
    },
  ];

  return (
    <section className="home-sea-dark" data-scout-section="sea-pillars">
      <div className="home-wrap">
        <div className="home-sec-head">
          <div>
            <span className="home-eyebrow">• What makes SEA different</span>
            <h2 className="home-sec-title">
              Three letters.
              <br />
              <em>One extraordinary journey.</em>
            </h2>
          </div>
          <div className="home-sec-right">
            <p>
              A complete education through sports, academics, infrastructure and
              creative activities.
            </p>
            <a href={url("curriculam")} className="home-outline-btn">
              Explore curriculum
            </a>
          </div>
        </div>

        <div className="sea-cards-grid">
          {letters.map((item) => (
            <a
              href={url(item.slug)}
              key={item.letter}
              className={`sea-letter-card ${item.cls}`}
            >
              <div className="sea-card-top">
                <span className="sea-big-letter">{item.letter}</span>
                <div className="sea-card-thumb">
                  <Photo
                    id={item.img}
                    alt={item.title}
                    sizes="(max-width: 820px) 60vw, 20vw"
                  />
                </div>
              </div>
              <div>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            </a>
          ))}
        </div>

        <div className="sea-bottom-bar">
          <span>
            Explore the full curriculum · Competency-based education ·
            Future-readiness
          </span>
          <a href="#sea-now">Latest news &amp; notices ↓</a>
        </div>
      </div>
    </section>
  );
}

export function HomeSeaNow() {
  const newsItems = news.slice(0, 8).map((n) => ({
    title: n.title,
    date: n.date,
    img: n.img,
    slug: n.slug,
    excerpt: n.text.split(". ")[0],
  }));
  const noticeItems = announcements.map((a, idx) => ({
    title: a.title,
    date: "Notice · 2027–28",
    img: [183, 184, 185, 73, 74][idx] ?? 183,
    slug: a.slug,
  }));
  const eventItems = news.slice(4, 12).map((n) => ({
    title: n.title,
    date: n.date,
    img: n.img,
    slug: n.slug,
    excerpt: n.text.split(". ")[0],
  }));

  return (
    <SeaNowBento
      newsItems={newsItems}
      noticeItems={noticeItems}
      eventItems={eventItems}
    />
  );
}

export function HomeLittleSteps() {
  const stages = [
    {
      title: "Play & discover",
      desc: "Early curiosity, hands-on play and caring guidance.",
      img: 29,
      slug: "early-years",
      dot: "#f8c630",
      cls: "stage-card-1",
    },
    {
      title: "Think & create",
      desc: "Competency-based learning, NCERT subjects and holistic education.",
      img: 327,
      slug: "primary",
      dot: "#a7f3d0",
      cls: "stage-card-2",
    },
    {
      title: "Lead & grow",
      desc: "Innovation, life skills and confident young citizens.",
      img: 365,
      slug: "secondary",
      dot: "#ddd6fe",
      cls: "stage-card-3",
    },
  ];

  return (
    <section className="home-stages-sec" data-scout-section="learning-journey">
      <div className="home-wrap">
        <div className="home-sec-head">
          <div>
            <span className="home-eyebrow" style={{ color: "var(--home-coral)" }}>
              • The SEA learning journey
            </span>
            <h2 className="home-sec-title">
              Big dreams start
              <br />
              <em style={{ color: "var(--home-coral)" }}>with little steps.</em>
            </h2>
          </div>
          <div className="home-sec-right">
            <p>
              Founded by Shri A. Krishnappa in 2001, SEA makes quality education
              accessible while nurturing confidence, values and curiosity.
            </p>
          </div>
        </div>

        <div className="home-stages-wrapper">
          <svg
            className="home-stages-path"
            viewBox="0 0 1200 260"
            fill="none"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              d="M -40 165 Q 160 45, 360 175 T 760 140 T 1240 120"
              stroke="#ef4438"
              strokeWidth="2.5"
              strokeDasharray="7 8"
              strokeLinecap="round"
            />
            <path
              d="M412 108 L417 123 L432 128 L417 133 L412 148 L407 133 L392 128 L407 123 Z"
              fill="#ef4438"
            />
            <path
              d="M832 148 L837 163 L852 168 L837 173 L832 188 L827 173 L812 168 L827 163 Z"
              fill="#1d4ed8"
            />
          </svg>

          <div className="home-stages-grid">
            {stages.map((s) => (
              <a
                href={url(s.slug)}
                key={s.slug}
                className={`stage-photo-card ${s.cls}`}
              >
                <div className="stage-photo-frame">
                  <Photo
                    id={s.img}
                    alt={s.title}
                    sizes="(max-width: 768px) 90vw, 28vw"
                  />
                </div>
                <div className="stage-title-row">
                  <span
                    className="stage-dot"
                    style={{ background: s.dot }}
                    aria-hidden="true"
                  />
                  <h3>{s.title}</h3>
                </div>
                <p>{s.desc}</p>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function HomePrincipal() {
  const principal = school.profiles["principals-message"];
  return (
    <section className="home-principal-sec" data-scout-section="principal">
      <div className="principal-bg-rings" aria-hidden="true">
        <svg viewBox="0 0 460 460" fill="none" aria-hidden="true">
          <circle
            className="principal-spin-ring"
            cx="230"
            cy="230"
            r="212"
            stroke="rgba(248, 198, 48, 0.28)"
            strokeWidth="1.5"
            strokeDasharray="6 10"
          />
          <circle
            cx="230"
            cy="230"
            r="186"
            stroke="rgba(255,255,255,0.12)"
            strokeWidth="1.2"
          />
          <path
            className="principal-sparkle-1"
            d="M390 62 L395 77 L410 82 L395 87 L390 102 L385 87 L370 82 L385 77 Z"
            fill="#f8c630"
          />
          <path
            className="principal-sparkle-2"
            d="M418 352 L421 361 L430 364 L421 367 L418 376 L415 367 L406 364 L415 361 Z"
            fill="#93c5fd"
          />
        </svg>
      </div>
      <div className="home-wrap home-principal-grid">
        <div className="principal-arch-wrap">
          <div className="principal-arch-glow" aria-hidden="true" />
          <div className="principal-arch-img">
            <Photo
              id={principal.image}
              alt={principal.name}
              quality={95}
              sizes="(max-width: 860px) 80vw, 340px"
            />
          </div>
          <div className="principal-name-tag">Mrs. Asha A · Principal</div>
        </div>

        <div className="home-principal-copy">
          <span className="home-eyebrow">• A message from our principal</span>
          <h2>
            Inspiring minds.
            <br />
            <em>Shaping futures.</em>
          </h2>
          <div className="principal-quote-card">
            <span className="principal-quote-mark" aria-hidden="true">
              “
            </span>
            <blockquote>
              I believe that parent-teacher-student partnership and management
              support are essential for student success.
            </blockquote>
          </div>
          <div className="principal-meta">
            <strong>{principal.name}</strong>
            <div className="principal-awards">
              <span className="principal-award-chip">
                <Award className="w-3.5 h-3.5" /> Golden Educationist of India
                Award 2013
              </span>
              <span className="principal-award-chip">
                <Award className="w-3.5 h-3.5" /> Indo International Shikshan
                Rathan Award 2018
              </span>
            </div>
          </div>
          <a href={url("principals-message")} className="home-btn home-btn-gold">
            Read principal&apos;s message <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
}

export function HomeVisionAndTeachers() {
  const founder = {
    image: school.profiles["founders-message"].image,
    name: "Shri A. Krishnappa",
    description: "Founder Chairman",
    link: "founders-message.html",
  };
  const team = [founder, ...school["core-team"].slice(0, 6)];
  const teachers = school["our-teachers"];

  return (
    <>
      <section className="home-people-sec" data-scout-section="leadership">
        <div className="home-wrap">
          <div className="home-sec-head">
            <div>
              <span className="home-eyebrow" style={{ color: "var(--home-coral)" }}>
                • Our leadership
              </span>
              <h2 className="home-sec-title">The vision behind SEA.</h2>
            </div>
            <div className="home-sec-right">
              <p>A shared commitment to accessible, quality education.</p>
              <a href={url("core-team")} className="home-outline-btn">
                Meet the full management <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div className="people-7-grid">
            {team.map((member) => {
              const slug = member.link?.replace(/\.html$/, "") || "core-team";
              return (
                <a
                  href={url(slug)}
                  key={member.name}
                  className="person-mini-card"
                >
                  <div className="person-mini-photo">
                    <Photo
                      id={member.image}
                      alt={member.name}
                      sizes="(max-width: 768px) 45vw, 14vw"
                    />
                  </div>
                  <h3>{member.name}</h3>
                  <span>{member.description}</span>
                </a>
              );
            })}
          </div>
        </div>
      </section>

      <TeachersCarouselSection teachers={teachers} />
    </>
  );
}

export function HomeCampusDiscovery() {
  const spots = [
    {
      title: "Atal Tinkering Lab",
      sub: "Robotics & innovation",
      img: 172,
      slug: "atal",
    },
    {
      title: "Library",
      sub: "Books and study",
      img: 326,
      slug: "library",
    },
    {
      title: "Sports grounds",
      sub: "Team spirit & wellbeing",
      img: 322,
      slug: "sports",
    },
  ];

  return (
    <section className="home-campus-sec" data-scout-section="campus">
      <div className="home-wrap">
        <div className="home-sec-head">
          <div>
            <span className="home-eyebrow" style={{ color: "var(--home-blue)" }}>
              • Campus explorer
            </span>
            <h2 className="home-sec-title">
              Behind every door,
              <br />
              <em style={{ color: "var(--home-blue)" }}>a new discovery.</em>
            </h2>
          </div>
          <div className="home-sec-right">
            <p>
              Step inside a green campus where students read, create,
              experiment, and play. Discover the spaces that help every child
              thrive.
            </p>
            <a href={url("infrastructure")} className="home-btn home-btn-blue">
              Book a campus visit
            </a>
          </div>
        </div>

        <div className="campus-showcase">
          <Photo
            id={324}
            alt="SEA School green campus walkway"
            quality={95}
            sizes="92vw"
          />
          <div className="campus-float-tags">
            <a
              href={url("infrastructure")}
              className="campus-tag campus-tag-1"
            >
              <span className="campus-tag-dot" aria-hidden="true" />
              <span>Take a campus journey</span>
            </a>
            <a
              href={url("infrastructure")}
              className="campus-tag campus-tag-hotspot campus-tag-2"
            >
              <span className="campus-hotspot-plus" aria-hidden="true">
                +
              </span>
              <span className="campus-hotspot-label">Green surroundings</span>
            </a>
            <a
              href={url("atal")}
              className="campus-tag campus-tag-hotspot campus-tag-3"
            >
              <span className="campus-hotspot-plus" aria-hidden="true">
                +
              </span>
              <span className="campus-hotspot-label">
                Discovery &amp; learning
              </span>
            </a>
            <a
              href={url("sports")}
              className="campus-tag campus-tag-hotspot campus-tag-4"
            >
              <span className="campus-hotspot-label">Play &amp; movement</span>
              <span className="campus-hotspot-plus" aria-hidden="true">
                +
              </span>
            </a>
          </div>
          <div className="campus-overlay-cards">
            {spots.map((spot) => (
              <a
                href={url(spot.slug)}
                key={spot.slug}
                className="campus-overlay-card"
              >
                <div className="campus-overlay-thumb">
                  <Photo id={spot.img} alt={spot.title} sizes="90px" />
                </div>
                <div>
                  <strong>{spot.title}</strong>
                  <span>{spot.sub}</span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function HomeMemoriesGallery() {
  const photos = [
    { id: 309, alt: "Classical dance performance", label: "Cultural celebrations" },
    { id: 620, alt: "Track and field sports", label: "Sports" },
    { id: 174, alt: "Atal Tinkering Lab rocket model", label: "Science & discovery" },
    { id: 616, alt: "Scouts and Guides outdoor activity", label: "NCC & school life" },
    { id: 36, alt: "Young learners artwork", label: "Creative expression" },
    { id: 621, alt: "Volleyball match on campus", label: "Achievements" },
  ];

  return (
    <section className="home-gallery-sec" data-scout-section="gallery">
      <div className="home-wrap">
        <div className="home-sec-head">
          <div>
            <span className="home-eyebrow" style={{ color: "var(--home-coral)" }}>
              • The SEA gallery
            </span>
            <h2 className="home-sec-title">
              Little moments.{" "}
              <em style={{ color: "var(--home-coral)" }}>Big memories.</em>
            </h2>
          </div>
          <a href={url("photo-gallery")} className="home-outline-btn">
            Explore photo &amp; video gallery{" "}
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>

        <div className="gallery-bento">
          <GalleryVideoTrigger />
          <div className="gallery-mosaic">
            {photos.map((p) => (
              <a
                href={url("photo-gallery")}
                key={p.id}
                className="gallery-mosaic-item"
              >
                <Photo
                  id={p.id}
                  alt={p.alt}
                  sizes="(max-width: 768px) 45vw, 22vw"
                />
                <span className="gallery-mosaic-label">{p.label}</span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function HomeNewsSocialGrid() {
  const items = news.slice(0, 10).map((n) => ({
    title: n.title,
    date: n.date,
    img: n.img,
    slug: n.slug,
    excerpt: n.text.split(". ")[0],
  }));
  return <NewsSocialGridSection items={items} />;
}

export function HomeAdventureCTA() {
  return <AdventureInteractiveCTA />;
}
