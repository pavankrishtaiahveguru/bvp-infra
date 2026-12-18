import TextReveal from "@/components/animations/TextReveal";
import ScrollReveal from "@/components/animations/ScrollReveal";
import RevealGrid from "@/components/animations/RevealGrid";
import EnquiryForm from "./EnquiryForm";
import { CONTACT } from "@/data/contact";

export function ContactMain() {
  return (
    <section className="section bg-background" aria-label="Enquiry form and contact details">
      <div className="container-custom grid gap-16 lg:grid-cols-12 lg:gap-12">
        <ScrollReveal className="lg:col-span-7"><EnquiryForm /></ScrollReveal>

        <ScrollReveal delay={0.15} as="aside" className="lg:col-span-4 lg:col-start-9" aria-labelledby="details-h">
          <div className="on-dark relative overflow-hidden p-8 lg:sticky lg:top-28 lg:p-10">
            <div className="pointer-events-none absolute -right-10 top-0 h-full w-1/3 skew-x-[-14deg] bg-primary-dark" aria-hidden="true" />
            <div className="relative">
              <h2 id="details-h" className="t-subheading text-white">Contact details</h2>
              <dl className="mt-8 grid gap-7">
                <div>
                  <dt className="t-label text-on-dark-muted">Contact person</dt>
                  <dd className="t-subheading mt-1 text-[1.375rem] text-white">{CONTACT.person}</dd>
                </div>
                <div>
                  <dt className="t-label text-on-dark-muted">Phone</dt>
                  <dd className="mt-1"><a href={CONTACT.phoneHref} className="t-subheading tabular inline-flex min-h-11 items-center text-[1.375rem] text-white underline decoration-white/30 underline-offset-8 transition-colors hover:text-accent-light hover:decoration-accent-light">{CONTACT.phoneDisplay}</a></dd>
                </div>
                <div>
                  <dt className="t-label text-on-dark-muted">Email</dt>
                  <dd className="mt-1"><a href={CONTACT.emailHref} className="t-subheading inline-flex min-h-11 items-center break-all text-[1.125rem] text-white underline decoration-white/30 underline-offset-8 transition-colors hover:text-accent-light hover:decoration-accent-light sm:text-[1.375rem]">{CONTACT.email}</a></dd>
                </div>
              </dl>
            </div>
          </div>
        </ScrollReveal>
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
