import Image from "next/image";
import Link from "next/link";
import TextReveal from "@/components/animations/TextReveal";
import ScrollReveal from "@/components/animations/ScrollReveal";
import RevealGrid from "@/components/animations/RevealGrid";
import { clients } from "@/data/clients";
import { portfolio } from "@/data/projects";

// Logos are the supplied files, shown whole (object-contain) on white tiles.
export function ClientGrid() {
  return (
    <section className="section bg-background" aria-labelledby="grid-h">
      <div className="container-custom">
        <div className="grid gap-8 lg:grid-cols-12">
          <TextReveal as="h2" id="grid-h" className="t-heading lg:col-span-7" lines={["Organisations", "we have worked with."]} />
          <ScrollReveal as="p" className="t-body text-muted lg:col-span-4 lg:col-start-9 lg:self-end">
            {clients.length} client logos, as supplied.
          </ScrollReveal>
        </div>
        <RevealGrid as="ul" className="mt-12 grid grid-cols-2 gap-px border border-border bg-border sm:grid-cols-3 lg:mt-16 lg:grid-cols-4">
          {clients.map((c) => (
            <li key={c.name} className="reveal group relative aspect-[3/2] bg-white">
              <Image src={c.logo} alt={c.name} width={c.width} height={c.height} sizes="(min-width:1024px) 22vw, (min-width:640px) 30vw, 46vw" className="absolute inset-[14%] h-[72%] w-[72%] object-contain transition-transform duration-700 group-hover:scale-105" />
            </li>
          ))}
        </RevealGrid>
      </div>
    </section>
  );
}

const groups = [
  ["Phoenix Group", "phoenix"],
  ["Infosys", "infosys"],
  ["Wipro", "wipro"],
];

// Only relationships documented on the Projects page are described here.
export function PartnershipTrust() {
  return (
    <section className="section on-dark" aria-labelledby="trust-h">
      <div className="container-custom">
        <div className="grid gap-8 lg:grid-cols-12">
          <TextReveal as="h2" id="trust-h" className="t-heading text-white lg:col-span-7" lines={["Work you can", "see for yourself."]} />
          <ScrollReveal as="p" className="t-body text-on-dark-muted lg:col-span-4 lg:col-start-9 lg:self-end">
            Projects for these clients are documented with site photographs and design visuals on the Projects page.
          </ScrollReveal>
        </div>
        <RevealGrid as="ul" className="mt-12 grid gap-px bg-white/10 md:grid-cols-3 lg:mt-16">
          {groups.map(([name, slug]) => {
            const list = portfolio.filter((p) => p.client === name);
            const photos = list.reduce((n, p) => n + p.images.length, 0);
            return (
              <li key={name} className="reveal bg-dark">
                <Link href={`/projects#${slug}`} className="group flex h-full flex-col justify-between gap-10 p-8 transition-colors hover:bg-white/[0.04] lg:p-10">
                  <h3 className="t-subheading text-white">{name}</h3>
                  <div>
                    <p className="t-stat tabular text-[3rem] text-accent-light">{list.length}</p>
                    <p className="t-small mt-2 text-on-dark-muted">{list.length === 1 ? "project" : "projects"}, {photos} photographs</p>
                    <span className="t-btn mt-6 inline-block border-b border-white/40 pb-1 text-white transition-colors group-hover:border-accent-light group-hover:text-accent-light">View {name} projects</span>
                  </div>
                </Link>
              </li>
            );
          })}
        </RevealGrid>
      </div>
    </section>
  );
}
