import PageHeader from "@/components/layout/PageHeader";
import CTABand from "@/components/layout/CTABand";
import { StageLegend, Portfolio, ClientProjects } from "@/components/pages/ProjectsSections";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Projects",
  description: "Project photographs and design visuals from BVP Infra sites for Phoenix Group, Infosys and Wipro, labelled as completed work, site progress or design render.",
  path: "/projects",
});

export default function ProjectsPage() {
  return (
    <>
      <PageHeader crumb="Projects" path="/projects" lines={["Work from BVP sites", "for Phoenix, Infosys", "and Wipro."]} intro="Real site photographs and design visuals, each labelled as completed work, site progress or design render." />
      <StageLegend />
      <Portfolio />
      <ClientProjects client="Phoenix Group" slug="phoenix" heading={["Phoenix Group", "projects."]} />
      <ClientProjects client="Infosys" slug="infosys" heading={["Infosys", "projects."]} />
      <ClientProjects client="Wipro" slug="wipro" heading={["Wipro", "projects."]} />
      <CTABand lines={["Have a similar", "space in mind?"]} text="Tell us about your project and we will come back to you." />
    </>
  );
}
