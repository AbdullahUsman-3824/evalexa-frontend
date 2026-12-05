"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

type ScrollRevealProps = {
  children: ReactNode;
  className?: string;
  as?: "div" | "li";
  delay?: number;
  duration?: number;
  distance?: number;
  x?: number;
  once?: boolean;
  viewportMargin?: string;
};

export default function ScrollReveal({
  children,
  className,
  as = "div",
  delay = 0,
  duration = 0.6,
  distance = 20,
  x = 0,
  once = true,
  viewportMargin = "-100px",
}: ScrollRevealProps) {
  const reduceMotion = useReducedMotion();
  const Component = as === "li" ? motion.li : motion.div;

  return (
    <Component
      className={className}
      initial={reduceMotion ? false : { opacity: 0, x, y: distance }}
      whileInView={
        reduceMotion
          ? undefined
          : { opacity: 1, x: 0, y: 0 }
      }
      viewport={{ once, margin: viewportMargin }}
      transition={{ duration: reduceMotion ? 0 : duration, delay }}
    >
      {children}
    </Component>
  );
}
