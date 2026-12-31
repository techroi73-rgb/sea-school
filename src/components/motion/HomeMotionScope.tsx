"use client";

import { useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function HomeMotionScope({ children }: { children: ReactNode }) {
  const scopeRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // 1. Gold Stats Strip subtle count-up for "25" & item stagger
        const stat25 = scopeRef.current?.querySelector(
          "[data-count-target='25']",
        );
        if (stat25) {
          const counter = { val: 1 };
          gsap.to(counter, {
            val: 25,
            duration: 1.1,
            ease: "power2.out",
            scrollTrigger: {
              trigger: stat25,
              start: "top 90%",
              once: true,
            },
            onUpdate: () => {
              stat25.textContent = String(Math.round(counter.val));
            },
          });
        }

        // 2. S-E-A Signature Letters & Staggered Cards
        const seaSection = scopeRef.current?.querySelector(
          "[data-scout-section='sea-pillars']",
        );
        if (seaSection) {
          gsap.from(seaSection.querySelectorAll(".sea-letter-card"), {
            y: 28,
            opacity: 0,
            duration: 0.65,
            stagger: 0.12,
            ease: "power3.out",
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: seaSection,
              start: "top 80%",
              once: true,
            },
          });
          gsap.from(seaSection.querySelectorAll(".sea-big-letter"), {
            y: -18,
            scale: 0.9,
            opacity: 0,
            duration: 0.7,
            stagger: 0.12,
            ease: "back.out(1.4)",
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: seaSection,
              start: "top 80%",
              once: true,
            },
          });
        }

        // 3. SEA Now Bento Reveal
        const nowSection = scopeRef.current?.querySelector(
          "[data-scout-section='sea-now']",
        );
        if (nowSection) {
          gsap.from(
            nowSection.querySelectorAll(
              ".now-feature-card, .now-mini-card, .now-admissions-box",
            ),
            {
              y: 22,
              opacity: 0,
              duration: 0.55,
              stagger: 0.08,
              ease: "power2.out",
              clearProps: "transform,opacity",
              scrollTrigger: {
                trigger: nowSection,
                start: "top 82%",
                once: true,
              },
            },
          );
        }

        // 4. SEA Learning Journey: Dashed Path Draw + Stage Cards
        const journeySec = scopeRef.current?.querySelector(
          "[data-scout-section='learning-journey']",
        );
        if (journeySec) {
          const dashedPath = journeySec.querySelector(
            ".home-stages-path path[stroke]",
          ) as SVGPathElement | null;
          if (dashedPath) {
            gsap.from(dashedPath, {
              opacity: 0,
              duration: 0.9,
              ease: "power2.out",
              scrollTrigger: {
                trigger: journeySec,
                start: "top 78%",
                once: true,
              },
            });
          }
          gsap.from(journeySec.querySelectorAll(".stage-photo-card"), {
            y: 26,
            opacity: 0,
            duration: 0.65,
            stagger: 0.14,
            ease: "power3.out",
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: journeySec,
              start: "top 78%",
              once: true,
            },
          });
        }

        // 5. Principal Arch & Quote Reveal
        const principalSec = scopeRef.current?.querySelector(
          "[data-scout-section='principal']",
        );
        if (principalSec) {
          gsap.from(
            principalSec.querySelectorAll(
              ".principal-arch-wrap, .home-principal-copy > *",
            ),
            {
              y: 20,
              opacity: 0,
              duration: 0.6,
              stagger: 0.08,
              ease: "power2.out",
              clearProps: "transform,opacity",
              scrollTrigger: {
                trigger: principalSec,
                start: "top 80%",
                once: true,
              },
            },
          );
        }

        // 6. People Grids (Leadership & Teachers)
        scopeRef.current
          ?.querySelectorAll(
            "[data-scout-section='leadership'], [data-scout-section='teachers']",
          )
          .forEach((sec) => {
            gsap.from(sec.querySelectorAll(".person-mini-card"), {
              y: 18,
              opacity: 0,
              duration: 0.45,
              stagger: 0.05,
              ease: "power2.out",
              clearProps: "transform,opacity",
              scrollTrigger: {
                trigger: sec,
                start: "top 84%",
                once: true,
              },
            });
          });

        // 7. Campus Explorer & Floating Tags
        const campusSec = scopeRef.current?.querySelector(
          "[data-scout-section='campus']",
        );
        if (campusSec) {
          gsap.from(
            campusSec.querySelectorAll(
              ".campus-tag, .campus-overlay-card",
            ),
            {
              y: 16,
              opacity: 0,
              duration: 0.5,
              stagger: 0.07,
              ease: "power2.out",
              clearProps: "transform,opacity",
              scrollTrigger: {
                trigger: campusSec,
                start: "top 80%",
                once: true,
              },
            },
          );
        }

        // 8. Gallery & School Events Stagger
        const gallerySec = scopeRef.current?.querySelector(
          "[data-scout-section='gallery']",
        );
        if (gallerySec) {
          gsap.from(
            gallerySec.querySelectorAll(
              ".gallery-video-card, .gallery-mosaic-item",
            ),
            {
              scale: 0.96,
              y: 18,
              opacity: 0,
              duration: 0.5,
              stagger: 0.06,
              ease: "power2.out",
              clearProps: "transform,opacity",
              scrollTrigger: {
                trigger: gallerySec,
                start: "top 82%",
                once: true,
              },
            },
          );
        }

        const eventsSec = scopeRef.current?.querySelector(
          "[data-scout-section='events']",
        );
        if (eventsSec) {
          gsap.from(eventsSec.querySelectorAll(".now-social-card"), {
            y: 22,
            opacity: 0,
            duration: 0.55,
            stagger: 0.08,
            ease: "power2.out",
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: eventsSec,
              start: "top 82%",
              once: true,
            },
          });
        }

        // 9. Ready for the Next Adventure CTA: Flying mascot + staggered buttons
        const admissionsSec = scopeRef.current?.querySelector(
          "[data-scout-section='admissions']",
        );
        if (admissionsSec) {
          const flyer = admissionsSec.querySelector(".adventure-mascot img");
          const btns = admissionsSec.querySelectorAll(
            ".adventure-actions .home-btn",
          );
          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: admissionsSec,
              start: "top 82%",
              once: true,
            },
          });

          if (flyer) {
            tl.fromTo(
              flyer,
              { x: 150, y: 70, scale: 0.72, rotation: 10, opacity: 0 },
              {
                x: 0,
                y: 0,
                scale: 1,
                rotation: 0,
                opacity: 1,
                duration: 1.05,
                ease: "power3.out",
                onComplete: () => {
                  gsap.to(flyer, {
                    y: -10,
                    rotation: -2,
                    duration: 2.2,
                    repeat: -1,
                    yoyo: true,
                    ease: "sine.inOut",
                  });
                },
              },
              0,
            );
          }

          if (btns.length) {
            tl.from(
              btns,
              {
                x: 34,
                opacity: 0,
                scale: 0.94,
                duration: 0.45,
                stagger: 0.18,
                ease: "back.out(1.4)",
                clearProps: "transform,opacity",
              },
              0.15,
            );
          }
        }
      });

      return () => mm.revert();
    },
    { scope: scopeRef },
  );

  return (
    <div ref={scopeRef} className="home-page">
      {children}
    </div>
  );
}
