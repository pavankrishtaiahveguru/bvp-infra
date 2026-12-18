"use client";
import { useRef } from "react";
import { gsap, useGSAP, MQ } from "@/lib/gsap";
import { DUR, EASE, STAGGER } from "@/lib/motion";

// Splits a string into masked words. With `scroll` (default) it reveals on
// scroll; with scroll={false} a parent timeline animates `.tr-word` itself.
// `lines` lets callers pass an array to force phrase-level line breaks.
export default function TextReveal({ as: Tag = "div", text, lines, id, className = "", scroll = true, delay = 0, stagger = STAGGER.text, start = "top 85%" }) {
  const ref = useRef(null);
  const rows = lines ?? [text];

  useGSAP(() => {
    if (!scroll) return;
    const mm = gsap.matchMedia();
    mm.add(MQ.reduce, () => {});
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo(
        ref.current.querySelectorAll(".tr-word"),
        { yPercent: 110, opacity: 1 },
        { yPercent: 0, duration: DUR.base + 0.1, ease: EASE.soft, stagger, delay, scrollTrigger: { trigger: ref.current, start, toggleActions: "play none none none" } }
      );
    });
    return () => mm.revert();
  }, { scope: ref });

  return (
    <Tag ref={ref} id={id} className={className} aria-label={rows.join(" ")}>
      {rows.map((row, i) => (
        <span key={i} className="block" aria-hidden="true">
          {row.split(" ").map((w, j) => (
            <span key={j} className="tr-mask">
              <span className="tr-word">{w}</span>
              {"\u00A0"}
            </span>
          ))}
        </span>
      ))}
    </Tag>
  );
}
