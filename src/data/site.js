import { services } from "./services";

export const SITE_NAME = "BVP Infra Projects";

// Set NEXT_PUBLIC_SITE_URL to the production domain; nothing here assumes one.
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "";

export const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services", dropdown: services.map((s) => ({ label: s.name, href: `/services#service-${s.id}` })) },
  { label: "Projects", href: "/projects" },
  { label: "Clients", href: "/clients" },
  { label: "Contact", href: "/contact" },
];

export const routes = navLinks.map((l) => l.href);
