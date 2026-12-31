import type { ReactNode } from "react";
import {
  ArrowRight,
  Bookmark,
  CheckCircle2,
  ChevronRight,
  Quote,
  type LucideIcon,
} from "lucide-react";
import { Photo } from "@/components/UI";
import { url } from "@/lib/identity";
import { AnimatedCounter, InnerReveal } from "./InnerMotion";

export type HeroVariant = "brand" | "photographic" | "split" | "editorial";

export function InnerBreadcrumbs({
  group,
  title,
}: {
  group: string;
  title: string;
  dark?: boolean;
}) {
  return (
    <nav aria-label="Breadcrumb" className="ip-crumb">
      <a href="/">Home</a>
      <ChevronRight />
      <span>{group}</span>
      <ChevronRight />
      <span aria-current="page">{title}</span>
    </nav>
  );
}

export function InnerHero({
  variant = "brand",
  group,
  title,
  summary,
  photoId,
  eyebrow,
  badges = [],
  actions,
}: {
  variant?: HeroVariant;
  group: string;
  title: string;
  summary: string;
  photoId?: number;
  eyebrow?: string;
  badges?: string[];
  actions?: ReactNode;
}) {
  return (
    <header className="ip-hero">
      {variant === "photographic" && photoId ? (
        <>
          <div className="ip-hero-photo-bg">
            <Photo id={photoId} alt={title} sizes="100vw" eager />
          </div>
          <div className="ip-hero-photo-scrim" aria-hidden="true" />
        </>
      ) : null}

      <div className="ip-hero-watermark" aria-hidden="true">
        {title}
      </div>

      <div
        className={`ip-wrap relative z-10 ${
          variant === "split" && photoId ? "ip-hero-split-grid" : ""
        }`}
      >
        <InnerReveal>
          <div>
            <InnerBreadcrumbs group={group} title={title} />
            {eyebrow && <div className="ip-hero-eyebrow">• {eyebrow}</div>}
            <h1 className="ip-hero-title">{title}</h1>
            <div className="ip-hero-rule" aria-hidden="true" />
            <p className="ip-hero-lead">{summary}</p>
            {badges.length > 0 && (
              <div className="ip-hero-badges">
                {badges.map((b) => (
                  <span key={b} className="ip-hero-pill">
                    {b}
                  </span>
                ))}
              </div>
            )}
            {actions && <div className="mt-5 flex flex-wrap gap-3">{actions}</div>}
          </div>
        </InnerReveal>

        {variant === "split" && photoId && (
          <InnerReveal delay={0.08}>
            <div className="ip-hero-media">
              <Photo
                id={photoId}
                alt={title}
                sizes="(max-width: 900px) 100vw, 40vw"
                eager
              />
            </div>
          </InnerReveal>
        )}
      </div>
    </header>
  );
}

export function InnerSection({
  tone = "white",
  children,
  className = "",
}: {
  tone?: "white" | "sky" | "cream" | "slate" | "navy";
  children: ReactNode;
  className?: string;
}) {
  return (
    <section className={`ip-sec ip-sec-${tone} ${className}`}>
      <div className="ip-wrap">{children}</div>
    </section>
  );
}

export function InnerSectionHead({
  eyebrow,
  title,
  accent,
  subtitle,
  action,
}: {
  eyebrow: string;
  title: string;
  accent?: string;
  subtitle?: string;
  center?: boolean;
  action?: { label: string; href: string };
}) {
  return (
    <InnerReveal>
      <div className="ip-bar-head">
        <div className="ip-bar-left">
          <span className="ip-bar-icon" aria-hidden="true">
            <Bookmark className="w-4 h-4" />
          </span>
          <h2 className="ip-bar-title">
            {title}
            {accent && (
              <>
                {" "}
                <em>{accent}</em>
              </>
            )}
          </h2>
        </div>
        {action ? (
          <a href={action.href} className="ip-bar-pill inline-flex items-center gap-1.5">
            {action.label} <ArrowRight className="w-3.5 h-3.5" />
          </a>
        ) : (
          <span className="ip-bar-pill">{eyebrow}</span>
        )}
      </div>
      {subtitle && <p className="ip-sec-sub">{subtitle}</p>}
    </InnerReveal>
  );
}

export function InnerSplit({
  photoId,
  photoAlt,
  badge,
  reverse = false,
  eyebrow,
  title,
  accent,
  paragraphs,
  bullets,
  facts,
  action,
}: {
  photoId: number;
  photoAlt: string;
  badge?: string;
  reverse?: boolean;
  eyebrow: string;
  title: string;
  accent?: string;
  paragraphs: string[];
  bullets?: string[];
  facts?: { label: string; value: string }[];
  action?: { label: string; href: string; style?: "blue" | "gold" | "outline" };
}) {
  const defaultFacts = facts ?? [
    { value: "Est. 2001", label: "K.R. Puram, Bengaluru" },
    { value: "State Board", label: "NCERT-Aligned Curriculum" },
    { value: "Nursery – 10", label: "Comprehensive Schooling" },
    { value: "65+ Educators", label: "Dedicated Faculty" },
  ];

  const placeBulletsOnRight = paragraphs.length >= 4 && bullets && bullets.length > 0;

  return (
    <div>
      <InnerSectionHead eyebrow={eyebrow} title={title} accent={accent} />
      <div className={`ip-split ${reverse ? "reverse" : ""}`}>
        <InnerReveal className="h-full">
          <div className="ip-split-col">
            <div className="ip-prose-stack">
              {paragraphs.map((p, idx) => (
                <div key={idx} className="ip-prose-card">
                  <p>{p}</p>
                </div>
              ))}
            </div>
            {!placeBulletsOnRight && bullets && bullets.length > 0 && (
              <ul className="ip-checklist">
                {bullets.map((b) => (
                  <li key={b}>
                    <CheckCircle2 />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            )}
            {action && (
              <div className="mt-auto pt-2">
                <a
                  href={action.href}
                  className={`ip-btn ip-btn-${action.style ?? "blue"}`}
                >
                  {action.label} <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            )}
          </div>
        </InnerReveal>

        <InnerReveal delay={0.08} className="h-full">
          <div className="ip-split-col">
            <div className="ip-split-img">
              <Photo
                id={photoId}
                alt={photoAlt}
                sizes="(max-width: 880px) 100vw, 45vw"
              />
              {badge && <span className="ip-split-badge">{badge}</span>}
            </div>
            {placeBulletsOnRight && bullets && (
              <ul className="ip-checklist" style={{ marginTop: 0 }}>
                {bullets.map((b) => (
                  <li key={b}>
                    <CheckCircle2 />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            )}
            <div className="ip-mini-facts">
              {defaultFacts.map((f) => (
                <div key={f.label} className="ip-mini-fact">
                  <strong>{f.value}</strong>
                  <span>{f.label}</span>
                </div>
              ))}
            </div>
          </div>
        </InnerReveal>
      </div>
    </div>
  );
}

export type FeatureCardItem = {
  icon: LucideIcon;
  title: string;
  text: string;
  href?: string;
  tone?: "blue" | "red" | "gold";
};

export function InnerFeatureGrid({
  items,
  cols = 3,
}: {
  items: FeatureCardItem[];
  cols?: 2 | 3 | 4;
}) {
  return (
    <div className={`ip-grid-${cols}`}>
      {items.map((item, idx) => {
        const Icon = item.icon;
        const tone = item.tone ?? (idx % 2 === 0 ? "blue" : "red");
        const inner = (
          <>
            <span className={`ip-card-icon ${tone}`}>
              <Icon className="w-4 h-4" />
            </span>
            <h3>{item.title}</h3>
            <p>{item.text}</p>
          </>
        );
        return (
          <InnerReveal key={item.title} delay={(idx % 4) * 0.04}>
            {item.href ? (
              <a href={item.href} className={`ip-card tone-${tone} h-full`}>
                {inner}
              </a>
            ) : (
              <div className={`ip-card tone-${tone} h-full`}>{inner}</div>
            )}
          </InnerReveal>
        );
      })}
    </div>
  );
}

export function InnerTimeline({
  steps,
}: {
  steps: { tag: string; title: string; text: string }[];
}) {
  return (
    <div className={`ip-timeline ${steps.length === 3 ? "cols-3" : ""}`}>
      {steps.map((step, idx) => (
        <InnerReveal key={step.title} delay={idx * 0.05}>
          <div className="ip-step h-full">
            <span className="ip-step-num">{step.tag}</span>
            <h3>{step.title}</h3>
            <p>{step.text}</p>
          </div>
        </InnerReveal>
      ))}
    </div>
  );
}

export function InnerStatsBand({
  stats,
}: {
  stats: { value: number; suffix?: string; label: string }[];
}) {
  return (
    <div className="ip-stats-grid">
      {stats.map((s, idx) => (
        <InnerReveal key={s.label} delay={idx * 0.05}>
          <div className="ip-stat-card">
            <div className="ip-stat-val">
              <AnimatedCounter value={s.value} suffix={s.suffix ?? ""} />
            </div>
            <div className="ip-stat-label">{s.label}</div>
          </div>
        </InnerReveal>
      ))}
    </div>
  );
}

export function InnerHighlightQuote({
  quote,
  author,
}: {
  quote: string;
  author: string;
}) {
  return (
    <InnerReveal>
      <div className="ip-quote-box">
        <Quote className="w-7 h-7 text-[#f8c630]" aria-hidden="true" />
        <blockquote>“{quote}”</blockquote>
        <span className="ip-quote-author">{author}</span>
      </div>
    </InnerReveal>
  );
}

export function InnerExploreStrip({
  links,
}: {
  links: { slug: string; title: string }[];
}) {
  if (!links.length) return null;
  return (
    <InnerSection tone="slate">
      <InnerSectionHead
        eyebrow="Keep exploring"
        title="Related pages"
        accent="at S.E.A. School"
      />
      <div className="ip-explore-grid">
        {links.map((item) => (
          <a key={item.slug} href={url(item.slug)} className="ip-explore-link">
            <span>{item.title}</span>
            <ArrowRight className="w-4 h-4 shrink-0" />
          </a>
        ))}
      </div>
    </InnerSection>
  );
}

export function InnerCTA() {
  return (
    <InnerSection tone="white">
      <InnerReveal>
        <div className="ip-cta-band">
          <div>
            <h2>Begin your child&apos;s journey at S.E.A. School</h2>
            <p>
              Admissions are open for 2027–28 from Nursery to Class 10 at our
              K.R. Puram, Bengaluru campus.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a href={url("admission-enquiry")} className="ip-btn ip-btn-gold">
              Apply online <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href={url("contact-us")}
              className="ip-btn"
              style={{
                background: "rgba(255,255,255,0.14)",
                color: "#ffffff",
                border: "1px solid rgba(255,255,255,0.3)",
              }}
            >
              Book a campus visit
            </a>
          </div>
        </div>
      </InnerReveal>
    </InnerSection>
  );
}
