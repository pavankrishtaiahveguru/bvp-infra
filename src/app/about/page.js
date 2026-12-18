import AboutHero from "@/components/pages/AboutHero";
import CTABand from "@/components/layout/CTABand";
import ProjectProcess from "@/components/sections/ProjectProcess";
import Impact from "@/components/sections/Impact";
import { CompanyIntro, VisionMission, PhilosophyList } from "@/components/pages/AboutSections";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "About",
  description: "BVP Infra Projects plans, coordinates and builds commercial interiors, civil work and workplace infrastructure with one team, from first concept to final handover.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <AboutHero />
      <CompanyIntro />
      <VisionMission />
      <PhilosophyList />
      <ProjectProcess />
      <Impact />
      <CTABand lines={["Have a space in mind?", "Start the conversation."]} />
    </>
  );
}
