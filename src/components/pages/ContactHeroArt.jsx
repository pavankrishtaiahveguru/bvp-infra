"use client";
import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { EASE } from "@/lib/motion";

// Decorative elevation drawing for the contact header: hairlines that draw themselves once.
const lines = [
  "M0 359H460",
  "M70 359V96H250V359",
  "M250 359V40H400V359",
  "M70 162H250 M70 228H250 M70 294H250",
  "M115 96V359 M160 96V359 M205 96V359",
  "M250 110H400 M250 180H400 M250 250H400",
];

export default function ContactHeroArt() {
  const root = useRef(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo("path", { strokeDasharray: 1, strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.6, ease: EASE.inOut, stagger: 0.12, delay: 0.3 });
    });
    return () => mm.revert();
  }, { scope: root });

  return (
    <svg ref={root} viewBox="0 0 460 360" fill="none" aria-hidden="true" className="h-auto w-full">
      {lines.map((d, i) => (
        <path key={d} d={d} pathLength="1" stroke={i === 0 ? "#a8d900" : "rgba(232,238,246,0.22)"} strokeWidth="1" />
      ))}
    </svg>
  );
}
