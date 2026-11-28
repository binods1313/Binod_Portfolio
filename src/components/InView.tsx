"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Mounts children only once the element scrolls into view (IntersectionObserver).
 * Keeps the 3D canvases off the main thread until needed — big perf win.
 */
export function InView({ children, once = true, rootMargin = "200px", className }: {
  children: React.ReactNode;
  once?: boolean;
  rootMargin?: string;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setVisible(true);
          if (once) io.disconnect();
        } else if (!once) {
          setVisible(false);
        }
      },
      { rootMargin }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [once, rootMargin]);

  return (
    <div ref={ref} className={className}>
      {visible && children}
    </div>
  );
}
