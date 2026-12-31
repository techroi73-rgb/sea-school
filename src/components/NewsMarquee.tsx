"use client";
import { Pause, Play, Asterisk } from "lucide-react";
import { useState, useRef, useEffect } from "react";
import { url } from "@/lib/identity";
import type { Destination } from "@/lib/navigation";

export function NewsMarquee({ items }: { items: Destination[] }) {
  const [paused, setPaused] = useState(false);
  const track = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const node = track.current;
    if (!node) return;
    const observer = new ResizeObserver(([entry]) => {
      node.style.setProperty(
        "--crawl-time",
        Math.max(12, entry.contentRect.width / 2 / 68) + "s",
      );
    });
    observer.observe(node);
    const strip = node.closest("section");
    const header = strip?.nextElementSibling;
    const sticky = new IntersectionObserver(([entry]) =>
      header?.classList.toggle("stuck", !entry.isIntersecting),
    );
    if (strip) sticky.observe(strip);
    return () => {
      observer.disconnect();
      sticky.disconnect();
    };
  }, []);
  if (!items.length) return null;
  return (
    <section
      className="bulletins"
      aria-label="School announcements"
      data-paused={paused}
    >
      <div className="crawl-window">
        <div ref={track} className="crawl-track">
          {[0, 1].map((copy) => (
            <ul key={copy} aria-hidden={copy === 1}>
              {items.map((item) => (
                <li key={item.slug}>
                  <a href={url(item.slug)} tabIndex={copy === 1 ? -1 : 0}>
                    {item.title}
                  </a>
                  <Asterisk aria-hidden="true" />
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
      <button
        type="button"
        onClick={() => setPaused((p) => !p)}
        aria-label={paused ? "Resume announcements" : "Pause announcements"}
      >
        {paused ? <Play /> : <Pause />}
      </button>
    </section>
  );
}
