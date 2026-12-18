import TextReveal from "@/components/animations/TextReveal";
import ScrollReveal from "@/components/animations/ScrollReveal";

export default function SectionHeading({ lines, text, intro, className = "", as = "h2", headingClass = "t-heading" }) {
  return (
    <div className={className}>
      <TextReveal as={as} lines={lines} text={text} className={headingClass} />
      {intro && <ScrollReveal as="p" delay={0.15} className="t-body mt-8 text-muted">{intro}</ScrollReveal>}
    </div>
  );
}
