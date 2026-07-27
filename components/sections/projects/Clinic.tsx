import { Check } from "lucide-react";

import { MetricCard } from "@/components/ui/MetricCard";
import { PageIndex } from "@/components/ui/PageIndex";
import { PageShell } from "@/components/ui/PageShell";
import { ProjectHeader } from "@/components/ui/ProjectHeader";
import { TextBlock } from "@/components/ui/TextBlock";

const modules = [
  {
    title: "Patient Management",
    items: [
      "Digital patient registration",
      "Medical history records",
      "Visit tracking & notes",
      "Document storage",
      "Patient search & lookup",
    ],
  },
  {
    title: "Administrative Dashboard",
    items: [
      "Appointment scheduling",
      "Staff management",
      "Billing & invoicing",
      "Inventory tracking",
      "Compliance reporting",
    ],
  },
  {
    title: "Healthcare Workflows",
    items: [
      "Triage queue management",
      "Clinical note templates",
      "Prescription management",
      "Lab result recording",
      "Discharge processing",
    ],
  },
];

const businessImpact = [
  "Patient registration time reduced by 70%",
  "Zero billing errors in first 90 days of operation",
  "Compliance reporting now generated in under 5 minutes",
  "All patient records accessible to authorized staff instantly",
];

export function Clinic() {
  return (
    <PageShell id="clinic" background="muted">
      <ProjectHeader
        num="06"
        name="Kent Community Hospital"
        subtitle="Healthcare Management System & Patient Administration Platform"
      />

      <div className="mb-9 grid grid-cols-1 gap-10 md:grid-cols-2">
        <TextBlock label="Business Problem">
          A community healthcare facility in Kent managed patient records, appointments, and billing
          across paper-based systems and isolated spreadsheets. Clinical staff lost time locating records,
          billing errors were common, and reporting for regulatory compliance required days of manual
          aggregation.
        </TextBlock>
        <TextBlock label="Solution">
          Built a full-stack healthcare management system unifying patient records, appointment
          scheduling, clinical workflows, and billing into a single, secure web application accessible
          across hospital departments with role-appropriate views.
        </TextBlock>
      </div>

      <div className="mb-9 grid grid-cols-1 gap-4 sm:grid-cols-3">
        {modules.map(({ title, items }) => (
          <div key={title} className="rounded-lg border border-slate-200 bg-white p-5">
            <div className="mb-3 border-b border-slate-100 pb-2.5 text-[13px] font-bold text-ink-950">
              {title}
            </div>
            <ul className="flex flex-col gap-1.5">
              {items.map((item) => (
                <li key={item} className="flex gap-2 text-xs text-slate-600">
                  <span className="mt-1.5 h-[3px] w-[3px] shrink-0 rounded-full bg-accent-400" aria-hidden />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="mb-9 grid grid-cols-2 gap-4 lg:grid-cols-4">
        <MetricCard value="3" label="Department Modules" />
        <MetricCard value="5+" label="User Role Types" />
        <MetricCard value="100%" label="Data Migration Coverage" />
        <MetricCard value="Zero" label="Paper-Based Processes Remaining" />
      </div>

      <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
        <div>
          <div className="mb-2.5 text-xs font-bold tracking-wide text-ink-950 uppercase">
            Lessons Learned
          </div>
          <div className="rounded-r-md border-l-[3px] border-brand-600 bg-blue-50 px-5 py-4 text-[13px] leading-relaxed text-blue-900">
            Healthcare software demands deep stakeholder collaboration. Workflow sessions with nurses and
            administrators revealed process nuances that fundamentally shaped the data model — validating
            user-centered design as a prerequisite to any technical planning.
          </div>
        </div>
        <div>
          <div className="mb-2.5 text-xs font-bold tracking-wide text-ink-950 uppercase">
            Business Impact
          </div>
          <ul className="flex flex-col gap-2">
            {businessImpact.map((item) => (
              <li key={item} className="flex gap-2.5 text-xs text-slate-600">
                <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-green-600" aria-hidden />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <PageIndex current="16" />
    </PageShell>
  );
}
