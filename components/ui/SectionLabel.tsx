interface SectionLabelProps {
  children: string;
  tone?: "light" | "dark";
}

export function SectionLabel({ children, tone = "dark" }: SectionLabelProps) {
  return (
    <div className={`eyebrow mb-3 ${tone === "light" ? "text-accent-400" : "text-brand-600"}`}>
      {children}
    </div>
  );
}
