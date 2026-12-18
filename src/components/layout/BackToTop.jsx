"use client";
import { lenisRef } from "@/lib/gsap";

// Subtle back-to-top control. Uses Lenis when active, native scrolling otherwise
// (reduced motion jumps instantly through the global scroll-behavior override).
export default function BackToTop() {
  const go = () => {
    if (lenisRef.current) lenisRef.current.scrollTo(0, { duration: 1.4 });
    else window.scrollTo({ top: 0 });
  };
  return (
    <button type="button" onClick={go} className="t-label group inline-flex min-h-11 items-center gap-3 text-on-dark-muted transition-colors hover:text-white">
      Back to top
      <span className="grid h-9 w-9 place-items-center border border-white/20 transition-colors group-hover:border-accent-light group-hover:bg-accent-light group-hover:text-dark" aria-hidden="true">
        <svg width="12" height="14" viewBox="0 0 12 14" fill="none"><path d="M6 14V1M1 5.5L6 1l5 4.5" stroke="currentColor" strokeWidth="1.5" /></svg>
      </span>
    </button>
  );
}
