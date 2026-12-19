import Link from "next/link";
import TextReveal from "@/components/animations/TextReveal";
import ScrollReveal from "@/components/animations/ScrollReveal";
import { SITE_URL } from "@/data/site";

// Text-first header shared by every inner page: breadcrumb, one H1, one intro line.
export default function PageHeader({ title, lines, intro, crumb, path, eyebrow, art, children }) {
  const ld = SITE_URL && {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: crumb, item: `${SITE_URL}${path}` },
    ],
  };
  return (
    <header className="on-dark relative isolate overflow-hidden pb-16 pt-36 lg:pb-24 lg:pt-48">
      <div className="pointer-events-none absolute -right-24 top-0 -z-10 h-full w-1/3 skew-x-[-14deg] bg-primary-dark" aria-hidden="true" />
      <div className="pointer-events-none absolute bottom-0 left-0 -z-10 h-px w-full bg-gradient-to-r from-accent-light/60 via-white/10 to-transparent" aria-hidden="true" />
      {ld && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />}
      {art && <div className="pointer-events-none absolute bottom-0 right-[var(--gutter)] -z-10 hidden w-[min(34vw,32rem)] lg:block">{art}</div>}
      <div className="container-custom">
        <nav aria-label="Breadcrumb">
          <ol className="t-label flex items-center gap-3 text-on-dark-muted">
            <li><Link href="/" className="transition-colors hover:text-white">Home</Link></li>
            <li aria-hidden="true" className="h-px w-6 bg-accent-light" />
            <li aria-current="page" className="text-white">{crumb}</li>
          </ol>
        </nav>
        {eyebrow && <ScrollReveal as="p" y={16} start="top 98%" className="t-eyebrow mt-10 text-accent-light">{eyebrow}</ScrollReveal>}
        <TextReveal as="h1" className={`t-page max-w-[18ch] text-white ${eyebrow ? "mt-4" : "mt-8"}`} lines={lines ?? [title]} start="top 98%" />
        {intro && <ScrollReveal as="p" delay={0.25} className="t-body mt-8 max-w-xl text-on-dark-muted">{intro}</ScrollReveal>}
        {children && <ScrollReveal delay={0.35} className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3">{children}</ScrollReveal>}
      </div>
    </header>
  );
}
