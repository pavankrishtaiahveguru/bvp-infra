import Button from "@/components/ui/Button";
import TextReveal from "@/components/animations/TextReveal";
import ScrollReveal from "@/components/animations/ScrollReveal";
import { CONTACT } from "@/data/contact";

// Compact navy call-to-action closing every inner page. Primary action goes to the
// contact page; the verified phone number is a secondary link.
export default function CTABand({ lines = ["Planning a project?", "Tell us about it."], text = "Share what the space needs to do and we will come back to you.", cta = "Send an enquiry" }) {
  return (
    <section className="on-dark relative overflow-hidden py-20 lg:py-28" aria-labelledby="cta-heading">
      <div className="pointer-events-none absolute -left-24 top-0 h-full w-1/4 skew-x-[14deg] bg-primary-dark" aria-hidden="true" />
      <div className="container-custom relative grid items-end gap-10 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <TextReveal as="h2" id="cta-heading" className="t-heading text-white" lines={lines} />
          <ScrollReveal as="p" delay={0.15} className="t-body mt-6 text-on-dark-muted">{text}</ScrollReveal>
        </div>
        <ScrollReveal delay={0.2} className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-8 lg:col-span-5 lg:justify-end">
          <Button href="/contact">{cta}</Button>
          <a href={CONTACT.phoneHref} className="t-btn tabular inline-flex min-h-11 items-center text-white underline decoration-white/40 underline-offset-4 transition-colors hover:text-accent-light hover:decoration-accent-light">
            Call {CONTACT.phoneDisplay}
          </a>
        </ScrollReveal>
      </div>
    </section>
  );
}
