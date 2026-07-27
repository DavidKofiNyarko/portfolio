import { Check } from "lucide-react";

import { PageIndex } from "@/components/ui/PageIndex";
import { PageShell } from "@/components/ui/PageShell";
import { ProjectHeader } from "@/components/ui/ProjectHeader";
import { TextBlock } from "@/components/ui/TextBlock";
import { rbacMatrix } from "@/lib/data";

const productAreas = [
  {
    title: "Administrative Dashboard",
    desc: "Farm management, portfolio allocation tracking, investor KYC management, and performance reporting for operations teams.",
    classes: "border-blue-200 bg-blue-50 text-blue-700",
  },
  {
    title: "Investor Portal",
    desc: "Personalized investor dashboard showing allocation history, yield reports, payout schedules, and farm status updates in real-time.",
    classes: "border-green-200 bg-green-50 text-green-700",
  },
  {
    title: "Reporting Engine",
    desc: "Automated quarterly investment statements, yield performance analytics, and regulatory-ready export formats for investor and compliance use.",
    classes: "border-violet-200 bg-violet-50 text-violet-700",
  },
];

const deploymentLayers = [
  { layer: "Frontend", tech: "Next.js → Vercel", note: "Edge network, preview deployments" },
  { layer: "API", tech: "NestJS → Railway", note: "Auto-scaling containers, managed DB" },
  { layer: "Database", tech: "PostgreSQL → Supabase", note: "Managed Postgres, row-level security" },
  { layer: "Storage", tech: "Files → Supabase Storage", note: "CDN-backed, access-controlled" },
];

const businessImpact = [
  "Eliminated manual spreadsheet reconciliation for 200+ investors",
  "Reduced quarterly statement generation from 5 days to automated",
  "Provided real-time portfolio visibility increasing investor confidence",
];

export function AgriPath() {
  return (
    <PageShell id="agripath" wide>
      <ProjectHeader
        num="05"
        name="AgriPath Platform"
        subtitle="Agricultural Investment Management & Investor Relations Portal"
      />

      <div className="mb-9 grid grid-cols-1 gap-10 md:grid-cols-2">
        <TextBlock label="Business Problem">
          An agricultural investment firm managing multiple farm portfolios had no centralized system for
          tracking investor allocations, monitoring farm yield performance, or generating investor-facing
          reports. Portfolio managers operated manually through spreadsheets, creating reconciliation
          delays and investor trust concerns.
        </TextBlock>
        <TextBlock label="Solution">
          Designed and built AgriPath — a full-stack investment management platform with an administrative
          dashboard for portfolio managers, an investor-facing portal for allocation visibility, and an
          automated reporting engine generating quarterly statements with real-time farm performance
          metrics.
        </TextBlock>
      </div>

      <div className="mb-9 grid grid-cols-1 gap-4 sm:grid-cols-3">
        {productAreas.map(({ title, desc, classes }) => (
          <div key={title} className={`rounded-lg border p-5 ${classes}`}>
            <div className="mb-2 text-[13px] font-bold">{title}</div>
            <div className="text-xs leading-relaxed text-slate-600">{desc}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
        <div>
          <div className="mb-3 text-xs font-bold tracking-wide text-ink-950 uppercase">
            Role-Based Access Control
          </div>
          <div className="overflow-hidden rounded-lg border border-slate-200">
            {rbacMatrix.map(({ role, perms }, i) => (
              <div
                key={role}
                className={`flex flex-col gap-2 px-4 py-3 sm:flex-row sm:items-start ${
                  i < rbacMatrix.length - 1 ? "border-b border-slate-100" : ""
                }`}
              >
                <div className="min-w-[120px] text-[11px] font-bold text-ink-950">{role}</div>
                <div className="flex flex-wrap gap-1.5">
                  {perms.map((p) => (
                    <span
                      key={p}
                      className="rounded border border-slate-200 bg-slate-50 px-2 py-0.5 text-[10px] text-slate-500"
                    >
                      {p}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div>
          <div className="mb-3 text-xs font-bold tracking-wide text-ink-950 uppercase">Cloud Deployment</div>
          <div className="mb-6 flex flex-col gap-2">
            {deploymentLayers.map(({ layer, tech, note }) => (
              <div
                key={layer}
                className="flex flex-col gap-1 rounded-md border border-slate-200 bg-slate-50 px-3.5 py-2.5 sm:flex-row sm:items-start sm:justify-between"
              >
                <div>
                  <div className="text-[11px] font-bold text-ink-950">{layer}</div>
                  <div className="mt-0.5 font-mono text-[11px] text-brand-600">{tech}</div>
                </div>
                <div className="text-[10px] leading-relaxed text-slate-400 sm:text-right">{note}</div>
              </div>
            ))}
          </div>

          <div className="mb-2.5 text-xs font-bold tracking-wide text-ink-950 uppercase">Business Impact</div>
          <ul className="flex flex-col gap-1.5">
            {businessImpact.map((item) => (
              <li key={item} className="flex gap-2.5 text-xs text-slate-600">
                <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-green-600" aria-hidden />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <PageIndex current="14–15" />
    </PageShell>
  );
}
