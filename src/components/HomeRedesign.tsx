import Image from "next/image";
import { ArrowRight, MessageCircle, Phone } from "lucide-react";
import { news, school } from "@/lib/content";
import announcements from "@/lib/announcements.json";
import { url } from "@/lib/identity";
import { Photo } from "./UI";
import {
  AdventureInteractiveCTA,
  GalleryVideoTrigger,
  HomeHeroSlider,
  LittleStepsActivities,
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
      customSrc: "/excellent-infrastructure.jpg",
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
                  {"customSrc" in item && item.customSrc ? (
                    <Image
                      src={item.customSrc}
                      alt={item.title}
                      fill
                      sizes="(max-width: 820px) 60vw, 20vw"
                      className="object-cover"
                    />
                  ) : (
                    <Photo
                      id={item.img}
                      alt={item.title}
                      sizes="(max-width: 820px) 60vw, 20vw"
                    />
                  )}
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
  const newsItems = news.slice(0, 4).map((n) => ({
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
  return <LittleStepsActivities />;
}

export function HomePrincipal() {
  const principal = school.profiles["principals-message"];
  return (
    <section className="home-principal-sec" data-scout-section="principal">
      <div className="home-wrap home-principal-grid">
        <div className="principal-arch-wrap">
          <div className="principal-bg-rings" aria-hidden="true">
            <svg viewBox="0 0 700 580" fill="none" aria-hidden="true">
              <ellipse
                className="principal-spin-ring"
                cx="330"
                cy="290"
                rx="300"
                ry="230"
                transform="rotate(-14 330 290)"
                stroke="rgba(255, 255, 255, 0.34)"
                strokeWidth="1.4"
              />
              <ellipse
                className="principal-spin-ring-rev"
                cx="370"
                cy="275"
                rx="285"
                ry="245"
                transform="rotate(18 370 275)"
                stroke="rgba(255, 255, 255, 0.26)"
                strokeWidth="1.3"
              />
              <circle
                cx="340"
                cy="300"
                r="258"
                stroke="rgba(255, 255, 255, 0.22)"
                strokeWidth="1.2"
              />
            </svg>
          </div>
          <svg
            className="principal-sparkle-1"
            viewBox="0 0 32 32"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M16 0 L19.5 12.5 L32 16 L19.5 19.5 L16 32 L12.5 19.5 L0 16 L12.5 12.5 Z"
              fill="#f8c630"
            />
          </svg>
          <svg
            className="principal-sparkle-2"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M12 0 L14.5 9.5 L24 12 L14.5 14.5 L12 24 L9.5 14.5 L0 12 L9.5 9.5 Z"
              fill="#7dd3fc"
            />
          </svg>
          <div className="principal-arch-img">
            <Image
              src="/principal-asha.jpg"
              alt={principal.name}
              fill
              quality={95}
              sizes="(max-width: 860px) 80vw, 340px"
              className="object-cover"
            />
            <div className="principal-name-tag">
              <span className="principal-name-big">Mrs. Asha A</span> · Principal
            </div>
          </div>
        </div>

        <div className="home-principal-copy">
          <span className="home-eyebrow">• A message from our principal</span>
          <h2>
            Inspiring minds.
            <br />
            <em>Shaping futures.</em>
          </h2>
          <div className="principal-quote-row">
            <span className="principal-quote-mark" aria-hidden="true">
              “
            </span>
            <blockquote>
              I believe that parent-teacher-student partnership and management
              support are essential for student success.
            </blockquote>
          </div>
          <p className="principal-body-text">
            Our school is a part of a larger community that values kindness,
            empathy, social-emotional learning, character development and
            academic achievement.
          </p>
          <p className="principal-body-text">
            As the Principal, I am committed to being approachable and
            responsive to our school community — working together through
            teamwork and mutual respect for many more years of inspiring minds
            and shaping futures.
          </p>
          <div className="principal-footer-row">
            <p className="principal-meta">
              <strong className="principal-meta-name">Mrs. Asha A</strong> · M.A., M.Ed.
              <br />
              Golden Educationist of India Award 2013
              <br />
              Indo International Shikshan Rathan Award 2018
            </p>
            <a
              href={url("principals-message")}
              className="home-btn home-btn-gold"
            >
              Read principal&apos;s message <ArrowRight className="w-4 h-4" />
            </a>
          </div>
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
