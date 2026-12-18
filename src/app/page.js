import Hero from "@/components/sections/Hero";
import Philosophy from "@/components/sections/Philosophy";
import Services from "@/components/sections/Services";
import FeaturedProjects from "@/components/sections/FeaturedProjects";
import Clients from "@/components/sections/Clients";
import WhyBVP from "@/components/sections/WhyBVP";
import ContactCTA from "@/components/sections/ContactCTA";
import { pageMeta } from "@/lib/seo";

export const metadata = {
  ...pageMeta({
    title: "BVP Infra Projects | Building Spaces, Creating Possibilities",
    description: "BVP Infra Projects delivers commercial interiors, civil construction, office renovation and workplace infrastructure, from first concept to final handover.",
    path: "/",
  }),
  title: { absolute: "BVP Infra Projects | Building Spaces, Creating Possibilities" },
};

// The homepage introduces the company; each topic links to its own page.
export default function Home() {
  return (
    <>
      <Hero />
      <Philosophy />
      <Services preview />
      <FeaturedProjects />
      <Clients preview />
      <WhyBVP />
      <ContactCTA />
    </>
  );
}
