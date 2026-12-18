import PageHeader from "@/components/layout/PageHeader";
import CTABand from "@/components/layout/CTABand";
import { ServiceList, ExecutionApproach } from "@/components/pages/ServicesSections";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Services",
  description: "Civil construction, commercial interiors, office renovation, electrical, HVAC and plumbing, facility maintenance, painting and flooring, and labour supply, delivered by one BVP Infra team.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <PageHeader crumb="Services" path="/services" lines={["Eight disciplines,", "one accountable team."]} intro="From foundations and fit-outs to services, finishes and site teams, planned together and delivered under one vision." />
      <ServiceList />
      <ExecutionApproach />
      <CTABand lines={["Need one of these?", "Tell us the scope."]} text="Tell us which services your space needs and where the project stands." />
    </>
  );
}
