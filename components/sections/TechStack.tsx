import { accentTokens } from "@/lib/accent";
import { techStack } from "@/lib/data";
import { PageShell } from "@/components/ui/PageShell";
import { PageIndex } from "@/components/ui/PageIndex";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function TechStack() {
  return (
    <PageShell id="stack">
      <SectionHeading eyebrow="Technology Stack" title="Full-Stack Toolkit" />

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        {techStack.map(({ title, accent, items }) => {
          const tokens = accentTokens[accent];
          return (
            <div key={title} className="overflow-hidden rounded-lg border border-slate-200">
              <div className={`px-5 py-3 text-xs font-bold tracking-wide text-white ${tokens.solidBg}`}>
                {title.toUpperCase()}
              </div>
              <div className="py-1">
                {items.map(({ name, desc }) => (
                  <div
                    key={name}
                    className="flex flex-col gap-1 border-b border-slate-100 px-5 py-2.5 last:border-b-0 sm:flex-row sm:items-start sm:justify-between sm:gap-3"
                  >
                    <div className="min-w-[120px] text-xs font-semibold text-ink-950">{name}</div>
                    <div className="text-[11px] leading-relaxed text-slate-500 sm:text-right">{desc}</div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      <PageIndex current="04" />
    </PageShell>
  );
}
