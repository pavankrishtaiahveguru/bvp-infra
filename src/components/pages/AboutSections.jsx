import Image from "next/image";
import TextReveal from "@/components/animations/TextReveal";
import ScrollReveal from "@/components/animations/ScrollReveal";
import ImageReveal from "@/components/animations/ImageReveal";
import RevealGrid from "@/components/animations/RevealGrid";
import { photos } from "@/data/projects";

// All wording below is drawn from the site's existing approved copy.
export function CompanyIntro() {
  return (
    <section className="section bg-background" aria-labelledby="intro-h">
      <div className="container-custom grid gap-14 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-6">
          <TextReveal as="h2" id="intro-h" className="t-heading !max-w-[18ch]" lines={["Ideas become", "working environments."]} />
          <div className="mt-10 grid gap-6">
            <ScrollReveal as="p" className="t-body text-muted">
              BVP Infra Projects turns ideas into working environments. Each project starts with listening: what the space has to do, who it is for and how it should feel once the work is done.
            </ScrollReveal>
            <ScrollReveal as="p" delay={0.1} className="t-body text-muted">
              From there we plan, coordinate and build, carrying one vision from civil work and interiors through services and finishes, so the space that opens matches the space that was imagined.
            </ScrollReveal>
            <ScrollReveal as="p" delay={0.2} className="t-body text-muted">
              Our work has been for Phoenix Group, Infosys and Wipro, among other organisations listed on the Clients page.
            </ScrollReveal>
          </div>
        </div>
        <div className="lg:col-span-5 lg:col-start-8">
          <ImageReveal src={photos.wiproTeam} alt="BVP site team at work on the Wipro GNDC SOC project" className="aspect-[4/5]" sizes="(min-width:1024px) 38vw, 100vw" position="center 30%" fast />
          <p className="t-label mt-3 text-muted">Wipro GNDC SOC, site team (site progress photograph)</p>
        </div>
      </div>
    </section>
  );
}

export function VisionMission() {
  const items = [
    ["Vision", "Every great space begins with a vision.", "We start from what the space has to do and who it is for, and keep that vision in view until handover."],
    ["Mission", "One team from first concept to final handover.", "We plan, coordinate and build civil work, interiors, services and finishes together, so the finished space matches the brief."],
  ];
  return (
    <section className="section bg-secondary" aria-label="Vision and mission">
      <RevealGrid className="container-custom grid gap-px bg-border lg:grid-cols-2">
        {items.map(([k, h, t]) => (
          <article key={k} className="reveal bg-secondary p-8 sm:p-12 lg:p-16">
            <h2 className="t-label text-primary">{k}</h2>
            <p className="t-subheading mt-6 text-[1.75rem] text-foreground lg:text-[2.25rem]">{h}</p>
            <p className="t-body mt-6 text-muted">{t}</p>
          </article>
        ))}
      </RevealGrid>
    </section>
  );
}

const verbs = [
  ["Envision", "Listen first: what the space has to do, who it is for and how it should feel."],
  ["Design", "Clients, designers and site teams work from the same plan."],
  ["Build", "Civil work, interiors, services and finishes carried by one team."],
  ["Transform", "Finishing, quality checks and project completion."],
];

export function PhilosophyList() {
  return (
    <section className="section bg-background" aria-labelledby="phil-h">
      <div className="container-custom">
        <TextReveal as="h2" id="phil-h" className="t-heading" lines={["We envision. We design.", "We build. We transform."]} />
        <RevealGrid as="ol" className="mt-12 border-t border-border lg:mt-16">
          {verbs.map(([v, t], i) => (
            <li key={v} className="reveal group grid items-baseline gap-x-8 gap-y-2 border-b border-border py-8 lg:grid-cols-12 lg:py-12">
              <span className="t-stat text-[2rem] text-accent lg:col-span-1">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="t-display text-[2.25rem] text-foreground transition-transform duration-500 group-hover:translate-x-2 lg:col-span-6 lg:text-[clamp(2.5rem,5vw,4.5rem)]">{v}</h3>
              <p className="t-body text-muted lg:col-span-4 lg:col-start-9">{t}</p>
            </li>
          ))}
        </RevealGrid>
      </div>
    </section>
  );
}
