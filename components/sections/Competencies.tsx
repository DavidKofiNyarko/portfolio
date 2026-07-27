import { CompetencyCard } from "@/components/ui/CompetencyCard";
import { PageShell } from "@/components/ui/PageShell";
import { PageIndex } from "@/components/ui/PageIndex";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { competencies } from "@/lib/data";

export function Competencies() {
  return (
    <PageShell id="competencies" background="muted">
      <SectionHeading eyebrow="Core Competencies" title="Technical Capabilities" />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {competencies.map((comp) => (
          <CompetencyCard key={comp.title} {...comp} />
        ))}
      </div>

      <PageIndex current="03" />
    </PageShell>
  );
}
