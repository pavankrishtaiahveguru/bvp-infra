import TextReveal from "@/components/animations/TextReveal";
import ScrollReveal from "@/components/animations/ScrollReveal";
import ImageReveal from "@/components/animations/ImageReveal";
import { photos } from "@/data/projects";

const points = [
  ["Quality-focused execution", "Finishing and quality checks are built into every stage of delivery, not left to the end."],
  ["A collaborative approach", "Clients, designers and site teams work from the same plan, so decisions are made together."],
  ["Professional project coordination", "Trades, schedules and approvals are managed in one place, with clear communication throughout."],
  ["Integrated workplace solutions", "Civil, interiors, electrical, HVAC and finishes planned together rather than handed between vendors."],
  ["Commitment to client requirements", "The brief stays the reference point from first discussion to final handover."],
];

export default function WhyBVP() {
  return (
    <section className="section overflow-hidden bg-background">
      <div className="container-custom grid gap-16 lg:grid-cols-12 lg:gap-10">
        <div className="lg:sticky lg:top-28 lg:col-span-5 lg:self-start">
          <TextReveal as="h2" className="t-heading" lines={["Built on Precision.", "Driven by", "Possibility."]} />
          <div className="relative mt-12 max-w-[640px] lg:mt-14">
            <ImageReveal src={photos.wiproTeam} alt="BVP site team at work on the Wipro GNDC SOC project" className="aspect-[4/3] w-full lg:aspect-[5/4]" sizes="(min-width:1024px) 40vw, 100vw" position="center 30%" />
            <p className="t-label mt-3 text-muted">Wipro GNDC SOC, on site</p>
          </div>
        </div>

        <ol className="lg:col-span-6 lg:col-start-7 lg:pt-8">
          {points.map(([title, text], i) => (
            <ScrollReveal as="li" key={title} className="group grid grid-cols-[3.5rem_1fr] gap-x-4 border-t border-border py-9 last:border-b lg:py-12">
              <span className="t-stat text-[2rem] text-accent">{String(i + 1).padStart(2, "0")}</span>
              <div>
                <h3 className="t-subheading text-foreground">{title}</h3>
                <p className="t-body mt-3 text-muted">{text}</p>
              </div>
            </ScrollReveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
