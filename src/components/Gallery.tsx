"use client";
import { useState, useRef } from "react";
import { ArrowLeft, ArrowRight, X, Expand, Plus } from "lucide-react";
import { motion } from "motion/react";
import { Photo } from "./UI";
import { media } from "@/lib/identity";
export type Shot = { id: number; category: string; alt: string };
export function Gallery({
  items,
  editorial = false,
  posters = false,
}: {
  items: Shot[];
  editorial?: boolean;
  posters?: boolean;
}) {
  const [category, select] = useState("All"),
    [count, setCount] = useState(24),
    [active, setActive] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const categories = ["All", ...new Set(items.map((s) => s.category))];
  const visible = items.filter(
    (s) => category === "All" || s.category === category,
  );
  function move(delta: number) {
    setActive((i) => ((i ?? 0) + delta + visible.length) % visible.length);
  }
  const current = active === null ? null : visible[active];
  return (
    <div className="gallery">
      {categories.length > 2 && (
        <div className="filters flex flex-wrap gap-2">
          {categories.map((c) => (
            <button
              key={c}
              aria-pressed={category === c}
              onClick={() => {
                select(c);
                setCount(24);
              }}
            >
              {c}
            </button>
          ))}
        </div>
      )}
      <div
        className={`photos ${editorial && category === "All" ? "editorial" : ""} ${posters ? "posters" : ""} ${visible.length < 4 ? "few" : ""}`}
      >
        {visible.slice(0, count).map(({ id, alt }, i) => (
          <motion.button
            key={category + id}
            initial={false}
            whileInView={{ opacity: [0.8, 1], y: [6, 0] }}
            transition={{ duration: 0.32, delay: (i % 4) * 0.035 }}
            viewport={{ once: true }}
            onClick={() => {
              setActive(i);
              dialog.current?.showModal();
            }}
          >
            <Photo
              id={id}
              alt={alt}
              sizes={
                visible.length === 1 ? "90vw" : "(max-width:720px) 47vw, 30vw"
              }
            />
            <Expand />
          </motion.button>
        ))}
      </div>
      {visible.length > count && (
        <button
          className="action light mx-auto mt-6"
          onClick={() => setCount((n) => n + 24)}
        >
          More photos <Plus />
        </button>
      )}
      <dialog
        className="viewer"
        ref={dialog}
        aria-label="Photo viewer"
        onClose={() => setActive(null)}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") move(1);
          if (e.key === "ArrowLeft") move(-1);
        }}
      >
        <button
          className="close"
          aria-label="Close photo"
          onClick={() => dialog.current?.close()}
        >
          <X />
        </button>
        {current && (
          <>
            <motion.div
              key={current.id}
              initial={{ opacity: 0.72 }}
              animate={{ opacity: 1 }}
              className="light-image"
            >
              <Photo id={current.id} alt={current.alt} eager sizes="95vw" />
            </motion.div>
            <div className="flex items-center justify-center gap-5">
              {visible.length > 1 && (
                <button aria-label="Previous photo" onClick={() => move(-1)}>
                  <ArrowLeft />
                </button>
              )}
              <a
                href={media(current.id)}
                target="_blank"
                rel="noopener"
                aria-live="polite"
              >
                {posters ? "Full resolution" : current.category} ·{" "}
                {(active ?? 0) + 1} / {visible.length}
              </a>
              {visible.length > 1 && (
                <button aria-label="Next photo" onClick={() => move(1)}>
                  <ArrowRight />
                </button>
              )}
            </div>
          </>
        )}
      </dialog>
    </div>
  );
}
