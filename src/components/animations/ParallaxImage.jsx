"use client";
import { useRef } from "react";
import Image from "next/image";
import { gsap, useGSAP } from "@/lib/gsap";

// Scroll-scrubbed parallax without a mask reveal (used on backgrounds).
export default function ParallaxImage({ src, alt, sizes = "100vw", className = "", amount = 12, priority = false, position = "center" }) {
  const ref = useRef(null);
  const inner = useRef(null);
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const a = window.innerWidth < 1024 ? amount * 0.5 : amount;
      gsap.fromTo(inner.current, { yPercent: -a }, { yPercent: a, ease: "none", scrollTrigger: { trigger: ref.current, start: "top bottom", end: "bottom top", scrub: true } });
    });
    return () => mm.revert();
  }, { scope: ref });
  return (
    <div ref={ref} className={`relative overflow-hidden ${className}`}>
      <div ref={inner} className="absolute -inset-y-[14%] inset-x-0">
        <Image src={src} alt={alt} fill sizes={sizes} loading={priority ? "eager" : undefined} className="object-cover" style={{ objectPosition: position }} />
      </div>
    </div>
  );
}
