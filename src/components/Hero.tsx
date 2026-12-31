"use client";
import { motion } from "motion/react";
import {
  ArrowLeft,
  ArrowRight,
  GraduationCap,
  Pause,
  Play,
  X,
} from "lucide-react";
import { useEffect, useState, useRef } from "react";
import { affiliation, film } from "@/lib/identity";
import { Photo, Action } from "./UI";
const slideDuration = 5000;
const slides = [
  {
    image: 368,
    alt: "A student measuring liquid in the science laboratory",
    title: "Where curiosity",
    accent: "comes to life.",
    text: "At SEA Primary and Higher Secondary School, students ask questions, test ideas and learn together.",
  },
  {
    image: 172,
    alt: "Students constructing a solar power model in the Atal Tinkering Lab",
    title: "From an idea",
    accent: "to a prototype.",
    text: "In our Atal Tinkering Lab, students turn questions about everyday problems into working models.",
  },
  {
    image: 511,
    alt: "A student reaching for the ball during a school match",
    title: "Finding strength",
    accent: "as a team.",
    text: "From the court to the playing field, students practise together, compete for their houses and encourage one another.",
  },
];
export function Hero() {
  const [index, setIndex] = useState(0),
    [paused, setPaused] = useState(false),
    [playing, setPlaying] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null),
    start = useRef(0);
  const slide = slides[index];
  function advance(step: number) {
    setIndex((i) => (i + step + slides.length) % slides.length);
  }
  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setPaused(preference.matches);
    sync();
    preference.addEventListener("change", sync);
    return () => preference.removeEventListener("change", sync);
  }, []);
  useEffect(() => {
    if (paused || playing) return;
    const timer = window.setTimeout(() => {
      setIndex((index + 1) % slides.length);
    }, slideDuration);
    return () => window.clearTimeout(timer);
  }, [index, paused, playing]);
  return (
    <section
      aria-label="School highlights"
      className="hero"
      onTouchStart={(e) => (start.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        const d = start.current - e.changedTouches[0].clientX;
        if (Math.abs(d) > 80) advance(Math.sign(d));
      }}
    >
      <div className="scene">
        {slides.map((s, i) => (
          <motion.div
            key={s.image}
            className="absolute inset-0"
            initial={false}
            animate={{ opacity: i === index ? 1 : 0 }}
            transition={{ duration: 0.55 }}
            aria-hidden={i !== index}
          >
            <Photo
              id={s.image}
              alt={s.alt}
              eager={!i}
              sizes="(max-width: 720px) 100vw, 65vw"
            />
          </motion.div>
        ))}
      </div>
      <div className="wrap hero-inner">
        <div className="hero-content">
          <div className="board">
            <GraduationCap />
            {affiliation}
          </div>
          <div
            aria-live={paused ? "polite" : "off"}
            className="hero-title"
            key={index}
          >
            <h1>
              {slide.title}
              <br />
              <em>{slide.accent}</em>
            </h1>
            {/* Share a grid cell so the longest caption sets the height. */}
            <div className="grid">
              {slides.map((item, i) => (
                <p
                  key={item.image}
                  className="col-start-1 row-start-1"
                  style={{ visibility: i === index ? "visible" : "hidden" }}
                  aria-hidden={i !== index}
                >
                  {item.text}
                </p>
              ))}
            </div>
          </div>
          <div className="hero-actions flex items-center">
            <Action />
            <button
              className="film"
              onClick={() => {
                setPlaying(true);
                dialog.current?.showModal();
              }}
            >
              <span>
                <Play fill="currentColor" />
              </span>
              Explore Our School
            </button>
          </div>
        </div>
        <div className="slider flex items-center">
          <button aria-label="Previous slide" onClick={() => advance(-1)}>
            <ArrowLeft />
          </button>
          <button aria-label="Next slide" onClick={() => advance(1)}>
            <ArrowRight />
          </button>
          <button
            aria-label={paused ? "Play slideshow" : "Pause slideshow"}
            onClick={() => setPaused((value) => !value)}
          >
            {paused ? <Play /> : <Pause />}
          </button>
          <b>0{index + 1}</b>
          <div className="track">
            <motion.span initial={false} animate={{ x: 100 * index + "%" }} />
          </div>
          03
        </div>
      </div>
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
    </section>
  );
}
