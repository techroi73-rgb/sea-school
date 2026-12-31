"use client";

import { useState, useRef } from "react";
import {
  ArrowRight,
  Bookmark,
  ChevronLeft,
  ChevronRight,
  Heart,
  Play,
  ThumbsUp,
  X,
} from "lucide-react";
import { Photo } from "./UI";
import { film, url } from "@/lib/identity";

type UpdateItem = {
  title: string;
  date: string;
  img: number;
  slug: string;
  excerpt?: string;
};

export function SeaNowBento({
  featured,
  newsItems,
  noticeItems,
  eventItems,
}: {
  featured: UpdateItem;
  newsItems: UpdateItem[];
  noticeItems: UpdateItem[];
  eventItems: UpdateItem[];
}) {
  const [tab, setTab] = useState<"news" | "notices" | "events">("news");
  const activeList =
    tab === "news"
      ? newsItems
      : tab === "notices"
        ? noticeItems
        : eventItems;

  return (
    <section id="sea-now" className="home-now-sec">
      <div className="home-wrap">
        <div className="home-sec-head">
          <div>
            <span className="home-eyebrow" style={{ color: "var(--home-coral)" }}>
              • News &amp; updates
            </span>
            <h2 className="home-sec-title">SEA Now.</h2>
            <p
              style={{
                color: "var(--home-coral)",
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
          <a href={url(featured.slug)} className="now-feature-card">
            <Photo
              id={featured.img}
              alt={featured.title}
              sizes="(max-width: 960px) 100vw, 40vw"
            />
            <div className="now-feature-content">
              <span className="now-date-pill">{featured.date}</span>
              <h3>{featured.title}</h3>
              {featured.excerpt && <p>{featured.excerpt}</p>}
              <span className="now-read-link">
                Read story <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </div>
          </a>

          <div className="now-list-stack">
            {activeList.map((item) => (
              <a
                href={url(item.slug)}
                key={item.slug + item.title}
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
    <section className="home-people-sec tinted">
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
          {visible.map((teacher) => (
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
              <span>{teacher.description}</span>
            </a>
          ))}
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

export function GalleryVideoTrigger() {
  const [playing, setPlaying] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);

  return (
    <>
      <button
        type="button"
        className="gallery-video-card"
        onClick={() => {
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
  return (
    <section id="events" className="home-social-sec">
      <div className="home-wrap">
        <div className="now-social-header">
          <span className="now-social-kicker">Campus</span>
          <h2 className="now-social-title">
            <span>School</span> Events
          </h2>
        </div>

        <div className="now-social-grid">
          {items.slice(0, 5).map((item, idx) => (
            <a
              href={url(item.slug)}
              key={item.slug + item.title}
              className={`now-social-card ${idx === 2 ? "is-staggered" : ""}`}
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
