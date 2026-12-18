"use client";
import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { DUR, EASE } from "@/lib/motion";

export default function ScrollReveal({ as: Tag = "div", className = "", children, delay = 0, y = 40, start = "top 88%", ...rest }) {
  const ref = useRef(null);
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo(ref.current, { y, opacity: 0 }, { y: 0, opacity: 1, duration: DUR.base, delay, ease: EASE.out, scrollTrigger: { trigger: ref.current, start, toggleActions: "play none none none" } });
    });
    return () => mm.revert();
  }, { scope: ref });
  return <Tag ref={ref} className={`reveal ${className}`} {...rest}>{children}</Tag>;
}
