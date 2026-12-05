"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

type LazySectionProps = {
  children: ReactNode;
  fallbackClassName?: string;
  minHeight?: number;
  rootMargin?: string;
};

export default function LazySection({
  children,
  fallbackClassName = "",
  minHeight,
  rootMargin = "1200px 0px",
}: LazySectionProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    if (!("IntersectionObserver" in window)) {
      const frame = requestAnimationFrame(() => setIsLoaded(true));
      return () => cancelAnimationFrame(frame);
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setIsLoaded(true);
        observer.disconnect();
      },
      { rootMargin },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [rootMargin]);

  return (
    <div ref={ref}>
      {isLoaded ? (
        children
      ) : (
        <div
          aria-hidden="true"
          className={fallbackClassName}
          style={minHeight ? { minHeight } : undefined}
        />
      )}
    </div>
  );
}
