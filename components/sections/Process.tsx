import { PageShell } from "@/components/ui/PageShell";
import { PageIndex } from "@/components/ui/PageIndex";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { processSteps } from "@/lib/data";

export function Process() {
  return (
    <PageShell id="process" background="navy">
      <SectionHeading eyebrow="Engineering Process" title="Delivery Methodology" tone="light" />

      <div className="grid grid-cols-1 sm:grid-cols-2">
        {processSteps.map((step, i) => {
          const isLast = i === processSteps.length - 1;
          const isLeftCol = i % 2 === 0;
          return (
            <div
              key={step.num}
              className={`flex gap-5 border-white/[0.06] px-2 py-5 sm:px-6 ${
                isLast ? "" : "border-b"
              } ${isLeftCol ? "sm:border-r" : ""} ${isLast ? "sm:col-span-2" : ""}`}
            >
              <div className="font-mono text-[26px] leading-none font-black text-blue-600/25 sm:text-[28px]">
                {step.num}
              </div>
              <div>
                <div className="mb-1.5 text-sm font-bold text-white">{step.title}</div>
                <div className="text-base leading-relaxed text-slate-500">{step.desc}</div>
              </div>
            </div>
          );
        })}
      </div>

      <PageIndex current="05" tone="light" />
    </PageShell>
  );
}
