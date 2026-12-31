import Image from "next/image";
import { ArrowRight, MessageCircle, Phone } from "lucide-react";
import { news, school } from "@/lib/content";
import announcements from "@/lib/announcements.json";
import { film, url } from "@/lib/identity";
import { Photo } from "./UI";
import {
  GalleryVideoTrigger,
  NewsSocialGridSection,
  SeaNowBento,
  TeachersCarouselSection,
} from "./HomeInteractive";

export function HomeHero() {
  const videoId = film.split("/").pop() || "jjKeeCmD9_E";
  return (
    <section aria-label="School highlights" className="home-hero">
      <div className="home-hero-video-bg" aria-hidden="true">
        <Photo id={324} alt="SEA School campus" eager sizes="100vw" />
        <iframe
          src={`${film}?autoplay=1&mute=1&loop=1&playlist=${videoId}&controls=0&showinfo=0&rel=0&modestbranding=1&playsinline=1&iv_load_policy=3`}
          title="SEA School campus video banner"
          allow="autoplay; encrypted-media"
          tabIndex={-1}
        />
      </div>
      <div className="home-wrap home-hero-grid">
        <div>
          <h1>
            Curiosity
            <br />
            takes you
            <br />
            <em>places.</em>
          </h1>
          <p className="home-hero-sub">
            From the first day at nursery to the last at school. Discover a
            place where learning, imagination and character grow together.
          </p>
          <div className="home-hero-ctas">
            <div className="home-cta-row">
              <a href={url("admission-enquiry")} className="home-btn home-btn-gold">
                Apply for admissions
              </a>
              <a href={url("contact-us")} className="home-btn home-btn-ghost">
                Book a campus visit
              </a>
            </div>
            <div className="home-cta-row">
              <a
                href="https://wa.me/917829934560"
                className="home-btn home-btn-green"
              >
                <MessageCircle className="w-4 h-4" /> Chat on WhatsApp
              </a>
              <a href="tel:+917975365727" className="home-btn home-btn-dark-blue">
                <Phone className="w-4 h-4" /> +91 79753 65727
              </a>
            </div>
          </div>
        </div>

        <div className="home-hero-right-spacer" aria-hidden="true" />
      </div>
    </section>
  );
}

export function HomeStatsStrip() {
  return (
    <section aria-label="Key highlights" className="home-stats-strip">
      <div className="home-wrap home-stats-grid">
        <div className="home-stat-item">
          <span className="home-stat-num">25</span>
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
      img: 620,
      title: "Super sports",
      desc: "Teamwork, discipline and the thrill of competition.",
      slug: "sports",
    },
    {
      letter: "E",
      cls: "sea-card-e",
      img: 172,
      title: "Excellent education",
      desc: "Learning by doing, dedicated teachers and an innovative curriculum.",
      slug: "curriculam",
    },
    {
      letter: "A",
      cls: "sea-card-a",
      img: 309,
      title: "Amazing activities",
      desc: "A stage for expression, culture, confidence and life skills.",
      slug: "activities",
    },
  ];

  return (
    <section className="home-sea-dark">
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
  const featured = {
    title: news[0].title,
    date: news[0].date,
    img: news[0].img,
    slug: news[0].slug,
    excerpt:
      "A Silver Jubilee celebration of student talent and the SEA community.",
  };
  const newsItems = news.slice(1, 4).map((n) => ({
    title: n.title,
    date: n.date,
    img: n.img,
    slug: n.slug,
    excerpt: n.text.split(". ")[0],
  }));
  const noticeItems = announcements.slice(0, 3).map((a, idx) => ({
    title: a.title,
    date: "Notice · 2027–28",
    img: [183, 184, 73][idx] ?? 183,
    slug: a.slug,
  }));
  const eventItems = news.slice(4, 7).map((n) => ({
    title: n.title,
    date: n.date,
    img: n.img,
    slug: n.slug,
    excerpt: n.text.split(". ")[0],
  }));

  return (
    <SeaNowBento
      featured={featured}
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
    <section className="home-stages-sec">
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
    <section className="home-principal-sec">
      <div className="home-wrap home-principal-grid">
        <div className="principal-circle-wrap">
          <div className="principal-circle-ring" aria-hidden="true" />
          <div className="principal-circle-img">
            <Photo
              id={principal.image}
              alt={principal.name}
              sizes="(max-width: 860px) 80vw, 320px"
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
          <blockquote>
            I believe that parent-teacher-student partnership and management
            support are essential for student success.
          </blockquote>
          <p className="principal-meta">
            <strong>{principal.name}</strong>
            <br />
            Golden Educationist of India Award 2013
            <br />
            Indo International Shikshan Rathan Award 2018
          </p>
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
      <section className="home-people-sec">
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
    <section className="home-campus-sec">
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
            sizes="92vw"
          />
          <div className="campus-float-tags" aria-hidden="true">
            <span className="campus-tag campus-tag-1">• Take a campus journey</span>
            <span className="campus-tag campus-tag-2">• Green surroundings</span>
            <span className="campus-tag campus-tag-3">• Discovery &amp; learning</span>
            <span className="campus-tag campus-tag-4">• Play &amp; movement</span>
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
    <section className="home-gallery-sec">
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
  const items = news.slice(4, 9).map((n) => ({
    title: n.title,
    date: n.date,
    img: n.img,
    slug: n.slug,
    excerpt: n.text.split(". ")[0],
  }));
  return <NewsSocialGridSection items={items} />;
}

export function HomeAdventureCTA() {
  return (
    <section className="home-adventure-cta">
      <div className="home-wrap adventure-grid">
        <div>
          <span className="home-eyebrow" style={{ color: "#ffe270" }}>
            • Admissions open · Academic year 2027–28
          </span>
          <h2>
            Ready for the
            <br />
            <em>next adventure?</em>
          </h2>
          <p>Nursery to Class 10 · Begin at S.E.A. School.</p>
        </div>

        <div className="adventure-actions">
          <a href={url("admission-enquiry")} className="home-btn home-btn-gold">
            Apply online
          </a>
          <a href={url("contact-us")} className="home-btn home-btn-ghost">
            Book a campus visit
          </a>
          <a
            href="https://wa.me/917829934560"
            className="home-btn home-btn-green"
          >
            <MessageCircle className="w-4 h-4" /> WhatsApp admissions
          </a>
          <a href="tel:+917829934560" className="home-btn home-btn-ghost">
            <Phone className="w-4 h-4" /> +91 78299 34560
          </a>
        </div>

        <div className="adventure-mascot">
          <Image
            src="/astronaut.png"
            alt="SEA School astronaut mascot"
            width={240}
            height={212}
          />
        </div>
      </div>
    </section>
  );
}
