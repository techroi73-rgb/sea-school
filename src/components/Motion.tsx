"use client";
import { MotionConfig, motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";
export function MotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
export function Reveal({
  children,
  index = 0,
  className = "",
}: {
  children: ReactNode;
  index?: number;
  className?: string;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={false}
      whileInView={reduce ? {} : { opacity: [0.82, 1], y: [10, 0] }}
      transition={{
        duration: 0.4,
        delay: Math.min(index, 4) * 0.045,
        ease: "easeOut",
      }}
      viewport={{ once: true, margin: "0px 0px -3% 0px" }}
    >
      {children}
    </motion.div>
  );
}
