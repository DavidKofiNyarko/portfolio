import type { Competency } from "@/lib/types";

export function CompetencyCard({ icon: Icon, title, items }: Competency) {
  return (
    <div className="h-full rounded-lg border border-slate-200 bg-white p-6 transition-shadow hover:shadow-sm">
      <Icon className="mb-3 h-5 w-5 text-brand-600" strokeWidth={1.5} aria-hidden />
      <div className="mb-3 text-sm font-bold tracking-tight text-ink-950">{title}</div>
      <ul className="flex flex-col gap-1.5">
        {items.map((item) => (
          <li key={item} className="flex items-center gap-2 text-base text-slate-600">
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent-400" aria-hidden />
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
