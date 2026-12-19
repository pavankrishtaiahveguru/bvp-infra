import PageHeader from "@/components/layout/PageHeader";
import { ContactMain, EnquiryGuide } from "@/components/pages/ContactSections";
import ContactHeroArt from "@/components/pages/ContactHeroArt";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Contact",
  description: "Contact BVP Infra Projects: send a project enquiry, call or email Vinod Kumar B on 9392180518 or info@bvpinfra.co.in.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <PageHeader
        crumb="Contact"
        path="/contact"
        eyebrow="Let’s build something great"
        lines={["Let’s discuss your", "next project."]}
        intro="From commercial construction to workplace transformations, tell us what you have in mind."
        art={<ContactHeroArt />}
      />
      <ContactMain />
      <EnquiryGuide />
    </>
  );
}
