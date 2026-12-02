"use client";

import { useEffect, useState, type ReactNode } from "react";

const SCROLL_THRESHOLD = 72;

export function HeaderScrollShell({ children }: { children: ReactNode }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const updateScrollState = () =>
      setScrolled(window.scrollY > SCROLL_THRESHOLD);

    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });
    return () => window.removeEventListener("scroll", updateScrollState);
  }, []);

  return (
    <header className="site-header sticky top-0 z-40" data-scrolled={scrolled}>
      {children}
    </header>
  );
}