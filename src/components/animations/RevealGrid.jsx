"use client";
import { useRef } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { EASE } from "@/lib/motion";

// One batched ScrollTrigger for a whole grid: children carry the `.reveal` class
// (hidden by CSS, so no flash) and arrive in small staggered groups as they enter.
// Pass `deps` (e.g. the active filter) to re-run when the children change.
export default function RevealGrid({ as: Tag = "div", className = "", children, deps = "", ...rest }) {
  const ref = useRef(null);
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const items = ref.current.querySelectorAll(".reveal");
      ScrollTrigger.batch(items, {
        start: "top 92%",
        onEnter: (els) => gsap.to(els, { y: 0, opacity: 1, duration: 0.9, ease: EASE.out, stagger: 0.07, overwrite: true }),
      });
    });
    return () => mm.revert();
  }, { scope: ref, dependencies: [deps], revertOnUpdate: true });
  return <Tag ref={ref} className={className} {...rest}>{children}</Tag>;
}
