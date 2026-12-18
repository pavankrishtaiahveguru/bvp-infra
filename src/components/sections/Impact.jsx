"use client";
import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import TextReveal from "@/components/animations/TextReveal";
import ScrollReveal from "@/components/animations/ScrollReveal";

// Only figures supplied from the company report. Not live statistics.
const stats = [
  { value: 22, decimals: 0, prefix: "", suffix: "", label: "Ongoing projects", note: "Listed in the August 2026 report" },
  { value: 9.09, decimals: 2, prefix: "₹", suffix: " Cr", label: "Ongoing project value", note: "As listed in the same report" },
  { value: 12, decimals: 0, prefix: "", suffix: "", label: "Client names supplied", note: "Shown in the Clients section" },
];

export default function Impact() {
  const root = useRef(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.utils.toArray(".stat-num").forEach((el) => {
        const { value, decimals, prefix, suffix } = el.dataset;
        const o = { v: 0 };
        gsap.to(o, {
          v: parseFloat(value), duration: 2.4, ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 85%", toggleActions: "play none none none" },
          onUpdate: () => { el.textContent = `${prefix}${o.v.toFixed(+decimals)}${suffix}`; },
        });
      });
      gsap.fromTo(".stat-rule", { scaleX: 0 }, { scaleX: 1, duration: 1.4, ease: "expo.out", stagger: 0.15, scrollTrigger: { trigger: root.current, start: "top 70%", toggleActions: "play none none none" } });
    });
    return () => mm.revert();
  }, { scope: root });

  return (
    <section ref={root} className="section overflow-hidden bg-primary-dark text-white">
      <div className="pointer-events-none absolute -right-24 top-0 h-full w-1/3 skew-x-[-14deg] bg-primary opacity-60" aria-hidden="true" />
      <div className="container-custom relative">
        <div className="grid gap-8 lg:grid-cols-12">
          <TextReveal as="h2" className="t-heading lg:col-span-7" lines={["The work in motion,", "in numbers."]} />
          <ScrollReveal as="p" className="t-body text-on-primary-soft lg:col-span-4 lg:col-start-9 lg:self-end">
            Figures from BVP’s company report, shown as listed. They are a snapshot, not live statistics.
          </ScrollReveal>
        </div>

        <dl className="mt-12 lg:mt-16">
          {stats.map((s, i) => (
            <div key={s.label} className="grid items-end gap-3 py-6 lg:grid-cols-12 lg:gap-8 lg:py-8">
              <span className="stat-rule block h-px origin-left bg-white/25 lg:col-span-12" />
              <dd className="t-stat text-white lg:col-span-7" aria-label={`${s.prefix}${s.value}${s.suffix}`}>
                <span className="stat-num" data-value={s.value} data-decimals={s.decimals} data-prefix={s.prefix} data-suffix={s.suffix}>
                  {s.prefix}{s.value.toFixed(s.decimals)}{s.suffix}
                </span>
              </dd>
              <dt className="lg:col-span-5">
                <span className="t-subheading block text-white">{s.label}</span>
                <span className="t-small mt-1 block text-on-primary-muted">{s.note}</span>
              </dt>
            </div>
          ))}
          <span className="stat-rule block h-px origin-left bg-white/25" />
        </dl>
      </div>
    </section>
  );
}
