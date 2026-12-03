
import { Check } from "lucide-react";

import { PageShell } from "@/components/ui/PageShell";
import { PageIndex } from "@/components/ui/PageIndex";
import { SectionHeading } from "@/components/ui/SectionHeading";
import {
  engineeringPhilosophy,
  industriesServed,
  missionStatement,
  professionalValues,
} from "@/lib/data";

export function ExecutiveSummary() {
  return (
    <PageShell
      id="summary"
      className="border-t-4 border-brand-600 pt-16 sm:pt-20"
    >
      <SectionHeading
        eyebrow="Executive Summary"
        title="Professional Biography"
      />

      <div className="grid grid-cols-1 gap-10 md:grid-cols-2 md:gap-12">
        <div>
          <p className="mb-5 text-base leading-relaxed text-slate-700">
            I am a Full-Stack Software Engineer and Technical Architect
            with over six years of experience designing, developing, and
            delivering software solutions for business and enterprise
            environments. My expertise spans frontend and backend
            engineering, scalable SaaS platforms, API development,
            database architecture, and modern web application development.
          </p>

          <p className="mb-8 text-base leading-relaxed text-slate-700">
            I combine strong engineering fundamentals with a practical
            understanding of business requirements, translating product
            objectives into reliable, maintainable, and scalable software
            solutions. My approach emphasizes sound architectural
            decisions, clean code, performance, security, and
            long-term maintainability.
          </p>

          <div className="mb-8">
            <div className="mb-3 text-base font-bold text-ink-950">
              Engineering Philosophy
            </div>

            <ul className="flex flex-col gap-2.5">
              {engineeringPhilosophy.map((item) => (
                <li
                  key={item}
                  className="flex gap-2.5 text-base leading-relaxed text-slate-600"
                >
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0 text-brand-600"
                    aria-hidden
                  />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <div className="mb-3 text-base font-bold text-ink-950">
              Mission
            </div>

            <div className="rounded-r-md border-l-[3px] border-brand-600 bg-blue-50 px-5 py-4 text-base leading-relaxed text-blue-900">
              {missionStatement}
            </div>
          </div>
        </div>

        <div>
          <div className="mb-8">
            <div className="mb-3 text-base font-bold text-ink-950">
              Professional Values
            </div>

            <div className="flex flex-col gap-3">
              {professionalValues.map(({ title, desc }) => (
                <div
                  key={title}
                  className="rounded-md border border-slate-200 bg-slate-50 px-4 py-3.5"
                >
                  <div className="mb-1 text-sm font-bold text-ink-950">
                    {title}
                  </div>

                  <div className="text-sm leading-relaxed text-slate-500">
                    {desc}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <div className="mb-3 text-base font-bold text-ink-950">
              Industries Served
            </div>

            <div className="flex flex-wrap gap-2">
              {industriesServed.map((ind) => (
                <span
                  key={ind}
                  className="rounded border border-slate-300 bg-white px-3 py-1.5 text-sm font-semibold text-slate-700"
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
