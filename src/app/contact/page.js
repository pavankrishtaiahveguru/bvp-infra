import PageHeader from "@/components/layout/PageHeader";
import { ContactMain, EnquiryGuide } from "@/components/pages/ContactSections";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Contact",
  description: "Contact BVP Infra Projects: send a project enquiry, call or email Vinod Kumar B on 9392180518 or info@bvpinfra.co.in.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <PageHeader crumb="Contact" path="/contact" lines={["Tell us about", "your project."]} intro="Send an enquiry, or call or email Vinod Kumar B directly." />
      <ContactMain />
      <EnquiryGuide />
    </>
  );
}
