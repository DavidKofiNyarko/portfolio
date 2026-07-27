import { SectionLabel } from "./SectionLabel";

interface ProjectHeaderProps {
  num: string;
  name: string;
  subtitle: string;
  tone?: "light" | "dark";
}

export function ProjectHeader({ num, name, subtitle, tone = "dark" }: ProjectHeaderProps) {
  return (
    <div className="mb-8 sm:mb-10">
      <SectionLabel tone={tone}>{`Project ${num}`}</SectionLabel>
      <h2
        className={`text-[28px] font-extrabold tracking-tight sm:text-[32px] ${
          tone === "light" ? "text-white" : "text-ink-950"
        }`}
      >
        {name}
      </h2>
      <div className={`mt-2 text-[15px] ${tone === "light" ? "text-slate-400" : "text-slate-500"}`}>
        {subtitle}
      </div>
      <div className="mt-5 h-[3px] w-9 bg-brand-600" />
    </div>
  );
}
