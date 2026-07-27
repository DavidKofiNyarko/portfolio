import { Check } from "lucide-react";

interface CheckListProps {
  label: string;
  items: string[];
  tone?: "light" | "dark";
  accent?: string;
}

export function CheckList({ label, items, tone = "dark", accent }: CheckListProps) {
  const accentClass = accent ?? "text-brand-600";
  return (
    <div>
      <div
        className={`mb-3 text-xs font-bold tracking-wide uppercase ${
          tone === "light" ? "text-slate-400" : "text-ink-950"
        }`}
      >
        {label}
      </div>
      <ul className="flex flex-col gap-2">
        {items.map((item) => (
          <li
            key={item}
            className={`flex gap-2.5 text-xs leading-relaxed ${
              tone === "light" ? "text-slate-500" : "text-slate-600"
            }`}
          >
            <Check className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${accentClass}`} aria-hidden />
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
