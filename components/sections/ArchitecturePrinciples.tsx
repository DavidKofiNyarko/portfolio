import { PageIndex } from "@/components/ui/PageIndex";
import { PageShell } from "@/components/ui/PageShell";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { architecturePrinciples } from "@/lib/data";

export function ArchitecturePrinciples() {
  return (
    <PageShell id="principles">
      <SectionHeading eyebrow="Architecture" title="Engineering Principles" />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {architecturePrinciples.map(({ title, body, tag }) => (
          <div key={title} className="rounded-lg border border-slate-200 bg-slate-50 p-5">
            <div className="mb-2.5 flex items-start justify-between gap-3">
              <div className="text-sm font-bold text-ink-950">{title}</div>
              <span className="shrink-0 rounded bg-blue-50 px-2 py-0.5 font-mono text-[9px] font-semibold tracking-wide text-brand-600">
                {tag}
              </span>
            </div>
            <div className="text-base leading-relaxed text-slate-600">{body}</div>
          </div>
        ))}
      </div>

      <PageIndex current="17" />
    </PageShell>
  );
}
