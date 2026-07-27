interface DetailCardsProps {
  label: string;
  items: { title: string; desc: string }[];
  tone?: "light" | "dark";
}

export function DetailCards({ label, items, tone = "dark" }: DetailCardsProps) {
  return (
    <div>
      <div
        className={`mb-3 text-xs font-bold tracking-wide uppercase ${
          tone === "light" ? "text-slate-400" : "text-ink-950"
        }`}
      >
        {label}
      </div>
      <div className="flex flex-col gap-2.5">
        {items.map(({ title, desc }) => (
          <div
            key={title}
            className={`rounded-md border p-3.5 ${
              tone === "light"
                ? "border-white/10 bg-white/[0.03]"
                : "border-slate-200 bg-slate-50"
            }`}
          >
            <div className={`mb-1 text-xs font-semibold ${tone === "light" ? "text-white" : "text-ink-950"}`}>
              {title}
            </div>
            <div className={`text-[11px] leading-relaxed ${tone === "light" ? "text-slate-500" : "text-slate-500"}`}>
              {desc}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
