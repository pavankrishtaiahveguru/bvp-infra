import TextReveal from "@/components/animations/TextReveal";
import ScrollReveal from "@/components/animations/ScrollReveal";
import StageBadge from "@/components/ui/StageBadge";
import PortfolioGrid from "./PortfolioGrid";
import ProjectDetail from "./ProjectDetail";
import { portfolio, coverOf, categories, portfolioClients, STAGES, photoCount } from "@/data/projects";

const items = portfolio.map(({ slug, name, client, scope, category, images }) => ({ slug, name, client, scope, category, count: images.length, cover: coverOf({ images }) }));

export function StageLegend() {
  return (
    <section className="bg-secondary py-10 lg:py-12" aria-labelledby="legend-h">
      <div className="container-custom grid gap-6 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-4">
          <h2 id="legend-h" className="t-subheading text-foreground">How to read the photographs</h2>
          <p className="t-small mt-2 text-muted">Every image carries a label so finished work, work in progress and design visuals are never mixed up. Labels follow the supplied file names.</p>
        </div>
        <ul className="grid gap-4 sm:grid-cols-2 lg:col-span-8">
          {Object.entries(STAGES).map(([k, v]) => (
            <li key={k} className="flex items-start gap-3">
              <StageBadge stage={k} className="mt-0.5 shrink-0" />
              <span className="t-small text-muted">{v.note}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Portfolio() {
  return (
    <section id="portfolio" className="section bg-background" aria-labelledby="port-h">
      <div className="container-custom">
        <div className="grid gap-8 lg:grid-cols-12">
          <TextReveal as="h2" id="port-h" className="t-heading lg:col-span-7" lines={["Browse the work", "by category."]} />
          <ScrollReveal as="p" className="t-body text-muted lg:col-span-4 lg:col-start-9 lg:self-end">
            {portfolio.length} projects and {photoCount} photographs, all from BVP sites and design files.
          </ScrollReveal>
        </div>
        <div className="mt-12 lg:mt-16"><PortfolioGrid items={items} categories={categories} /></div>
      </div>
    </section>
  );
}

export function ClientProjects({ client, slug, heading }) {
  const list = portfolio.filter((p) => p.client === client);
  const total = list.reduce((n, p) => n + p.images.length, 0);
  return (
    <section id={slug} className={`section ${slug === "infosys" ? "bg-secondary" : "bg-background"}`} aria-labelledby={`${slug}-heading`}>
      <div className="container-custom">
        <div className="grid gap-6 lg:grid-cols-12">
          <TextReveal as="h2" id={`${slug}-heading`} className="t-heading lg:col-span-8" lines={heading} />
          <ScrollReveal as="p" className="t-body text-muted lg:col-span-4 lg:self-end">
            {list.length} {list.length === 1 ? "project" : "projects"}, {total} {total === 1 ? "photograph" : "photographs"}.
          </ScrollReveal>
        </div>
        <div className="mt-10">{list.map((p) => <ProjectDetail key={p.slug} project={p} />)}</div>
      </div>
    </section>
  );
}

export { portfolioClients };
