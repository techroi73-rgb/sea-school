"use client";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import {
  ChevronRight,
  GraduationCap,
  CalendarDays,
  X,
  ChevronDown,
} from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { url } from "@/lib/identity";
import type { Section, Destination } from "@/lib/navigation";
import { MobileNavigation } from "./MobileNavigation";

type Props = {
  sections: Section[];
  direct: { home: Destination; contact: Destination };
};
export function MainNavigation({ sections, direct }: Props) {
  const path = usePathname();
  const modal = useRef<HTMLDialogElement>(null);
  const sub = useRef<HTMLDivElement>(null);
  const [opened, setOpened] = useState(false);
  const [selected, setSelected] = useState("");
  const reduce = useReducedMotion();
  const active = (d: Destination) => url(d.slug) === path;
  const current = sections.find(
    (g) =>
      g.links.some(active) || g.collections.some((c) => c.links.some(active)),
  );
  const group = sections.find((g) => g.label === selected);
  const destination = (link: Destination) => (
    <a
      key={link.slug}
      href={url(link.slug)}
      aria-current={active(link) ? "page" : undefined}
    >
      {link.title}
    </a>
  );
  function show() {
    window.dispatchEvent(new CustomEvent("sea:stop-narration"));
    setSelected(current?.label ?? "");
    setOpened(true);
    modal.current?.showModal();
    modal.current?.scrollTo({ top: 0, behavior: "instant" });
  }
  function close() {
    const node = modal.current;
    if (!node) return;
    if (!reduce && node.open) {
      const animation = node.animate([{ opacity: 1 }, { opacity: 0 }], {
        duration: 180,
        easing: "ease-out",
      });
      animation.onfinish = () => node.close();
    } else node.close();
  }
  useEffect(() => {
    if (!selected || !opened) return;
    const content = sub.current;
    if (content && matchMedia("(max-width:1023px)").matches) {
      const timer = setTimeout(
        () =>
          content.scrollIntoView({
            block: "nearest",
            behavior: reduce ? "instant" : "smooth",
          }),
        80,
      );
      return () => clearTimeout(timer);
    }
  }, [selected, opened, reduce]);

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
        className="school-menu"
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
          <MobileNavigation>
            <div className="menu-tools flex items-center">
              <a href={url("admission-enquiry")}>
                <GraduationCap />
                Admission Enquiry
              </a>
              <a href={url("events")}>
                <CalendarDays />
                School Events
              </a>
              <button
                type="button"
                aria-label="Close menu"
                onClick={close}
                autoFocus
              >
                <X />
              </button>
            </div>
            <nav className="menu-pages" aria-label="Main navigation">
              <div className="menu-level">
                {destination(direct.home)}
                {sections.map((section) => (
                  <button
                    type="button"
                    key={section.label}
                    className={current === section ? "active-section" : ""}
                    aria-controls="section-choices"
                    aria-expanded={section === group}
                    onClick={(e) => {
                      setSelected(section === group ? "" : section.label);
                      if (e.detail === 0 && section !== group)
                        requestAnimationFrame(() =>
                          sub.current?.querySelector("a")?.focus(),
                        );
                    }}
                  >
                    <ChevronRight aria-hidden="true" />
                    {section.label}
                  </button>
                ))}
                {destination(direct.contact)}
              </div>
              <div id="section-choices" ref={sub} hidden={!group}>
                {group && (
                  <motion.div
                    className="menu-choices"
                    key={group.label}
                    initial={reduce ? false : { opacity: 0, x: 12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.23, ease: "easeOut" }}
                  >
                    {group.links.map(destination)}
                    {group.collections.map((c) => (
                      <details key={c.label} open={c.links.some(active)}>
                        <summary>
                          {c.label}
                          <ChevronDown />
                        </summary>
                        {c.links.map(destination)}
                      </details>
                    ))}
                  </motion.div>
                )}
              </div>
            </nav>
          </MobileNavigation>
        )}
      </dialog>
    </>
  );
}
