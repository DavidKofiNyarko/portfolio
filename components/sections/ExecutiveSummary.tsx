import { Check } from "lucide-react";

import { PageShell } from "@/components/ui/PageShell";
import { PageIndex } from "@/components/ui/PageIndex";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { engineeringPhilosophy, industriesServed, missionStatement, professionalValues } from "@/lib/data";

export function ExecutiveSummary() {
  return (
    <PageShell id="summary" className="border-t-4 border-brand-600 pt-16 sm:pt-20">
      <SectionHeading eyebrow="Executive Summary" title="Professional Biography" />

      <div className="grid grid-cols-1 gap-10 md:grid-cols-2 md:gap-12">
        <div>
          <p className="mb-5 text-sm leading-[1.85] text-slate-700">
            David Nyarko is a Senior Full-Stack Software Engineer and Technical Architect with over six
            years of experience designing and delivering enterprise-grade software solutions. He
            specializes in building scalable SaaS platforms, high-performance REST APIs, and cloud-native
            applications that serve modern businesses at scale.
          </p>
          <p className="mb-8 text-sm leading-[1.85] text-slate-700">
            With a deep command of both frontend and backend engineering, David bridges the gap between
            product vision and technical execution — delivering production-ready software that is robust,
            maintainable, and architecturally sound.
          </p>

          <div className="mb-8">
            <div className="mb-4 text-[13px] font-bold text-ink-950">Engineering Philosophy</div>
            <ul className="flex flex-col gap-2.5">
              {engineeringPhilosophy.map((item) => (
                <li key={item} className="flex gap-2.5 text-[13px] leading-relaxed text-slate-600">
                  <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-600" aria-hidden />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <div className="mb-4 text-[13px] font-bold text-ink-950">Mission</div>
            <div className="rounded-r-md border-l-[3px] border-brand-600 bg-blue-50 px-5 py-4 text-[13px] leading-relaxed text-blue-900">
              {missionStatement}
            </div>
          </div>
        </div>

        <div>
          <div className="mb-8">
            <div className="mb-4 text-[13px] font-bold text-ink-950">Professional Values</div>
            <div className="flex flex-col gap-3">
              {professionalValues.map(({ title, desc }) => (
                <div key={title} className="rounded-md border border-slate-200 bg-slate-50 px-4 py-3.5">
                  <div className="mb-1 text-xs font-bold text-ink-950">{title}</div>
                  <div className="text-xs leading-relaxed text-slate-500">{desc}</div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <div className="mb-4 text-[13px] font-bold text-ink-950">Industries Served</div>
            <div className="flex flex-wrap gap-2">
              {industriesServed.map((ind) => (
                <span
                  key={ind}
                  className="rounded border border-slate-300 bg-white px-3 py-1.5 text-[11px] font-semibold text-slate-700"
                >
                  {ind}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      <PageIndex current="02" />
    </PageShell>
  );
}
