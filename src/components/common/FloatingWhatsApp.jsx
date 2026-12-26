
import { FaWhatsapp } from "react-icons/fa";
import { whatsappLink } from "@/data/contact";

export default function FloatingWhatsApp({
  message = "Hi! I'd like to know more.",
}) {
  const href = whatsappLink(message);

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with BVP Infra on WhatsApp"
      className="group fixed bottom-6 right-6 z-[90] grid h-[76px] w-[76px] cursor-pointer place-items-center rounded-full outline-none focus-visible:ring-2 focus-visible:ring-[#25D366] focus-visible:ring-offset-4 focus-visible:ring-offset-white max-sm:bottom-4 max-sm:right-4 max-sm:h-[68px] max-sm:w-[68px]"
    >
      {/* Outer rotating dotted ring */}
      <span className="pointer-events-none absolute inset-0 rounded-full border-2 border-dashed border-[#25D366]/45 motion-safe:animate-[spin_20s_linear_infinite]" />

      {/* Inner neon glow */}
      <span className="pointer-events-none absolute inset-[7px] rounded-full border border-[#25D366]/65 shadow-[0_0_12px_rgba(37,211,102,0.2)]" />

      {/* Neon glow effect */}
      <span className="pointer-events-none absolute inset-[13px] rounded-full bg-[#25D366]/50 blur-md motion-safe:animate-pulse" />

      {/* Dark circular button */}
      <span className="relative z-10 grid h-[54px] w-[54px] place-items-center rounded-full border border-[#25D366] bg-[#25D366]/0 text-[#25D366] shadow-[0_0_12px_rgba(37,211,102,0.5),inset_0_0_12px_rgba(37,211,102,0.12)] transition-all duration-300 group-hover:scale-110 group-hover:shadow-[0_0_24px_rgba(37,211,102,0.75)] max-sm:h-[48px] max-sm:w-[48px]">
        <FaWhatsapp className="text-[29px] drop-shadow-[0_0_5px_rgba(37,211,102,0.8)] max-sm:text-[26px]" />
      </span>
    </a>
  );
}
