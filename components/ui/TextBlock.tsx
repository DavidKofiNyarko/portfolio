interface TextBlockProps {
  label: string;
  children: string;
  tone?: "light" | "dark";
}

export function TextBlock({ label, children, tone = "dark" }: TextBlockProps) {
  return (
    <div>
      <div
        className={`mb-2.5 text-xs font-bold tracking-wide uppercase ${
          tone === "light" ? "text-slate-400" : "text-ink-950"
        }`}
      >
        {label}
      </div>
      <p className={`text-[13px] leading-relaxed ${tone === "light" ? "text-slate-500" : "text-slate-600"}`}>
        {children}
      </p>
    </div>
  );
}
