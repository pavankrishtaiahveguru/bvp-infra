"use client";
import { useRef } from "react";
import Image from "next/image";
import { gsap, useGSAP } from "@/lib/gsap";
import { DUR, EASE } from "@/lib/motion";

// Clip-path mask reveal with an inner scale-down. Optional parallax drift.
export default function ImageReveal({ src, alt, sizes = "(min-width:1024px) 50vw, 100vw", className = "", priority = false, parallax = 0, position = "center", start = "top 85%", fast = false, delay = 0 }) {
  const ref = useRef(null);
  const inner = useRef(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.to(ref.current, { clipPath: "inset(0% 0 0% 0)", duration: fast ? DUR.base : DUR.slow, delay, ease: EASE.mask, scrollTrigger: { trigger: ref.current, start, toggleActions: "play none none none" } });
      gsap.to(inner.current, { scale: parallax ? 1.12 : 1, duration: fast ? 1.2 : 1.8, delay, ease: "expo.out", scrollTrigger: { trigger: ref.current, start, toggleActions: "play none none none" } });
      if (parallax) {
        // Gentler drift on small screens.
        const amount = window.innerWidth < 1024 ? parallax * 0.5 : parallax;
        gsap.fromTo(inner.current, { yPercent: -amount }, { yPercent: amount, ease: "none", scrollTrigger: { trigger: ref.current, start: "top bottom", end: "bottom top", scrub: true } });
      }
    });
    return () => mm.revert();
  }, { scope: ref });

  return (
    <div ref={ref} className={`img-mask relative overflow-hidden ${className}`}>
      <div ref={inner} className="img-inner absolute inset-0">
        <Image src={src} alt={alt} fill sizes={sizes} loading={priority ? "eager" : undefined} className="object-cover" style={{ objectPosition: position }} />
      </div>
    </div>
  );
}
