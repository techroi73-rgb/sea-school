"use client";

import Image from "next/image";
import { useState, useRef, useEffect } from "react";
import gsap from "gsap";
import {
  ArrowRight,
  Bookmark,
  Briefcase,
  ChevronLeft,
  ChevronRight,
  GraduationCap,
  Heart,
  MessageCircle,
  Phone,
  Play,
  ThumbsUp,
  X,
} from "lucide-react";
import { Photo } from "./UI";
import { film, url } from "@/lib/identity";

const HERO_SLIDES = [
  {
    id: "curiosity",
    bgClass: "hero-bg-royal",
    eyebrow: "• S.E.A. PRIMARY & HIGHER SECONDARY SCHOOL",
    titleTop: "Curiosity",
    titleMid: "takes you",
    titleAccent: "places.",
    subtitle:
      "From the first day of nursery to the next big dream. Discover a school where learning, imagination and character grow together.",
  },
  {
    id: "innovation",
    bgClass: "hero-bg-lab",
    eyebrow: "• ATAL TINKERING LAB & SCIENCE",
    titleTop: "From an idea",
    titleMid: "to a",
    titleAccent: "prototype.",
    subtitle:
      "In our NITI Aayog Atal Tinkering Lab and science laboratories, students turn everyday questions into working models.",
  },
  {
    id: "sports",
    bgClass: "hero-bg-sports",
    eyebrow: "• SPORTS, NCC & SCOUTS",
    titleTop: "Finding strength",
    titleMid: "as a",
    titleAccent: "team.",
    subtitle:
      "From athletics and indoor courts to NCC and Scouts & Guides, students build resilience, discipline and school spirit.",
  },
  {
    id: "culture",
    bgClass: "hero-bg-culture",
    eyebrow: "• ARTS, CULTURE & EXPRESSION",
    titleTop: "Express, lead",
    titleMid: "and",
    titleAccent: "inspire.",
    subtitle:
      "Classical dance, music, debates, and Silver Jubilee celebrations give every student a stage to shine with confidence.",
  },
  {
    id: "campus",
    bgClass: "hero-bg-campus",
    eyebrow: "• K.R. PURAM CAMPUS · EST. 2001",
    titleTop: "A campus built",
    titleMid: "for every",
    titleAccent: "dream.",
    subtitle:
      "Spacious classrooms, a 2,000-seat auditorium, library, and green walkways welcoming Nursery to Class 10.",
  },
];

export function HomeHeroSlider() {
  const [slideIdx, setSlideIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const t = window.setTimeout(
      () => setSlideIdx((i) => (i + 1) % HERO_SLIDES.length),
      6500,
    );
    return () => window.clearTimeout(t);
  }, [slideIdx, paused]);

  const slide = HERO_SLIDES[slideIdx];

  return (
    <section
      aria-label="School highlights"
      className={`home-hero ${slide.bgClass}`}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="home-hero-rings" aria-hidden="true">
        <svg
          className="hero-sparkles-svg"
          viewBox="0 0 800 560"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M40 310 Q 170 490, 520 500 T 790 450"
            stroke="rgba(255,255,255,0.45)"
            strokeWidth="2"
            strokeDasharray="6 7"
          />
          <path
            d="M110 86 L113 96 L123 99 L113 102 L110 112 L107 102 L97 99 L107 96 Z"
            fill="#ffffff"
            opacity="0.85"
          />
          <path
            d="M700 60 L706 78 L724 84 L706 90 L700 108 L694 90 L676 84 L694 78 Z"
            fill="#f8c630"
          />
          <path
            d="M740 330 L744 342 L756 346 L744 350 L740 362 L736 350 L724 346 L736 342 Z"
            fill="#f8c630"
          />
          <path
            d="M575 390 L579 402 L591 406 L579 410 L575 422 L571 410 L559 406 L571 402 Z"
            fill="#ffffff"
            opacity="0.9"
          />
        </svg>
      </div>

      <div className="hero-side-float" aria-label="Quick contact">
        <a href="tel:+917829934560" aria-label="Call admissions">
          <Phone className="w-4 h-4" />
        </a>
        <a
          href="https://wa.me/917829934560"
          className="wa"
          aria-label="Chat on WhatsApp"
        >
          <MessageCircle className="w-4 h-4" />
        </a>
      </div>

      <div className="home-wrap home-hero-grid">
        <div>
          <span
            className="home-eyebrow hero-eyebrow-gold"
            style={{ color: "rgba(255,255,255,0.9)" }}
          >
            <i aria-hidden="true" />
            S.E.A. PRIMARY &amp; HIGHER SECONDARY SCHOOL
          </span>
          <h1>
            {slide.titleTop}
            <br />
            {slide.titleMid}
            <br />
            <em>{slide.titleAccent}</em>
          </h1>
          <p className="home-hero-sub">{slide.subtitle}</p>
          <div className="home-hero-ctas">
            <div className="home-cta-row">
              <a
                href={url("admission-enquiry")}
                className="home-btn home-btn-gold"
              >
                Apply for admission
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
              <a href="tel:+917829934560" className="home-btn home-btn-dark-blue">
                <Phone className="w-4 h-4" /> +91 78299 34560
              </a>
            </div>
          </div>

          <div className="hero-scroll-bar">
            <span>SCROLL TO DISCOVER</span>
            <div className="hero-dots" role="tablist" aria-label="Banner slides">
              {HERO_SLIDES.map((s, i) => (
                <button
                  key={s.id}
                  type="button"
                  role="tab"
                  aria-selected={i === slideIdx}
                  aria-label={`Banner ${i + 1}: ${s.titleTop} ${s.titleAccent}`}
                  className={`hero-dot ${i === slideIdx ? "active" : ""}`}
                  onClick={() => setSlideIdx(i)}
                />
              ))}
            </div>
            <div className="hero-slide-arrows">
              <button
                type="button"
                aria-label="Previous banner"
                onClick={() =>
                  setSlideIdx(
                    (i) => (i - 1 + HERO_SLIDES.length) % HERO_SLIDES.length,
                  )
                }
              >
                <ChevronLeft className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                aria-label="Next banner"
                onClick={() =>
                  setSlideIdx((i) => (i + 1) % HERO_SLIDES.length)
                }
              >
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* Slide-specific Right Visuals */}
        {slideIdx === 0 && (
          <div className="home-hero-visual">
            <div className="hero-polaroid hero-polaroid-1">
              <div className="hero-polaroid-img">
                <Photo
                  id={172}
                  alt="Students building models in the Atal Tinkering Lab"
                  eager
                  quality={95}
                  sizes="(max-width: 960px) 60vw, 28vw"
                />
              </div>
              <span className="hero-polaroid-cap">Atal Tinkering Lab</span>
            </div>
            <div className="hero-polaroid hero-polaroid-2">
              <div className="hero-polaroid-img">
                <Photo
                  id={173}
                  alt="Students working on a hands-on learning project"
                  eager
                  quality={95}
                  sizes="(max-width: 960px) 40vw, 18vw"
                />
              </div>
              <span className="hero-polaroid-cap">Hands-on learning</span>
            </div>
            <div className="hero-polaroid hero-polaroid-3">
              <div className="hero-polaroid-img">
                <Photo
                  id={324}
                  alt="Green campus of SEA School"
                  eager
                  quality={95}
                  sizes="(max-width: 960px) 40vw, 18vw"
                />
              </div>
              <span className="hero-polaroid-cap">Our campus</span>
            </div>
            <div className="hero-welcome-pill" aria-hidden="true">
              Let&apos;s explore SEA!
            </div>
            <div className="hero-mascot-wrap">
              <Image
                src="/robot-scout.png"
                alt="SEA Scout robot mascot surfing on a paper plane"
                width={720}
                height={640}
                quality={95}
                priority
                className="hero-mascot-img"
              />
            </div>
            <div className="hero-scout-badge" aria-hidden="true">
              <i />
              <span>SEA Scout · your campus guide</span>
            </div>
          </div>
        )}

        {slideIdx === 1 && (
          <div className="hero-alt-visual hero-alt-lab">
            <div className="hero-alt-main">
              <Photo
                id={173}
                alt="Students constructing working models in Atal Tinkering Lab"
                eager
                quality={95}
                sizes="(max-width: 960px) 90vw, 42vw"
              />
              <span className="hero-alt-tag">NITI Aayog Atal Tinkering Lab</span>
            </div>
            <div className="hero-alt-inset">
              <Photo
                id={364}
                alt="Science laboratory experiments"
                eager
                quality={95}
                sizes="(max-width: 960px) 45vw, 20vw"
              />
            </div>
          </div>
        )}

        {slideIdx === 2 && (
          <div className="hero-alt-visual hero-alt-sports">
            <div className="hero-sports-card hero-sports-1">
              <Photo
                id={620}
                alt="Track and field athletics at SEA School"
                eager
                quality={95}
                sizes="(max-width: 960px) 50vw, 24vw"
              />
              <span className="hero-alt-tag">Track &amp; Field</span>
            </div>
            <div className="hero-sports-card hero-sports-2">
              <Photo
                id={511}
                alt="Inter-house sports competition"
                eager
                quality={95}
                sizes="(max-width: 960px) 50vw, 24vw"
              />
              <span className="hero-alt-tag">Team Sports</span>
            </div>
            <div className="hero-sports-card hero-sports-3">
              <Photo
                id={351}
                alt="NCC Cadet training"
                eager
                quality={95}
                sizes="(max-width: 960px) 50vw, 24vw"
              />
              <span className="hero-alt-tag">NCC Cadets</span>
            </div>
          </div>
        )}

        {slideIdx === 3 && (
          <div className="hero-alt-visual hero-alt-strip">
            <div className="hero-strip-col">
              <Photo
                id={309}
                alt="Bharatanatyam cultural dance"
                eager
                quality={95}
                sizes="(max-width: 960px) 30vw, 15vw"
              />
            </div>
            <div className="hero-strip-col is-mid">
              <Photo
                id={183}
                alt="25th Year Annual Day celebration"
                eager
                quality={95}
                sizes="(max-width: 960px) 30vw, 15vw"
              />
            </div>
            <div className="hero-strip-col">
              <Photo
                id={14}
                alt="Student stage performance"
                eager
                quality={95}
                sizes="(max-width: 960px) 30vw, 15vw"
              />
            </div>
          </div>
        )}

        {slideIdx === 4 && (
          <div className="hero-alt-visual hero-alt-campus">
            <div className="hero-alt-main">
              <Photo
                id={325}
                alt="Palm-lined entrance to SEA School"
                eager
                quality={95}
                sizes="(max-width: 960px) 90vw, 42vw"
              />
              <span className="hero-alt-tag">K.R. Puram Campus · Since 2001</span>
            </div>
            <div className="hero-alt-inset">
              <Photo
                id={326}
                alt="SEA School Library"
                eager
                quality={95}
                sizes="(max-width: 960px) 45vw, 20vw"
              />
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

type UpdateItem = {
  title: string;
  date: string;
  img: number;
  slug: string;
  excerpt?: string;
};

export function SeaNowBento({
  newsItems,
  noticeItems,
  eventItems,
}: {
  newsItems: UpdateItem[];
  noticeItems: UpdateItem[];
  eventItems: UpdateItem[];
}) {
  const [tab, setTab] = useState<"news" | "notices" | "events">("news");

  const pool =
    tab === "news"
      ? newsItems
      : tab === "notices"
        ? noticeItems
        : eventItems;

  const currentFeatured = pool[0];
  const sideCards = pool.slice(1, 4);

  return (
    <section
      id="sea-now"
      className="home-now-sec home-now-brand"
      data-scout-section="sea-now"
    >
      <div className="home-wrap">
        <div className="home-sec-head">
          <div>
            <span className="home-eyebrow" style={{ color: "#e31e24" }}>
              • News &amp; updates
            </span>
            <h2 className="home-sec-title" style={{ color: "#0b58a8" }}>
              SEA Now.
            </h2>
            <p
              style={{
                color: "#e31e24",
                fontFamily: "var(--font-serif)",
                fontStyle: "italic",
                fontWeight: 500,
                fontSize: "17px",
                margin: "2px 0 0",
              }}
            >
              Your school, in the moment.
            </p>
          </div>

          <div className="flex flex-col items-start sm:items-end gap-3">
            <div className="home-now-tabs">
              <button
                type="button"
                className={`now-tab-btn ${tab === "news" ? "active" : ""}`}
                onClick={() => setTab("news")}
              >
                Latest news
              </button>
              <button
                type="button"
                className={`now-tab-btn ${tab === "notices" ? "active" : ""}`}
                onClick={() => setTab("notices")}
              >
                Notices
              </button>
              <button
                type="button"
                className={`now-tab-btn ${tab === "events" ? "active" : ""}`}
                onClick={() => setTab("events")}
              >
                Event calendar
              </button>
            </div>
            <a href={url("latest-news")} className="home-outline-btn">
              View all updates <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>

        <div className="now-bento">
          <a
            href={url(currentFeatured.slug)}
            key={currentFeatured.slug}
            className="now-feature-card"
          >
            <Photo
              id={currentFeatured.img}
              alt={currentFeatured.title}
              sizes="(max-width: 960px) 100vw, 40vw"
            />
            <div className="now-feature-content">
              <span className="now-date-pill">{currentFeatured.date}</span>
              <h3>{currentFeatured.title}</h3>
              {currentFeatured.excerpt && <p>{currentFeatured.excerpt}</p>}
              <span className="now-read-link">
                Read story <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </div>
          </a>

          <div className="now-list-stack">
            {sideCards.map((item) => (
              <a
                href={url(item.slug)}
                key={item.slug}
                className="now-mini-card"
              >
                <div className="now-mini-thumb">
                  <Photo id={item.img} alt={item.title} sizes="120px" />
                </div>
                <div>
                  <small>{item.date}</small>
                  <h4>{item.title}</h4>
                  {item.excerpt && <p>{item.excerpt}</p>}
                </div>
              </a>
            ))}
          </div>

          <div className="now-admissions-box">
            <div>
              <span className="now-admissions-badge">• 2027–28</span>
              <h3>
                Admissions
                <br />
                are open!
              </h3>
              <p>2027–28 · Nursery – Class 10</p>
              <a href={url("admission-enquiry")} className="now-apply-btn">
                Admission details <ArrowRight className="w-4 h-4" />
              </a>
            </div>
            <div className="now-timings">
              <strong>School events</strong>
              <a href={url("events")} className="now-events-link">
                View event calendar <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

type TeacherItem = {
  image: number;
  name: string;
  description: string;
};

function parseTeacherMeta(description: string) {
  const parts = description.split(/\s*·\s*Experience\s*-\s*/i);
  const qualification = parts[0]?.trim() || description;
  const experienceRaw = parts[1]?.trim() || "";
  const experience = experienceRaw
    .replace(/\s*Years/i, " Yrs")
    .replace(/\s*Year/i, " Yr");
  return { qualification, experience };
}

export function TeachersCarouselSection({
  teachers,
}: {
  teachers: TeacherItem[];
}) {
  const [offset, setOffset] = useState(0);
  const total = teachers.length;
  const visible = Array.from(
    { length: Math.min(7, total) },
    (_, i) => teachers[(offset + i) % total],
  );

  return (
    <section className="home-people-sec tinted" data-scout-section="teachers">
      <div className="home-wrap">
        <div className="home-sec-head">
          <div>
            <span className="home-eyebrow" style={{ color: "var(--home-blue)" }}>
              • Dedicated educators
            </span>
            <h2 className="home-sec-title">The everyday difference.</h2>
          </div>
          <div className="home-sec-right">
            <p>Dedicated educators who make learning personal.</p>
            <a href={url("our-teachers")} className="home-btn home-btn-blue">
              View all teachers <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>

        <div className="people-7-grid">
          {visible.map((teacher) => {
            const { qualification, experience } = parseTeacherMeta(
              teacher.description,
            );
            return (
              <a
                href={url("our-teachers")}
                key={teacher.name}
                className="person-mini-card"
              >
                <div className="person-mini-photo">
                  <Photo
                    id={teacher.image}
                    alt={teacher.name}
                    sizes="(max-width: 768px) 45vw, 14vw"
                  />
                </div>
                <h3>{teacher.name}</h3>
                <div className="teacher-meta-row">
                  <span className="teacher-qual">
                    <GraduationCap
                      size={13}
                      style={{ width: 13, height: 13 }}
                      className="shrink-0"
                    />
                    <span>{qualification}</span>
                  </span>
                  {experience && (
                    <span
                      className="teacher-exp"
                      title={`Experience: ${experience}`}
                    >
                      <Briefcase
                        size={13}
                        style={{ width: 13, height: 13 }}
                        className="shrink-0"
                      />
                      <span>{experience}</span>
                    </span>
                  )}
                </div>
              </a>
            );
          })}
        </div>

        <div className="flex justify-end gap-2 mt-5">
          <button
            type="button"
            className="people-nav-btn"
            aria-label="Previous teachers"
            onClick={() => setOffset((o) => (o - 1 + total) % total)}
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            className="people-nav-btn"
            aria-label="Next teachers"
            onClick={() => setOffset((o) => (o + 1) % total)}
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
}

const ACTIVITY_STAGES = [
  {
    title: "Bharatanatyam & Dance",
    desc: "Classical Bharatanatyam, western dance and cultural expression.",
    img: 309,
    slug: "activities",
    dot: "#f8c630",
  },
  {
    title: "Yoga, Arts & Karate",
    desc: "Mindfulness, creative arts, music, tabla, keyboard and karate.",
    img: 36,
    slug: "activities",
    dot: "#a7f3d0",
  },
  {
    title: "Robotics & ATL",
    desc: "Hands-on robotics workshops, abacus and working science models.",
    img: 172,
    slug: "atal",
    dot: "#ddd6fe",
  },
  {
    title: "NCC Cadets",
    desc: "Cadet training, parades, discipline and national service.",
    img: 351,
    slug: "ncc",
    dot: "#f8c630",
  },
  {
    title: "Scouts & Guides",
    desc: "Outdoor skills, tree planting and community service.",
    img: 614,
    slug: "scouts-guides",
    dot: "#a7f3d0",
  },
  {
    title: "Sports & Athletics",
    desc: "Track & field, basketball, badminton, cricket and indoor games.",
    img: 620,
    slug: "sports",
    dot: "#ddd6fe",
  },
];

export function LittleStepsActivities() {
  const [offset, setOffset] = useState(0);
  const [paused, setPaused] = useState(false);
  const total = ACTIVITY_STAGES.length;

  useEffect(() => {
    if (paused) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    const t = window.setInterval(() => {
      setOffset((o) => (o + 1) % total);
    }, 3500);
    return () => window.clearInterval(t);
  }, [paused, total]);

  const visible = Array.from(
    { length: 3 },
    (_, i) => ACTIVITY_STAGES[(offset + i) % total],
  );
  const slotCls = ["stage-card-1", "stage-card-2", "stage-card-3"];

  return (
    <section
      className="home-stages-sec"
      data-scout-section="learning-journey"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="home-wrap">
        <div className="home-sec-head">
          <div>
            <span
              className="home-eyebrow"
              style={{ color: "var(--home-coral)" }}
            >
              • Activities at SEA School
            </span>
            <h2 className="home-sec-title">
              Big dreams start
              <br />
              <em style={{ color: "var(--home-coral)" }}>with little steps.</em>
            </h2>
          </div>
          <div className="home-sec-right">
            <p>
              From Bharatanatyam, yoga and karate to robotics, NCC, Scouts &amp;
              Guides and sports — every child discovers their passion.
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
            {visible.map((s, idx) => (
              <a
                href={url(s.slug)}
                key={s.title}
                className={`stage-photo-card stage-step-in ${slotCls[idx]}`}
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

export function GalleryVideoTrigger() {
  const [playing, setPlaying] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);

  return (
    <>
      <button
        type="button"
        className="gallery-video-card"
        onClick={() => {
          window.dispatchEvent(new CustomEvent("sea:stop-narration"));
          setPlaying(true);
          dialog.current?.showModal();
        }}
      >
        <Photo
          id={325}
          alt="Watch our school film"
          sizes="(max-width: 900px) 100vw, 35vw"
        />
        <span className="gallery-video-pill">• SCHOOL FILM</span>
        <div className="gallery-play-center">
          <span className="gallery-play-btn">
            <Play fill="currentColor" className="w-6 h-6 ml-0.5" />
          </span>
        </div>
        <div className="gallery-video-label">
          <strong>Watch our school film</strong>
          <span>Excellence at SEA</span>
        </div>
      </button>

      <dialog
        aria-label="School film"
        ref={dialog}
        className="viewer"
        onClose={() => setPlaying(false)}
      >
        <button
          aria-label="Close film"
          className="close"
          onClick={() => dialog.current?.close()}
        >
          <X />
        </button>
        {playing && (
          <iframe
            title="School film"
            allow="autoplay; fullscreen"
            src={film + "?autoplay=1"}
            allowFullScreen
          />
        )}
        <a href="https://www.youtube.com/watch?v=jjKeeCmD9_E">
          Watch on YouTube
        </a>
      </dialog>
    </>
  );
}

const tourPhotos = [
  { id: 172, alt: "Students working in the Atal Tinkering Lab" },
  { id: 173, alt: "Hands-on robotics project in the Atal Tinkering Lab" },
  { id: 368, alt: "Students conducting experiments in the science lab" },
  { id: 327, alt: "Students reading in the school library" },
  { id: 364, alt: "Practical science learning in the laboratory" },
  { id: 324, alt: "SEA School campus grounds and walkway" },
  { id: 620, alt: "Students competing on the athletics track" },
  { id: 309, alt: "Cultural dance performance at SEA School" },
];

export function VisualTourSection() {
  const [offset, setOffset] = useState(0);
  const total = tourPhotos.length;
  const visible = Array.from(
    { length: 4 },
    (_, i) => tourPhotos[(offset + i) % total],
  );

  return (
    <section className="home-tour-sec" aria-label="Visual tour of our School">
      <div className="home-tour-orbits" aria-hidden="true" />
      <div className="home-wrap relative z-10">
        <h2 className="home-tour-title">Visual tour of our School</h2>

        <div className="home-tour-grid">
          {visible.map((photo) => (
            <div key={photo.id} className="home-tour-card">
              <Photo
                id={photo.id}
                alt={photo.alt}
                sizes="(max-width: 768px) 90vw, 23vw"
              />
            </div>
          ))}
        </div>

        <div className="home-tour-controls">
          <button
            type="button"
            className="home-tour-arrow"
            aria-label="Previous photos"
            onClick={() => setOffset((o) => (o - 1 + total) % total)}
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            className="home-tour-arrow"
            aria-label="Next photos"
            onClick={() => setOffset((o) => (o + 1) % total)}
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
}

export function NewsSocialGridSection({ items }: { items: UpdateItem[] }) {
  const [offset, setOffset] = useState(0);
  const [paused, setPaused] = useState(false);
  const total = items.length;

  useEffect(() => {
    if (paused || total <= 5) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    const t = window.setInterval(() => {
      setOffset((o) => (o + 1) % total);
    }, 3200);
    return () => window.clearInterval(t);
  }, [paused, total]);

  const visible = Array.from(
    { length: Math.min(5, total) },
    (_, i) => items[(offset + i) % total],
  );

  return (
    <section
      id="events"
      className="home-social-sec"
      data-scout-section="events"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="social-bg-actors" aria-hidden="true">
        <Image
          src="/robot-scout.png"
          alt=""
          width={140}
          height={124}
          className="social-bg-robo social-robo-1"
        />
        <Image
          src="/astronaut.png"
          alt=""
          width={130}
          height={115}
          className="social-bg-robo social-robo-2"
        />
        <Image
          src="/robot-scout.png"
          alt=""
          width={110}
          height={98}
          className="social-bg-robo social-robo-3"
        />
        <span className="social-bg-star social-star-1">✦</span>
        <span className="social-bg-star social-star-2">✦</span>
        <span className="social-bg-star social-star-3">✦</span>
      </div>

      <div className="home-wrap relative z-10">
        <div className="now-social-header">
          <span className="now-social-kicker">Latest News &amp; Campus</span>
          <h2 className="now-social-title">
            <span>School</span> Events &amp; News
          </h2>
        </div>

        <div className="now-social-grid">
          {visible.map((item, idx) => (
            <a
              href={url(item.slug)}
              key={item.slug}
              className={`now-social-card now-social-step ${idx === 2 ? "is-staggered" : ""}`}
            >
              <div className="now-social-img">
                <Photo
                  id={item.img}
                  alt={item.title}
                  sizes="(max-width: 768px) 90vw, 20vw"
                />
              </div>
              <div className="now-social-icons" aria-hidden="true">
                <Heart className="w-3.5 h-3.5 fill-current" />
                <ThumbsUp className="w-3.5 h-3.5" />
                <Bookmark className="w-3.5 h-3.5 fill-current" />
              </div>
              <div className="now-social-body">
                <div className="now-social-meta">
                  <span className="now-social-avatar">S</span>
                  <span className="now-social-date">{item.date}</span>
                </div>
                <p className="now-social-text">
                  <strong>{item.title}</strong>
                  {item.excerpt ? ` — ${item.excerpt}` : ""}
                </p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

const ADVENTURE_ACTIONS = [
  {
    label: "Apply online",
    href: url("admission-enquiry"),
    cls: "home-btn-gold",
    desc: "Submit your 2027–28 Nursery to Class 10 admission enquiry in minutes.",
    icon: null,
  },
  {
    label: "Book a campus visit",
    href: url("contact-us"),
    cls: "home-btn-ghost",
    desc: "Tour our K.R. Puram classrooms, Atal Tinkering Lab, library & sports grounds.",
    icon: null,
  },
  {
    label: "WhatsApp admissions",
    href: "https://wa.me/917829934560",
    cls: "home-btn-green",
    desc: "Chat directly with our admissions desk for fee structure and age criteria.",
    icon: "wa",
  },
  {
    label: "+91 78299 34560",
    href: "tel:+917829934560",
    cls: "home-btn-ghost",
    desc: "Speak with our office Mon–Fri (8:30 AM – 4:00 PM) & Sat (until 1:00 PM).",
    icon: "phone",
  },
] as const;

export function AdventureInteractiveCTA() {
  const [activeIdx, setActiveIdx] = useState<number>(0);
  const [hoverPaused, setHoverPaused] = useState(false);
  const mascotRef = useRef<HTMLDivElement>(null);

  // Smooth, clean figure-8 / banking flight inside its own clear right-side space
  useEffect(() => {
    const node = mascotRef.current;
    if (!node) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    const tl = gsap.timeline({ repeat: -1, yoyo: true });
    tl.fromTo(
      node,
      { x: 10, y: 10, rotation: 3 },
      {
        x: -14,
        y: -16,
        rotation: -4,
        duration: 3.4,
        ease: "sine.inOut",
      },
    );
    return () => {
      tl.kill();
    };
  }, []);

  // Spotlight each button one after another without resizing/jumping the pills
  useEffect(() => {
    if (hoverPaused) return;
    const t = window.setInterval(() => {
      setActiveIdx((i) => (i + 1) % ADVENTURE_ACTIONS.length);
    }, 2800);
    return () => window.clearInterval(t);
  }, [hoverPaused]);

  const activeBtn = ADVENTURE_ACTIONS[activeIdx];

  return (
    <section className="home-adventure-cta" data-scout-section="admissions">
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

        <div
          className="adventure-actions"
          onMouseEnter={() => setHoverPaused(true)}
          onMouseLeave={() => setHoverPaused(false)}
        >
          {ADVENTURE_ACTIONS.map((btn, idx) => {
            const isSpotlight = activeIdx === idx;
            return (
              <a
                key={btn.label}
                href={btn.href}
                onMouseEnter={() => setActiveIdx(idx)}
                onFocus={() => {
                  setHoverPaused(true);
                  setActiveIdx(idx);
                }}
                onBlur={() => setHoverPaused(false)}
                className={`home-btn ${btn.cls} adventure-btn-item ${isSpotlight ? "is-spotlight" : ""}`}
              >
                <span className="adventure-btn-main">
                  {btn.icon === "wa" && <MessageCircle className="w-4 h-4" />}
                  {btn.icon === "phone" && <Phone className="w-4 h-4" />}
                  <span>{btn.label}</span>
                </span>
              </a>
            );
          })}
          <p className="adventure-info-bar" aria-live="polite">
            {activeBtn.desc}
          </p>
        </div>

        <div className="adventure-mascot" ref={mascotRef}>
          <Image
            src="/astronaut.png"
            alt="SEA School flying mascot"
            width={290}
            height={256}
          />
        </div>
      </div>
    </section>
  );
}
