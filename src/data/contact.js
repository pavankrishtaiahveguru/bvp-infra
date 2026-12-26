// Verified company contact details, supplied by the owner. Use only these:
// no postal address, map location, extra numbers or social links have been supplied.
export const CONTACT_HREF = "/contact";

// Business WhatsApp number: international format, digits only. The env variable overrides it.
const WHATSAPP_NUMBER = (process.env.NEXT_PUBLIC_BVP_WHATSAPP_NUMBER || "919392180518").replace(/\D/g, "");

// wa.me click-to-chat link; without a message it opens a normal conversation.
export const whatsappLink = (message) => `https://wa.me/${WHATSAPP_NUMBER}${message ? `?text=${encodeURIComponent(message)}` : ""}`;

export const CONTACT = {
  person: "Vinod Kumar B",
  phoneDisplay: "+91 93921 80518",
  phoneHref: "tel:+919392180518",
  email: "info@bvpinfra.co.in",
  emailHref: "mailto:info@bvpinfra.co.in",
};
