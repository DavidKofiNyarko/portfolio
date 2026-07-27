interface MetricCardProps {
  value: string;
  label: string;
  tone?: "light" | "dark";
}

export function MetricCard({ value, label, tone = "dark" }: MetricCardProps) {
  return (
    <div
      className={`rounded-lg border px-5 py-5 text-center ${
        tone === "light"
          ? "border-white/10 bg-white/[0.03]"
          : "border-slate-200 bg-slate-50"
      }`}
    >
      <div className="text-2xl font-extrabold tracking-tight text-brand-600 sm:text-[28px]">
        {value}
      </div>
      <div
        className={`mt-1 text-[11px] leading-snug font-medium tracking-wide ${
          tone === "light" ? "text-slate-500" : "text-slate-500"
        }`}
      >
        {label}
      </div>
    </div>
  );
}
