"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { ChevronDown, X } from "lucide-react";
import { useReducedMotion } from "motion/react";
import { url, email } from "@/lib/identity";
import { news } from "@/lib/content";
import type { Section, Destination } from "@/lib/navigation";
import { Photo } from "./UI";

type Props = {
  sections: Section[];
  direct: { home: Destination; contact: Destination };
};

const PRIMARY_PILLARS = [
  { prefix: "OUR", main: "SCHOOL", slug: "about-us" },
  { prefix: "ACADEMIC", main: "LEARNING", slug: "curriculam" },
  { prefix: "JOIN", main: "ADMISSIONS", slug: "admission-enquiry" },
  { prefix: "STUDENT", main: "LIFE", slug: "activities" },
  { prefix: "GET IN", main: "TOUCH", slug: "contact-us" },
];

const DIRECTORY_COLS = [
  [
    {
      heading: "ABOUT US",
      links: [
        { label: "overview", slug: "about-us" },
        { label: "principal's message", slug: "principals-message" },
        { label: "founder's message", slug: "founders-message" },
        { label: "core team", slug: "core-team" },
        { label: "our teachers", slug: "our-teachers" },
      ],
    },
    {
      heading: "ADMISSIONS",
      links: [
        { label: "admission procedure", slug: "admission-procedure" },
        { label: "apply online", slug: "admission-enquiry" },
        { label: "school policies", slug: "school-policies" },
        { label: "terms & conditions", slug: "terms-conditions" },
        { label: "privacy policy", slug: "privacy" },
      ],
    },
    {
      heading: "TOPPERS",
      links: [
        { label: "2024–25 results", slug: "2024-25-results" },
        { label: "2023–24 results", slug: "2023-24-results" },
        { label: "2022–23 results", slug: "2022-23-results" },
      ],
    },
  ],
  [
    {
      heading: "ACADEMICS & ATAL",
      links: [
        { label: "curriculum", slug: "curriculam" },
        { label: "atal", slug: "atal" },
        { label: "early years", slug: "early-years" },
        { label: "primary school", slug: "primary" },
        { label: "secondary school", slug: "secondary" },
      ],
    },
    {
      heading: "LEADERSHIP",
      links: [
        { label: "chairman", slug: "chairman" },
        { label: "secretary", slug: "secretary" },
        { label: "ceo", slug: "ceo" },
        { label: "director", slug: "director" },
      ],
    },
    {
      heading: "LIFE@SEA",
      links: [
        { label: "achievements", slug: "achievements" },
        { label: "activities", slug: "activities" },
        { label: "alumni talks", slug: "alumni-talks" },
        { label: "magazine", slug: "magazine" },
      ],
    },
  ],
  [
    {
      heading: "CAMPUS & FACILITIES",
      links: [
        { label: "infrastructure", slug: "infrastructure" },
        { label: "library", slug: "library" },
        { label: "science lab", slug: "science-Lab" },
        { label: "transportation", slug: "transportation" },
        { label: "sports", slug: "sports" },
      ],
    },
    {
      heading: "STUDENT ENGAGEMENT",
      links: [
        { label: "ncc", slug: "ncc" },
        { label: "scouts & guides", slug: "scouts-guides" },
        { label: "students testimonials", slug: "students-testimonials" },
        { label: "photo gallery", slug: "photo-gallery" },
        { label: "video gallery", slug: "video-gallery" },
      ],
    },
    {
      heading: "NEWS & EVENTS",
      links: [
        { label: "latest news", slug: "latest-news" },
        { label: "events", slug: "events" },
        { label: "contact us", slug: "contact-us" },
      ],
    },
  ],
];

export function MainNavigation({}: Props) {
  const path = usePathname();
  const modal = useRef<HTMLDialogElement>(null);
  const [opened, setOpened] = useState(false);
  const reduce = useReducedMotion();
  const isCurrent = (slug: string) => url(slug) === path;
  const latestNews = news.slice(0, 3);

  function show() {
    window.dispatchEvent(new CustomEvent("sea:stop-narration"));
    setOpened(true);
    modal.current?.showModal();
    modal.current?.scrollTo({ top: 0, behavior: "instant" });
  }

  function close() {
    const node = modal.current;
    if (!node) return;
    if (!reduce && node.open) {
      const animation = node.animate([{ opacity: 1 }, { opacity: 0 }], {
        duration: 200,
        easing: "ease-out",
      });
      animation.onfinish = () => node.close();
    } else {
      node.close();
    }
  }

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && opened) close();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [opened]);

  return (
    <>
      <button
        className="menu-open"
        type="button"
        onClick={show}
        aria-expanded={opened}
        aria-haspopup="dialog"
        aria-controls="school-menu"
      >
        <span>Menu</span>
        <i aria-hidden="true">
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            stroke="currentColor"
            fill="none"
          >
            <path d="M10 6h11M4 12h15M3 18h11" />
          </svg>
        </i>
      </button>

      <dialog
        className="school-menu ref-menu"
        id="school-menu"
        ref={modal}
        aria-label="School navigation"
        onCancel={(e) => {
          e.preventDefault();
          close();
        }}
        onClose={() => setOpened(false)}
      >
        {opened && (
          <div className="ref-menu-shell">
            <div className="ref-menu-topbar">
              <a href="/" className="ref-menu-home" onClick={close}>
                HOME
              </a>
              <button
                type="button"
                className="ref-menu-close"
                aria-label="Close menu"
                onClick={close}
                autoFocus
              >
                <span className="ref-menu-close-label">MENU</span>
                <X className="w-5 h-5" />
              </button>
            </div>

            <nav className="ref-menu-container" aria-label="Main navigation">
              <div className="ref-menu-grid">
                {/* Column 1: 5 Primary Pillars + Contact Info */}
                <div className="ref-menu-col1">
                  <ul className="ref-menu-pillars">
                    {PRIMARY_PILLARS.map((item) => (
                      <li
                        key={item.slug}
                        className={
                          isCurrent(item.slug) ? "current-menu-item" : ""
                        }
                      >
                        <a href={url(item.slug)}>
                          <span className="ref-pillar-prefix">
                            {item.prefix}
                          </span>
                          <span className="ref-pillar-main">{item.main}</span>
                        </a>
                      </li>
                    ))}
                  </ul>
                  <div className="ref-menu-left-info">
                    <strong>SEA PRIMARY &amp; HIGHER SECONDARY SCHOOL</strong>
                    <span>Ayyappa Nagar, K.R. Puram, Bengaluru 560049</span>
                    <a href="tel:+917975365727">+91 79753 65727</a>
                    <a href={"mailto:" + email}>{email}</a>
                  </div>
                </div>

                {/* Columns 2, 3 & 4: Complete Secondary Link Directory */}
                <div className="ref-menu-directory">
                  {DIRECTORY_COLS.map((col, colIdx) => (
                    <div key={colIdx} className="ref-menu-subcol">
                      {col.map((grp) => (
                        <div key={grp.heading} className="ref-menu-group">
                          <h3 className="ref-menu-subhead">{grp.heading}</h3>
                          <ul>
                            {grp.links.map((l) => (
                              <li
                                key={l.slug}
                                className={
                                  isCurrent(l.slug) ? "current-menu-item" : ""
                                }
                              >
                                <a href={url(l.slug)}>{l.label}</a>
                              </li>
                            ))}
                          </ul>
                          <details className="ref-menu-accordion">
                            <summary>
                              <span>{grp.heading}</span>
                              <ChevronDown className="w-4 h-4" />
                            </summary>
                            <ul>
                              {grp.links.map((l) => (
                                <li key={l.slug}>
                                  <a href={url(l.slug)}>{l.label}</a>
                                </li>
                              ))}
                            </ul>
                          </details>
                        </div>
                      ))}
                    </div>
                  ))}
                </div>

                {/* Column 4: Latest News Feed (Desktop) */}
                <div className="ref-menu-news">
                  <h3 className="ref-menu-subhead">LATEST NEWS</h3>
                  <div className="ref-news-stack">
                    {latestNews.map((n) => (
                      <a
                        href={url(n.slug)}
                        key={n.slug}
                        className="ref-news-card"
                      >
                        <div className="ref-news-thumb">
                          <Photo id={n.img} alt={n.title} sizes="160px" />
                        </div>
                        <div className="ref-news-meta">
                          <span className="ref-news-date">{n.date}</span>
                          <span className="ref-news-title">{n.title}</span>
                        </div>
                      </a>
                    ))}
                  </div>
                  <a href={url("latest-news")} className="ref-news-viewall">
                    VIEW ALL
                  </a>
                  <div className="ref-menu-25badge">
                    <Image
                      src="/25-years-logo.png"
                      alt="25th Years of Celebration — South East Asian Education Trust"
                      width={520}
                      height={490}
                      quality={95}
                    />
                  </div>
                </div>
              </div>

              <div className="ref-menu-credits">
                <span>
                  © sea primary and higher secondary school · k.r. puram,
                  bengaluru ·{" "}
                </span>
                <a href="/privacy.html">privacy policy</a>
                <span> · </span>
                <a href="/terms-conditions.html">terms &amp; conditions</a>
              </div>
            </nav>
          </div>
        )}
      </dialog>
    </>
  );
}
