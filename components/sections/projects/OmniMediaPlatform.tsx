import { ArrowRight } from "lucide-react";

import { CheckList } from "@/components/ui/CheckList";
import { MetricCard } from "@/components/ui/MetricCard";
import { PageIndex } from "@/components/ui/PageIndex";
import { PageShell } from "@/components/ui/PageShell";
import { ProjectHeader } from "@/components/ui/ProjectHeader";
import { TextBlock } from "@/components/ui/TextBlock";

const layers = [
  { label: "CLIENT LAYER", items: ["Web Browser", "Mobile App", "Admin Dashboard"], tone: "blue" },
  { label: "API LAYER", items: ["Next.js API Routes", "NestJS Services", "JWT Auth Guard"], tone: "navy" },
  { label: "DATA LAYER", items: ["PostgreSQL DB", "Supabase Storage", "Cache Layer"], tone: "green" },
] as const;

const toneClasses = {
  blue: "border-blue-200 bg-blue-50 text-blue-900",
  navy: "border-slate-700 bg-ink-950 text-white",
  green: "border-green-200 bg-green-50 text-green-900",
};

const docs = [
  { doc: "Setup Guide", desc: "End-to-end onboarding for engineering teams" },
  { doc: "API Documentation", desc: "OpenAPI 3.0 specification, endpoint reference" },
  { doc: "Backup & Recovery Guide", desc: "RPO/RTO targets, automated backup procedures" },
  { doc: "Training Documentation", desc: "Role-specific user training materials" },
];

export function OmniMediaPlatform() {
  return (
    <PageShell id="omni-platform" wide>
      <ProjectHeader
        num="01"
        name="Omni Media Platform"
        subtitle="Enterprise Content Management & Broadcasting Infrastructure"
      />

      <div className="mb-10 grid grid-cols-1 gap-10 md:grid-cols-2">
        <TextBlock label="Business Problem">
          A regional media organization operated across fragmented, siloed systems — content scheduling,
          broadcast management, and audience engagement ran on incompatible platforms requiring manual
          data reconciliation. Operational overhead was high, editorial workflows were delayed, and
          cross-channel publishing required duplicate effort across every team.
        </TextBlock>
        <TextBlock label="Solution">
          Designed and built a unified SaaS platform consolidating content management, broadcast
          scheduling, digital asset management, and analytics into a single, role-aware interface. The
          platform replaced four legacy tools and reduced editorial cycle time by over 60%.
        </TextBlock>
      </div>

      {/* Architecture diagram */}
      <div className="mb-8 rounded-lg border border-slate-200 bg-slate-50 p-6 sm:p-7">
        <div className="mb-5 text-[11px] font-bold tracking-wide text-slate-500">SYSTEM ARCHITECTURE</div>
        <div className="flex flex-col items-stretch gap-3 sm:flex-row sm:items-start sm:gap-4">
          {layers.map((layer, i) => (
            <div key={layer.label} className="flex flex-1 items-center gap-3 sm:block sm:gap-0">
              <div className="flex-1 sm:flex-none">
                <div className="mb-2 font-mono text-[10px] text-slate-400">{layer.label}</div>
                <div className="flex flex-col gap-1.5">
                  {layer.items.map((n) => (
                    <div
                      key={n}
                      className={`rounded border px-3 py-2 text-center text-[11px] font-semibold ${toneClasses[layer.tone]}`}
                    >
                      {n}
                    </div>
                  ))}
                </div>
              </div>
              {i < layers.length - 1 && (
                <ArrowRight
                  className="hidden h-4 w-4 shrink-0 self-center text-slate-400 sm:mx-2 sm:mt-16 sm:block"
                  aria-hidden
                />
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="mb-10 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <MetricCard value="60%" label="Reduction in Editorial Cycle Time" />
        <MetricCard value="4" label="Legacy Systems Consolidated" />
        <MetricCard value="99.9%" label="API Uptime SLA" />
      </div>

      <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
        <CheckList
          label="Key Responsibilities"
          items={[
            "Full system architecture design and documentation",
            "Next.js frontend with role-based dashboard views",
            "NestJS backend API with modular service layer",
            "PostgreSQL schema design and migration strategy",
            "JWT authentication with RBAC permission model",
            "Deployment pipeline on Vercel, Render, and Railway",
          ]}
        />
        <div>
          <div className="mb-3 text-xs font-bold tracking-wide text-ink-950 uppercase">
            Operational Documentation
          </div>
          <div className="flex flex-col gap-2">
            {docs.map(({ doc, desc }) => (
              <div key={doc} className="rounded-md border border-slate-200 bg-slate-50 px-3.5 py-2.5">
                <div className="text-xs font-semibold text-ink-950">{doc}</div>
                <div className="mt-0.5 text-[11px] text-slate-500">{desc}</div>
              </div>
            ))}
          </div>
          <div className="mt-5">
            <div className="mb-2.5 text-xs font-bold tracking-wide text-ink-950 uppercase">
              Deployment Platforms
            </div>
            <div className="flex gap-2">
              {["Vercel", "Render", "Railway"].map((p) => (
                <span key={p} className="rounded bg-ink-950 px-3 py-1.5 text-[11px] font-semibold text-white">
                  {p}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      <PageIndex current="06–07" />
    </PageShell>
  );
}
