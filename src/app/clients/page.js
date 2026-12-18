import PageHeader from "@/components/layout/PageHeader";
import CTABand from "@/components/layout/CTABand";
import Clients from "@/components/sections/Clients";
import { ClientGrid, PartnershipTrust } from "@/components/pages/ClientsSections";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Clients",
  description: "Organisations BVP Infra Projects has worked with, including Phoenix Group, Infosys and Wipro, with links to the project photographs for each.",
  path: "/clients",
});

export default function ClientsPage() {
  return (
    <>
      <PageHeader crumb="Clients" path="/clients" lines={["The organisations", "we build for."]} intro="Corporate, technology and facilities clients across commercial interiors, construction and workplace projects." />
      <ClientGrid />
      <Clients bg="bg-secondary" lines={["Our clients,", "in motion."]} intro="The same logos, scrolling. Use the pause button to stop them." />
      <PartnershipTrust />
      <CTABand lines={["Join the list of", "clients we serve."]} text="Tell us about your project and we will come back to you." />
    </>
  );
}
