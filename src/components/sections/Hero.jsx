"use client";
import { useRef } from "react";
import Image from "next/image";
import { gsap, useGSAP } from "@/lib/gsap";
import { DUR, EASE } from "@/lib/motion";
import TextReveal from "@/components/animations/TextReveal";
import Button from "@/components/ui/Button";

const LOUVERS = 6;

// One full-bleed architectural image, headline anchored bottom-left over the
// open sky, and a hairline-ruled bar that holds the supporting copy and CTAs.
export default function Hero() {
  const root = useRef(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      // Entrance: louvers lift off the image, then type and actions follow.
      const tl = gsap.timeline({ defaults: { ease: EASE.out } });
      // Transform-only motion on GPU layers; panels are removed from layout
      // and will-change is dropped once they finish, so nothing shifts or lingers.
      tl.fromTo(".hero-img", { scale: 1.3 }, { scale: 1, duration: 2.6, ease: EASE.mask, force3D: true, onComplete: () => gsap.set(".hero-img", { willChange: "auto" }) }, 0)
        .fromTo(".hero-louver", { scaleY: 1 }, { scaleY: 0, duration: 1.3, ease: "expo.inOut", force3D: true, stagger: { each: 0.08, from: "start" }, onComplete: () => gsap.set(".hero-louvers", { display: "none" }) }, 0.1)
        .fromTo(".hero-rule", { scaleX: 0, opacity: 1 }, { scaleX: 1, opacity: 1, duration: DUR.base, ease: EASE.mask }, 0.9)
        .fromTo(".hero-eyebrow", { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: DUR.base }, 0.95)
        .fromTo(".tr-word", { yPercent: 110, opacity: 1 }, { yPercent: 0, duration: 1.2, ease: EASE.soft, stagger: 0.09 }, 1.05)
        .fromTo(".hero-hairline", { scaleX: 0, opacity: 1 }, { scaleX: 1, opacity: 1, duration: 1.4, ease: EASE.mask }, 1.4)
        .fromTo(".hero-desc", { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: DUR.base }, 1.6)
        .fromTo(".hero-cta", { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: DUR.base, stagger: 0.12 }, 1.75)
        .fromTo(".hero-note", { opacity: 0 }, { opacity: 1, duration: DUR.base }, 2.1)
        .fromTo(".hero-scroll", { opacity: 0 }, { opacity: 1, duration: DUR.base }, 2.2)
        .fromTo(".hero-scroll-line", { scaleY: 0 }, { scaleY: 1, duration: 1, transformOrigin: "top" }, 2.2);
      gsap.to(".hero-scroll-dot", { yPercent: 280, repeat: -1, duration: 1.8, ease: EASE.inOut, delay: 3.2, repeatDelay: 0.3 });

      // Single scrubbed exit: image drifts, headline lifts, scrim darkens so the
      // hand-off to the white section isn't a hard cut. Gentler on small screens.
      const k = window.innerWidth < 1024 ? 0.5 : 1;
      gsap.timeline({ scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true } })
        .to(".hero-media", { yPercent: 12 * k, ease: "none" }, 0)
        .to(".hero-title", { yPercent: -10 * k, ease: "none" }, 0)
        .to(".hero-scrim", { opacity: 0.7, ease: "none" }, 0);
    });

    return () => mm.revert();
  }, { scope: root });

  return (
    <section id="top" ref={root} className="on-dark relative isolate min-h-dvh overflow-hidden">
      <div className="hero-media absolute inset-0 -z-10">
        <div className="hero-img absolute inset-0 will-change-transform">
          <Image
            src="/images/hero/bvp-infrastructure-hero.webp"
            alt="Modern commercial building of concrete, glass and timber at golden hour (illustrative image)"
            fill
            preload
            fetchPriority="high"
            sizes="100vw"
            className="object-cover object-[76%_50%] lg:object-center"
          />
        </div>
        {/* Legibility: navy wash from the left, deeper navy at the base */}
        <div className="absolute inset-0 bg-gradient-to-r from-dark/80 via-dark/30 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-dark via-dark/60 via-30% to-transparent to-65%" />
        {/* Louver panels that lift away on entrance (hidden for reduced motion / no JS) */}
        <div className="hero-louvers pointer-events-none absolute inset-0 flex" aria-hidden="true">
          {Array.from({ length: LOUVERS }, (_, i) => (
            <span key={i} className="hero-louver -mx-px flex-1 origin-top bg-dark" />
          ))}
        </div>
      </div>
      <div className="hero-scrim pointer-events-none absolute inset-0 -z-[5] bg-dark opacity-0" aria-hidden="true" />

      <p className="hero-note t-label absolute right-[var(--gutter)] top-24 z-10 bg-dark/55 px-3 py-1.5 text-white/85">
        Illustrative image, not a BVP project
      </p>

      <div className="container-custom relative z-10 flex min-h-dvh flex-col justify-end pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-40 lg:pb-8 lg:pt-32">
        <div className="hero-title">
          <div className="mb-4 flex items-center gap-3 sm:mb-5 sm:gap-4 lg:mb-7">
            <span className="hero-rule h-px w-8 origin-left bg-accent-light sm:w-14" />
            <p className="hero-eyebrow t-eyebrow text-[0.72rem] text-accent-light sm:text-[0.8125rem]">Workspace Transformation Partner</p>
          </div>
          <TextReveal as="h1" scroll={false} className="t-hero" lines={["Building Spaces.", "Creating Possibilities."]} />
        </div>

        <div className="relative mt-8 lg:mt-12">
          <span className="hero-hairline absolute inset-x-0 top-0 h-px origin-left bg-white/25" aria-hidden="true" />
          <div className="grid items-end gap-6 pt-5 sm:gap-7 sm:pt-6 lg:grid-cols-12 lg:gap-8 lg:pt-8">
            <p className="hero-desc t-body text-on-dark-muted lg:col-span-5 lg:max-w-md">
              We transform ambitious ideas into functional, inspiring workplaces through thoughtful design, precise execution and complete infrastructure solutions.
            </p>
            <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-8 lg:col-span-5 lg:col-start-7">
              <Button href="#projects" className="hero-cta max-sm:w-full">Explore Our Projects</Button>
              <Button href="#services" variant="link" className="hero-cta">Discover Our Expertise</Button>
            </div>
            <div className="hero-scroll hidden items-center justify-end gap-3 lg:col-span-1 lg:col-start-12 lg:flex" aria-hidden="true">
              <span className="t-label text-on-dark-muted [writing-mode:vertical-rl]">Scroll</span>
              <span className="relative h-14 w-px overflow-hidden bg-white/20">
                <span className="hero-scroll-line absolute inset-0 origin-top bg-white/20" />
                <span className="hero-scroll-dot absolute -top-4 left-0 h-4 w-px bg-accent-light" />
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
