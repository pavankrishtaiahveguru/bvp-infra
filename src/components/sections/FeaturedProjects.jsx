"use client";
import { useRef } from "react";
import { gsap, useGSAP, MQ, ScrollTrigger } from "@/lib/gsap";
import TextReveal from "@/components/animations/TextReveal";
import ScrollReveal from "@/components/animations/ScrollReveal";
import ProjectCard from "@/components/ui/ProjectCard";
import Button from "@/components/ui/Button";
import { projects } from "@/data/projects";

// Varied widths/heights give the desktop gallery an editorial rhythm.
const widths = ["lg:w-[34vw]", "lg:w-[26vw]", "lg:w-[38vw]", "lg:w-[28vw]", "lg:w-[34vw]", "lg:w-[26vw]", "lg:w-[36vw]", "lg:w-[30vw]", "lg:w-[34vw]", "lg:w-[30vw]"];
const imgH = "h-[clamp(9rem,31svh,30rem)] [@media(max-height:620px)_and_(max-width:1023px)]:h-[27svh] lg:h-[clamp(240px,38vh,440px)]";

export default function FeaturedProjects() {
  const root = useRef(null);
  const pin = useRef(null);
  const track = useRef(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    // One pinned, scrubbed horizontal gallery on every device: vertical scroll (wheel or touch)
    // drives the track sideways. Travel is measured from the real track and container widths.
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const dist = () => Math.max(0, track.current.scrollWidth - pin.current.clientWidth);
      gsap.to(track.current, {
        x: () => -dist(), ease: "none",
        scrollTrigger: {
          trigger: pin.current, pin: true, scrub: 1, start: "top top",
          end: () => `+=${dist()}`, invalidateOnRefresh: true, anticipatePin: 1,
          onUpdate: (self) => gsap.set(".proj-progress", { scaleX: self.progress }),
        },
      });
      // Re-measure when the track's own size changes (fonts, images, orientation).
      let raf = 0, first = true;
      const ro = new ResizeObserver(() => {
        if (first) { first = false; return; }
        cancelAnimationFrame(raf);
        raf = requestAnimationFrame(() => ScrollTrigger.refresh());
      });
      ro.observe(track.current);
      return () => { ro.disconnect(); cancelAnimationFrame(raf); };
    });
    // Reduced motion: no pin, the gallery is a keyboard-scrollable region.
    mm.add(MQ.reduce, () => {
      const el = track.current;
      el.setAttribute("tabindex", "0");
      el.setAttribute("role", "region");
      el.setAttribute("aria-label", "Featured projects, scroll horizontally");
      return () => { el.removeAttribute("tabindex"); el.removeAttribute("role"); el.removeAttribute("aria-label"); };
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
      <div ref={pin} className="flex h-svh flex-col justify-center gap-4 pb-6 pt-[5.5rem] lg:h-dvh lg:gap-0 lg:py-0 motion-reduce:h-auto motion-reduce:py-24">
        <div className="container-custom grid items-end gap-4 lg:grid-cols-12 lg:gap-8 lg:pb-10 lg:pt-16">
          <TextReveal as="h2" className="t-heading text-white lg:col-span-8" lines={["Spaces That Speak", "Through Their Work."]} />
          <div className="flex flex-col gap-6 lg:col-span-4 lg:items-end">
            <ScrollReveal as="p" className="t-body text-on-dark-muted lg:text-right [@media(max-height:700px)_and_(max-width:1023px)]:hidden">Real BVP site and project photography, grouped by client.</ScrollReveal>
            <Button href="/projects" variant="outline">Explore All Projects</Button>
          </div>
        </div>

        <div ref={track} className="no-scrollbar flex w-max items-start gap-4 px-[var(--gutter)] sm:gap-6 lg:gap-10 lg:pr-[10vw] motion-reduce:w-auto motion-reduce:snap-x motion-reduce:snap-mandatory motion-reduce:overflow-x-auto motion-reduce:pb-4 lg:motion-reduce:w-auto">
          {projects.map((p, i) => (
            <ProjectCard key={p.name} project={p} index={i} imageClass={imgH} className={`w-[78vw] sm:w-[56vw] motion-reduce:snap-start lg:max-w-[680px] ${widths[i]} ${i % 2 ? "lg:mt-14" : ""}`} />
          ))}
        </div>

        <div className="container-custom lg:mt-8 motion-reduce:hidden" aria-hidden="true">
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
