import Link from "next/link";

const Arrow = () => (
  <svg width="18" height="12" viewBox="0 0 18 12" fill="none" aria-hidden="true"><path d="M0 6h16M11 1l5 5-5 5" stroke="currentColor" strokeWidth="1.5" /></svg>
);

export default function Button({ href, variant = "solid", children, className = "", arrow = true, ...rest }) {
  const v = { solid: "btn-solid", outline: "btn-outline", link: "btn-link", dark: "btn-outline-dark" }[variant];
  return (
    <Link href={href} className={`btn t-btn ${v} ${className}`} {...rest}>
      <span>{children}</span>
      {arrow && <Arrow />}
    </Link>
  );
}
