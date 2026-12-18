"use client";
import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

// Re-mounts on every navigation: a short opacity fade-in for the incoming page.
// Opacity only (no transform) so pinned sections keep working. Skipped on the first
// load (the hero has its own entrance) and for reduced motion.
let firstLoad = true;

export default function Template({ children }) {
  const ref = useRef(null);
  useGSAP(() => {
    if (firstLoad) { firstLoad = false; return; }
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo(ref.current, { opacity: 0 }, { opacity: 1, duration: 0.45, ease: "power2.out", clearProps: "opacity" });
    });
    return () => mm.revert();
  }, { scope: ref });
  return <div ref={ref}>{children}</div>;
}
