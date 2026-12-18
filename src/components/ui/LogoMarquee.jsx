"use client";
import { useEffect, useRef } from "react";
import Image from "next/image";
import { gsap, useGSAP } from "@/lib/gsap";

// One infinite row. The list is rendered twice; the track moves exactly half
// its width, so the loop is seamless. Pauses on hover/focus. Logos keep their
// natural aspect ratio: height is capped, width is capped, never stretched.
export default function LogoMarquee({ items, reverse = false, duration = 45, label, paused = false }) {
  const track = useRef(null);
  const tweenRef = useRef(null);
  const pausedRef = useRef(paused);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      // Staggered entrance, once, when the row scrolls into view.
      gsap.fromTo(
        track.current.querySelectorAll(".logo-item"),
        { y: 24, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.9, ease: "power3.out", stagger: 0.04, scrollTrigger: { trigger: track.current, start: "top 90%", toggleActions: "play none none none" } }
      );
      const tween = gsap.fromTo(
        track.current,
        { xPercent: reverse ? -50 : 0 },
        { xPercent: reverse ? 0 : -50, duration, ease: "none", repeat: -1 }
      );
      tweenRef.current = tween;
      if (pausedRef.current) tween.timeScale(0);
      const el = track.current.parentElement;
      const slow = () => gsap.to(tween, { timeScale: 0, duration: 0.6, overwrite: true });
      const play = () => !pausedRef.current && gsap.to(tween, { timeScale: 1, duration: 0.8, overwrite: true });
      el.addEventListener("mouseenter", slow);
      el.addEventListener("mouseleave", play);
      el.addEventListener("focusin", slow);
      el.addEventListener("focusout", play);
      return () => {
        el.removeEventListener("mouseenter", slow);
        el.removeEventListener("mouseleave", play);
        el.removeEventListener("focusin", slow);
        el.removeEventListener("focusout", play);
      };
    });
    return () => mm.revert();
  }, { scope: track, dependencies: [reverse, duration] });

  // The shared pause/play control drives all rows.
  useEffect(() => {
    pausedRef.current = paused;
    if (tweenRef.current) gsap.to(tweenRef.current, { timeScale: paused ? 0 : 1, duration: 0.4, overwrite: true });
  }, [paused]);

  return (
    <div className="marquee-mask overflow-hidden motion-reduce:overflow-visible" role="group" aria-label={label}>
      <ul ref={track} className="flex w-max gap-4 motion-reduce:w-full motion-reduce:flex-wrap motion-reduce:justify-center sm:gap-6">
        {[0, 1].map((copy) =>
          items.map((c) => {
            const r = c.width / c.height;
            // Roughly equal visual area: wide marks are width-capped, tall marks get more height.
            const w = Math.round(Math.min(190, 92 * r, Math.sqrt(11000 * r)));
            return (
              <li key={`${copy}-${c.name}`} aria-hidden={copy === 1 || undefined} className={`logo-item ${copy === 1 ? "motion-reduce:hidden" : ""}`}>
                <div className="logo-tile group grid h-28 place-items-center border border-border bg-white px-8 sm:h-36 sm:px-12">
                  <Image
                    src={c.logo}
                    alt={copy === 0 ? c.name : ""}
                    width={c.width}
                    height={c.height}
                    sizes="200px"
                    style={{ aspectRatio: r, width: `calc(var(--logo-s) * ${w}px)`, height: "auto" }}
                    className="object-contain opacity-80 transition duration-500 ease-out group-hover:scale-[1.06] group-hover:opacity-100"
                  />
                </div>
              </li>
            );
          })
        )}
      </ul>
    </div>
  );
}
