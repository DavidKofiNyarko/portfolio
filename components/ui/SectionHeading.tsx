import { SectionLabel } from "./SectionLabel";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  tone?: "light" | "dark";
  className?: string;
}

export function SectionHeading({ eyebrow, title, tone = "dark", className = "" }: SectionHeadingProps) {
  return (
    <div className={className}>
      <SectionLabel tone={tone}>{eyebrow}</SectionLabel>
      <h2
        className={`text-3xl font-extrabold tracking-tight sm:text-4xl ${
          tone === "light" ? "text-white" : "text-ink-950"
        }`}
      >
        {title}
      </h2>
      <div className="mt-4 mb-8 h-[3px] w-9 bg-brand-600 sm:mb-10" />
    </div>
  );
}
