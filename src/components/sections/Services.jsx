"use client";
import { useRef } from "react";
import Image from "next/image";
import { gsap, useGSAP } from "@/lib/gsap";
import TextReveal from "@/components/animations/TextReveal";
import ScrollReveal from "@/components/animations/ScrollReveal";
import Link from "next/link";
import Button from "@/components/ui/Button";
import { services as all } from "@/data/services";

// Asymmetric 12-col placements (desktop). Offsets create a staggered rhythm.
const layout = [
  "lg:col-span-7", "lg:col-span-5 lg:mt-16",
  "lg:col-span-5", "lg:col-span-7 lg:mt-16",
  "lg:col-span-6", "lg:col-span-6 lg:mt-12",
  "lg:col-span-7", "lg:col-span-5 lg:mt-16",
];
const ratio = ["aspect-[16/10]", "aspect-[4/5]", "aspect-[4/5]", "aspect-[16/10]", "aspect-[5/4]", "aspect-[5/4]", "aspect-[16/10]", "aspect-[4/5]"];
// Homepage preview frames: the interiors card holds a landscape room, so it uses 5/4.
const previewRatio = ["aspect-[16/10]", "aspect-[5/4]", "aspect-[4/5]", "aspect-[16/10]"];

// `preview` is the homepage version: four services, each linking to its place on /services.
export default function Services({ preview = false }) {
  const root = useRef(null);
  const services = preview ? all.slice(0, 4) : all;

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.utils.toArray(".svc").forEach((card) => {
        const tl = gsap.timeline({ scrollTrigger: { trigger: card, start: "top 85%", toggleActions: "play none none none" } });
        tl.fromTo(card.querySelector(".svc-img"), { clipPath: "inset(0 0 100% 0)" }, { clipPath: "inset(0 0 0% 0)", duration: 1.3, ease: "expo.out" })
          .fromTo(card.querySelector(".svc-photo"), { scale: 1.25 }, { scale: 1, duration: 1.6, ease: "expo.out" }, 0)
          .fromTo(card.querySelectorAll(".svc-text > *"), { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9, stagger: 0.08, ease: "power3.out" }, 0.4);
      });
    });
    return () => mm.revert();
  }, { scope: root });

  return (
    <section id="services" ref={root} className="section bg-secondary">
      <div className="container-custom">
        <div className="grid gap-8 lg:grid-cols-12">
          <TextReveal as="h2" className="t-heading lg:col-span-7" lines={["Complete Solutions.", "One Vision."]} />
          <ScrollReveal as="p" className="t-body text-muted lg:col-span-4 lg:col-start-9 lg:self-end">
            Eight disciplines under one roof, planned together and delivered by one accountable team.
            {preview && <span className="mt-6 block"><Button href="/services" variant="dark">View All Services</Button></span>}
          </ScrollReveal>
        </div>

        <div className="mt-12 grid gap-x-6 gap-y-12 md:grid-cols-2 lg:mt-20 lg:grid-cols-12 lg:gap-x-8 lg:gap-y-6">
          {services.map((s, i) => (
            <article id={preview ? undefined : `service-${s.id}`} key={s.id} className={`svc group relative scroll-mt-28 ${layout[i]}`}>
              <div className={`svc-img relative overflow-hidden bg-dark-secondary ${(preview ? previewRatio : ratio)[i]} md:max-lg:aspect-[4/3]`} style={{ clipPath: "inset(0 0 0 0)" }}>
                <div className="svc-photo absolute inset-0">
                  <Image src={(preview && s.home?.src) || s.src} alt={(preview && s.home?.alt) || s.alt} fill sizes={preview ? "(min-width:1600px) 900px, (min-width:1024px) 58vw, (min-width:768px) 50vw, 100vw" : "(min-width:768px) 50vw, 100vw"} style={preview && s.home?.position ? { objectPosition: s.home.position } : undefined} className="object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-[1.06]" />
                </div>
                <div className="absolute inset-0 bg-dark/25 transition-opacity duration-700 group-hover:opacity-0" />
                <div className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-accent-light transition-transform duration-700 group-hover:scale-x-100" />
              </div>
              <div className="svc-text mt-5 grid grid-cols-[auto_1fr] gap-x-6">
                <span className="t-stat row-span-2 text-[2.75rem] text-primary/30 transition-colors duration-500 group-hover:text-accent">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="t-subheading text-foreground">{preview ? <Link href={`/services#service-${s.id}`} className="after:absolute after:inset-0 hover:text-primary">{s.name}</Link> : s.name}</h3>
                <p className="t-small max-w-sm text-muted">{s.note}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
