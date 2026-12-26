import { Sora, Manrope } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/animations/SmoothScroll";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Preloader from "@/components/common/Preloader";
import FloatingWhatsApp from "@/components/common/FloatingWhatsApp";
import { CONTACT } from "@/data/contact";

// Two families: Sora for display/headings, Manrope for body and UI.
const sora = Sora({ variable: "--font-sora", subsets: ["latin"], display: "swap" });
const manrope = Manrope({ variable: "--font-manrope", subsets: ["latin"], display: "swap" });

export const viewport = { themeColor: "#071626", width: "device-width", initialScale: 1 };

// Set NEXT_PUBLIC_SITE_URL to the production domain so canonical, Open Graph and sitemap URLs are absolute.
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "BVP Infra Projects | Building Spaces, Creating Possibilities",
    template: "%s | BVP Infra Projects",
  },
  description:
    "BVP Infra Projects delivers commercial interiors, civil construction, office renovation and workplace infrastructure, from first concept to final handover.",
  applicationName: "BVP Infra Projects",
  keywords: ["BVP Infra Projects", "Commercial Interiors", "Civil Construction", "Office Renovation", "Workplace Solutions"],
  openGraph: {
    title: "BVP Infra Projects",
    description: "Building spaces. Creating possibilities. Commercial interiors, civil construction and workplace infrastructure.",
    type: "website",
    siteName: "BVP Infra Projects",
    locale: "en_IN",
  },
  twitter: { card: "summary_large_image", title: "BVP Infra Projects", description: "Commercial interiors, civil construction and workplace infrastructure." },
  robots: { index: true, follow: true },
};

const orgLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "BVP Infra Projects",
  description: "Commercial interiors, civil construction, office renovation and workplace infrastructure solutions.",
  url: process.env.NEXT_PUBLIC_SITE_URL || undefined,
  email: CONTACT.email,
  telephone: "+919392180518",
  contactPoint: [{ "@type": "ContactPoint", name: CONTACT.person, telephone: "+919392180518", email: CONTACT.email, contactType: "enquiries" }],
};

export default function RootLayout({ children }) {
  return (
    // The preloader's inline script may add an attribute to <html> before hydration.
    <html lang="en" className={`${sora.variable} ${manrope.variable}`} suppressHydrationWarning>
      <body>
        <noscript>
          <style>{".tr-word,.reveal,.hero-rule,.hero-hairline,.hero-eyebrow,.hero-desc,.hero-cta,.hero-note,.hero-scroll{opacity:1!important;transform:none!important}.img-mask{clip-path:none!important}.img-mask .img-inner{transform:none!important}.hero-louvers,.preloader{display:none!important}"}</style>
        </noscript>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgLd) }} />
        <a href="#main" className="skip-link">Skip to content</a>
        <Preloader />
        <SmoothScroll>
          <Navbar />
          <main id="main">{children}</main>
          <Footer />
          <FloatingWhatsApp />
        </SmoothScroll>
      </body>
    </html>
  );
}
