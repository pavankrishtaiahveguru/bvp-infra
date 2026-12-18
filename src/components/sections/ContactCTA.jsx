"use client";
import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import ParallaxImage from "@/components/animations/ParallaxImage";
import TextReveal from "@/components/animations/TextReveal";
import ScrollReveal from "@/components/animations/ScrollReveal";
import Button from "@/components/ui/Button";
import { photos } from "@/data/projects";
import { CONTACT_HREF, CONTACT } from "@/data/contact";

export default function ContactCTA() {
  const root = useRef(null);
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo(".cta-frame", { clipPath: "inset(12% 8% 12% 8%)" }, { clipPath: "inset(0% 0% 0% 0%)", ease: "none", scrollTrigger: { trigger: root.current, start: "top bottom", end: "top 20%", scrub: true } });
    });
    return () => mm.revert();
  }, { scope: root });

  return (
    <section id="contact" ref={root} className="on-dark relative overflow-hidden">
      <div className="cta-frame relative min-h-[100svh]" style={{ clipPath: "inset(0 0 0 0)" }}>
        <div className="absolute inset-0"><ParallaxImage src={photos.avanceLandscape} alt="Render of a landscaped workspace entrance at Phoenix aVance" className="h-full w-full" amount={10} /></div>
        <div className="absolute inset-0 bg-gradient-to-t from-dark via-dark/60 to-dark/20" />
        <div className="container-custom relative z-10 flex min-h-[100svh] flex-col justify-end pb-20 pt-40 lg:pb-28">
          <TextReveal as="h2" className="t-display max-w-[14ch] text-white" lines={["Let’s Build", "Something", "Exceptional."]} />
          <div className="mt-10 grid gap-10 lg:grid-cols-12">
            <ScrollReveal as="p" className="t-body text-on-dark lg:col-span-5">
              Have a project in mind? Let’s turn your vision into a space that inspires and performs.
            </ScrollReveal>
            <ScrollReveal delay={0.15} className="flex flex-col gap-3 sm:flex-row lg:col-span-6 lg:col-start-7 lg:justify-end">
              <Button href={CONTACT_HREF}>Start a Conversation</Button>
              <a href={CONTACT.phoneHref} className="t-btn tabular inline-flex min-h-[3.25rem] items-center px-2 text-white underline decoration-white/40 underline-offset-4 transition-colors hover:text-accent-light hover:decoration-accent-light">Call {CONTACT.phoneDisplay}</a>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
