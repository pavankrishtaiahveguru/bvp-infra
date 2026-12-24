"use client";
import { useRef } from "react";
import Image from "next/image";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { DUR, EASE, STAGGER } from "@/lib/motion";
import TextReveal from "@/components/animations/TextReveal";
import { photos } from "@/data/projects";
import { bvp } from "@/data/bvp-photos";

const steps = [
  { n: "01", title: "Understand", text: "Client requirements and project vision.", src: photos.lithopDrawing, alt: "Site section drawing for Phoenix Lithop", caption: "Phoenix Lithop, site drawing" },
  { n: "02", title: "Plan", text: "Planning, coordination and design.", src: photos.avanceLandscape, alt: "Landscape and entrance render for Phoenix aVance", caption: "Phoenix aVance, design render" },
  { n: "03", title: "Execute", text: "Construction, interior and infrastructure execution.", src: bvp.structure.src, alt: "Concrete column, cantilevered timber-clad roof and glazing on a building under construction", caption: "BVP project photograph, construction on site", position: "center 48%" },
  { n: "04", title: "Deliver", text: "Finishing, quality checks and project completion.", src: bvp.stairAtrium.src, alt: bvp.stairAtrium.alt, caption: "BVP project photograph, finished interior" },
];

// Sequential reveal: each step animates in as it arrives, the active step is
// highlighted, and a rail fills with scroll. No pinning.
export default function ProjectProcess() {
  const root = useRef(null);
  const list = useRef(null);

  useGSAP(() => {
    // Active-step highlight is a colour change only, so it runs for everyone.
    gsap.utils.toArray(".step").forEach((step) => {
      ScrollTrigger.create({ trigger: step, start: "top 55%", end: "bottom 55%", toggleClass: { targets: step, className: "is-active" } });
    });

    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: reduce)", () => {
      gsap.set(".proc-rail-fill", { scaleY: 1 });
    });
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.utils.toArray(".step").forEach((step) => {
        gsap.timeline({ scrollTrigger: { trigger: step, start: "top 78%", toggleActions: "play none none none" } })
          .to(step.querySelector(".img-mask"), { clipPath: "inset(0% 0 0% 0)", duration: DUR.slow, ease: EASE.mask })
          .to(step.querySelector(".img-inner"), { scale: 1, duration: 1.8, ease: EASE.mask }, 0)
          .to(step.querySelectorAll(".reveal"), { y: 0, opacity: 1, duration: DUR.base, ease: EASE.out, stagger: STAGGER.item }, 0.2);
      });
      gsap.fromTo(".proc-rail-fill", { scaleY: 0 }, { scaleY: 1, ease: "none", scrollTrigger: { trigger: list.current, start: "top 60%", end: "bottom 60%", scrub: true } });
    });
    return () => mm.revert();
  }, { scope: root });

  return (
    <section id="process" ref={root} className="section bg-background">
      <div className="container-custom">
        <TextReveal as="h2" className="t-heading !max-w-[20ch]" lines={["From First Concept", "to Final Execution."]} />

        <ol ref={list} className="relative mt-12 lg:mt-16">
          <span aria-hidden="true" className="absolute inset-y-0 left-0 w-px bg-border">
            <span className="proc-rail-fill absolute inset-0 origin-top bg-accent" />
          </span>
          {steps.map((s, i) => (
            <li key={s.n} className="step grid items-center gap-6 py-10 pl-6 lg:grid-cols-12 lg:gap-12 lg:py-16 lg:pl-14">
              <div className={`lg:col-span-5 ${i % 2 ? "lg:order-2" : ""}`}>
                <span className="step-num reveal t-stat block text-[4rem] lg:text-[clamp(4.5rem,8vw,7rem)]">{s.n}</span>
                <h3 className="reveal t-display mt-2 text-[2.25rem] text-foreground lg:text-[clamp(2.25rem,4vw,3.75rem)]">{s.title}</h3>
                <p className="reveal t-body mt-4 text-muted">{s.text}</p>
              </div>
              <div className={`lg:col-span-7 ${i % 2 ? "lg:order-1" : ""}`}>
                <div className="img-mask relative aspect-[4/3] overflow-hidden bg-dark-secondary lg:aspect-[16/10]">
                  <div className="img-inner absolute inset-0">
                    <Image src={s.src} alt={s.alt} fill sizes="(min-width:1024px) 55vw, 100vw" className="object-cover" style={s.position ? { objectPosition: s.position } : undefined} />
                  </div>
                  <p className="t-label absolute bottom-3 left-4 bg-dark px-3 py-1 text-on-dark">{s.caption}</p>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
