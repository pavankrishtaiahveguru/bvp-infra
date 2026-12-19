import TextReveal from "@/components/animations/TextReveal";
import RevealGrid from "@/components/animations/RevealGrid";
import EnquiryForm from "./EnquiryForm";
import ContactPanel from "./ContactPanel";

export function ContactMain() {
  return (
    <section className="section relative isolate overflow-hidden bg-background" aria-label="Enquiry form and contact details">
      {/* Quiet geometric wash behind the panel column */}
      <div className="pointer-events-none absolute -right-32 top-0 -z-10 hidden h-full w-2/5 skew-x-[-14deg] bg-secondary md:block" aria-hidden="true" />
      <div className="container-custom grid gap-16 md:grid-cols-12 md:gap-8 xl:gap-12">
        <div className="min-w-0 md:col-span-7"><EnquiryForm /></div>
        <aside className="min-w-0 md:col-span-5 xl:col-span-4 xl:col-start-9" aria-labelledby="details-h">
          <div className="md:sticky md:top-28"><ContactPanel /></div>
        </aside>
      </div>
    </section>
  );
}

const tips = [
  ["The space", "What kind of space it is and what it has to do."],
  ["The place", "The city or site where the work would happen."],
  ["The timing", "When you would like to start and finish."],
  ["What exists", "Drawings, photographs or a brief, if you have them."],
];

export function EnquiryGuide() {
  return (
    <section className="section bg-secondary" aria-labelledby="guide-h">
      <div className="container-custom">
        <TextReveal as="h2" id="guide-h" className="t-heading" lines={["What helps us", "reply well."]} />
        <RevealGrid as="ul" className="mt-12 grid gap-px bg-border sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
          {tips.map(([t, d]) => (
            <li key={t} className="reveal bg-secondary p-8">
              <h3 className="t-subheading text-foreground">{t}</h3>
              <p className="t-small mt-3 text-muted">{d}</p>
            </li>
          ))}
        </RevealGrid>
      </div>
    </section>
  );
}
