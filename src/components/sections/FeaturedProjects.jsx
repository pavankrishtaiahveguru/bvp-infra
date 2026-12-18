"use client";
import { useRef } from "react";
import { gsap, useGSAP, MQ } from "@/lib/gsap";
import TextReveal from "@/components/animations/TextReveal";
import ScrollReveal from "@/components/animations/ScrollReveal";
import ProjectCard from "@/components/ui/ProjectCard";
import Button from "@/components/ui/Button";
import { projects } from "@/data/projects";

// Varied widths/heights give the desktop gallery an editorial rhythm.
const widths = ["lg:w-[34vw]", "lg:w-[26vw]", "lg:w-[38vw]", "lg:w-[28vw]", "lg:w-[34vw]", "lg:w-[26vw]", "lg:w-[36vw]", "lg:w-[30vw]", "lg:w-[34vw]", "lg:w-[30vw]"];
const imgH = "aspect-[4/5] lg:aspect-auto lg:h-[clamp(240px,38vh,440px)]";

export default function FeaturedProjects() {
  const root = useRef(null);
  const pin = useRef(null);
  const track = useRef(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add(MQ.desktop, () => {
      const dist = () => Math.max(0, track.current.scrollWidth - pin.current.clientWidth);
      gsap.to(track.current, {
        x: () => -dist(), ease: "none",
        scrollTrigger: {
          trigger: pin.current, pin: true, scrub: 1, start: "top top",
          end: () => `+=${dist()}`, invalidateOnRefresh: true, anticipatePin: 1,
          onUpdate: (self) => gsap.set(".proj-progress", { scaleX: self.progress }),
        },
      });
    });
    mm.add(MQ.mobile, () => {
      gsap.fromTo(".project-card", { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9, stagger: 0.12, ease: "power3.out", scrollTrigger: { trigger: track.current, start: "top 85%", toggleActions: "play none none none" } });
    });
    gsap.utils.toArray(".idx-row").forEach((row) => {
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(row, { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.8, ease: "power3.out", scrollTrigger: { trigger: row, start: "top 92%", toggleActions: "play none none none" } });
      });
    });
    return () => mm.revert();
  }, { scope: root });

  return (
    <section id="projects" ref={root} className="on-dark overflow-x-clip">
      <div ref={pin} className="flex flex-col justify-center py-24 lg:h-dvh lg:py-0">
        <div className="container-custom grid items-end gap-8 lg:grid-cols-12 lg:pb-10 lg:pt-16">
          <TextReveal as="h2" className="t-heading text-white lg:col-span-8" lines={["Spaces That Speak", "Through Their Work."]} />
          <div className="flex flex-col gap-6 lg:col-span-4 lg:items-end">
            <ScrollReveal as="p" className="t-body text-on-dark-muted lg:text-right">Real BVP site and project photography, grouped by client.</ScrollReveal>
            <Button href="/projects" variant="outline">Explore All Projects</Button>
          </div>
        </div>

        <div ref={track} className="no-scrollbar mt-12 flex snap-x snap-mandatory gap-6 overflow-x-auto px-[var(--gutter)] pb-4 lg:mt-0 lg:w-max lg:snap-none lg:items-start lg:gap-10 lg:overflow-visible lg:pb-0 lg:pr-[10vw]">
          {projects.map((p, i) => (
            <ProjectCard key={p.name} project={p} index={i} imageClass={imgH} className={`w-[78vw] snap-start sm:w-[56vw] lg:max-w-[680px] ${widths[i]} ${i % 2 ? "lg:mt-14" : ""}`} />
          ))}
        </div>

        <div className="container-custom mt-8 hidden lg:block" aria-hidden="true">
          <div className="h-px w-full bg-white/15"><div className="proj-progress h-full origin-left scale-x-0 bg-accent-light" /></div>
        </div>
      </div>

      <div id="projects-index" className="container-custom scroll-mt-20 pb-20 pt-20 lg:pt-28">
        <h3 className="t-subheading mb-8 text-white">Project index</h3>
        <ul className="border-t border-white/15">
          {projects.map((p, i) => (
            <li key={p.name} className="idx-row group grid grid-cols-[3rem_1fr] items-baseline gap-x-4 border-b border-white/15 py-5 transition-colors hover:bg-white/[0.03] md:grid-cols-[4rem_1fr_12rem_14rem]">
              <span className="t-label tabular text-accent-light">{String(i + 1).padStart(2, "0")}</span>
              <span className="t-subheading text-white transition-transform duration-500 group-hover:translate-x-2">{p.name}</span>
              <span className="t-small col-start-2 text-on-dark-muted md:col-start-auto">{p.client}</span>
              <span className="t-small col-start-2 text-on-dark-muted md:col-start-auto md:text-right">{p.scope}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
