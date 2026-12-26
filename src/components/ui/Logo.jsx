import Image from "next/image";

// Uses the supplied logo file; never recreated. Intended for dark backgrounds.
export default function Logo({ className = "h-11", priority = false }) {
  return (
    <span className={`logo-mark ${className}`}>
      <Image src="/logo/bvp-logo.webp" alt="" width={1536} height={1024} loading={priority ? "eager" : undefined} sizes="120px" />
    </span>
  );
}
