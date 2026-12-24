import Link from "next/link";
import TextReveal from "@/components/animations/TextReveal";
import ScrollReveal from "@/components/animations/ScrollReveal";
import ImageReveal from "@/components/animations/ImageReveal";
import RevealGrid from "@/components/animations/RevealGrid";
import { services } from "@/data/services";

// One full-width band per service, alternating image side. Ids match the nav dropdown.
export function ServiceList() {
  return (
    <div>
      {services.map((s, i) => (
        <section key={s.id} id={`service-${s.id}`} aria-labelledby={`h-${s.id}`} className={`section ${i % 2 ? "bg-secondary" : "bg-background"}`}>
          <div className="container-custom grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
            <div className={`lg:col-span-6 ${i % 2 ? "lg:order-2 lg:col-start-7" : ""}`}>
              <ImageReveal src={s.src} alt={s.alt} position={s.position} className="aspect-[4/3] w-full lg:aspect-[5/4]" sizes="(min-width:1024px) 48vw, 100vw" fast />
            </div>
            <div className={`lg:col-span-5 ${i % 2 ? "lg:order-1" : "lg:col-start-8"}`}>
              <ScrollReveal as="span" className="t-stat block text-[3.5rem] text-primary/25 lg:text-[5rem]">{String(i + 1).padStart(2, "0")}</ScrollReveal>
              <TextReveal as="h2" id={`h-${s.id}`} className="t-heading mt-2 !max-w-[14ch] text-[clamp(1.875rem,4vw,3.25rem)]" lines={[s.name]} />
              <ScrollReveal as="p" delay={0.1} className="t-body mt-6 text-muted">{s.note}</ScrollReveal>
              <ScrollReveal delay={0.2} className="mt-8">
                <Link href="/contact" className="t-btn inline-flex min-h-11 items-center gap-3 border-b border-foreground pb-1 text-foreground transition-colors hover:border-primary hover:text-primary">Enquire about {s.name}</Link>
              </ScrollReveal>
            </div>
          </div>
        </section>
      ))}
    </div>
  );
}

const steps = [
  ["Understand", "Client requirements and project vision."],
  ["Plan", "Planning, coordination and design."],
  ["Execute", "Construction, interior and infrastructure execution."],
  ["Deliver", "Finishing, quality checks and project completion."],
];

export function ExecutionApproach() {
  return (
    <section className="section on-dark" aria-labelledby="exec-h">
      <div className="container-custom">
        <TextReveal as="h2" id="exec-h" className="t-heading text-white" lines={["From first concept", "to final execution."]} />
        <RevealGrid as="ol" className="mt-12 grid gap-px bg-white/10 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
          {steps.map(([t, d], i) => (
            <li key={t} className="reveal bg-dark p-8 lg:p-10">
              <span className="t-stat block text-[2.5rem] text-accent-light">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="t-subheading mt-6 text-white">{t}</h3>
              <p className="t-small mt-3 text-on-dark-muted">{d}</p>
            </li>
          ))}
        </RevealGrid>
        <ScrollReveal className="mt-10">
          <Link href="/about" className="t-btn inline-flex min-h-11 items-center border-b border-white/50 pb-1 text-white transition-colors hover:border-accent-light hover:text-accent-light">See how we work</Link>
        </ScrollReveal>
      </div>
    </section>
  );
}
