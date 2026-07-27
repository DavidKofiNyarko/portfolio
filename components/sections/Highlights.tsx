import { Star } from "lucide-react";

import { PageIndex } from "@/components/ui/PageIndex";
import { PageShell } from "@/components/ui/PageShell";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { achievements, highlightStats } from "@/lib/data";

export function Highlights() {
  return (
    <PageShell id="highlights">
      <SectionHeading eyebrow="Portfolio Summary" title="Professional Highlights" />

      <div className="mb-10 grid grid-cols-2 gap-3 sm:grid-cols-5">
        {highlightStats.map(({ value, label }) => (
          <div key={label} className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-4 text-center">
            <div className="text-2xl font-black tracking-tight text-brand-600">{value}</div>
            <div className="mt-1 text-[10px] font-medium text-slate-500">{label}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        {achievements.map(({ category, items }) => (
          <div key={category} className="overflow-hidden rounded-lg border border-slate-200 bg-slate-50">
            <div className="bg-ink-950 px-5 py-3 text-[11px] font-bold tracking-wide text-white">
              {category.toUpperCase()}
            </div>
            <div>
              {items.map(({ label, detail }, i) => (
                <div
                  key={label}
                  className={`px-5 py-3.5 ${i < items.length - 1 ? "border-b border-slate-200" : ""}`}
                >
                  <div className="flex items-start gap-2">
                    <Star className="mt-0.5 h-3 w-3 shrink-0 fill-brand-600 text-brand-600" aria-hidden />
                    <div>
                      <div className="mb-0.5 text-xs font-bold text-ink-950">{label}</div>
                      <div className="text-[11px] leading-relaxed text-slate-500">{detail}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <PageIndex current="19" />
    </PageShell>
  );
}
