import { ArrowDown, Check } from "lucide-react";

import { PageIndex } from "@/components/ui/PageIndex";
import { PageShell } from "@/components/ui/PageShell";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { deploymentTopology, platformCapabilities } from "@/lib/data";

const rowClasses = [
  "border-blue-200 bg-blue-50 text-blue-700",
  "border-slate-700 bg-ink-900 text-accent-400",
  "border-slate-800 bg-ink-950 text-white",
  "border-slate-700 bg-ink-900 text-slate-300",
  "border-green-200 bg-green-50 text-green-700",
  "border-amber-200 bg-amber-50 text-amber-700",
];

export function Infrastructure() {
  return (
    <PageShell id="infrastructure" background="navy">
      <SectionHeading eyebrow="Deployment" title="Cloud Infrastructure" tone="light" />

      <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-2 lg:gap-12">
        {/* Topology diagram */}
        <div>
          <div className="mb-6 text-[11px] font-bold tracking-wide text-slate-500">
            STANDARD DEPLOYMENT TOPOLOGY
          </div>
          <div className="flex flex-col items-stretch">
            {deploymentTopology.map((label, i) => (
              <div key={label}>
                <div className={`rounded-md border px-5 py-3 text-center text-[13px] font-semibold ${rowClasses[i]}`}>
                  {label}
                </div>
                {i < deploymentTopology.length - 1 && (
                  <div className="my-1 flex justify-center text-slate-500">
                    <ArrowDown className="h-4 w-4" aria-hidden />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Platform capabilities */}
        <div>
          <div className="mb-6 text-[11px] font-bold tracking-wide text-slate-500">
            PLATFORM CAPABILITIES
          </div>
          <div className="flex flex-col gap-3">
            {platformCapabilities.map(({ platform, features }, i) => (
              <div key={platform} className="overflow-hidden rounded-lg border border-white/[0.07] bg-white/[0.03]">
                <div className="flex items-center gap-2.5 border-b border-white/[0.06] px-4 py-2.5">
                  <span
                    className={`h-2 w-2 rounded-full ${
                      ["bg-blue-500", "bg-violet-500", "bg-green-500", "bg-amber-500"][i]
                    }`}
                    aria-hidden
                  />
                  <div className="text-xs font-bold text-white">{platform}</div>
                </div>
                <div className="flex flex-col gap-1.5 px-4 py-3">
                  {features.map((f) => (
                    <div key={f} className="flex gap-2 text-[11px] text-slate-500">
                      <Check
                        className={`mt-0.5 h-3 w-3 shrink-0 ${
                          ["text-blue-500", "text-violet-500", "text-green-500", "text-amber-500"][i]
                        }`}
                        aria-hidden
                      />
                      {f}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <PageIndex current="18" tone="light" />
    </PageShell>
  );
}
