import { STAGES } from "@/data/projects";

// Colour is never the only signal: every badge carries its text label.
const styles = {
  completed: "bg-accent text-[#04180b]",
  progress: "bg-primary-light text-white",
  render: "border border-accent-light/60 bg-dark text-accent-light",
  photo: "bg-dark/85 text-on-dark",
};

export default function StageBadge({ stage, className = "" }) {
  return <span className={`t-label inline-block px-2.5 py-1 ${styles[stage]} ${className}`}>{STAGES[stage].label}</span>;
}
