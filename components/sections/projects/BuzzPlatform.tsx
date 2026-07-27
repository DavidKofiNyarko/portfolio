import { ArrowRight } from "lucide-react";

import { CheckList } from "@/components/ui/CheckList";
import { DetailCards } from "@/components/ui/DetailCards";
import { MetricCard } from "@/components/ui/MetricCard";
import { PageIndex } from "@/components/ui/PageIndex";
import { PageShell } from "@/components/ui/PageShell";
import { ProjectHeader } from "@/components/ui/ProjectHeader";
import { TextBlock } from "@/components/ui/TextBlock";

const channels = [
  { ch: "Email Channel", provider: "Resend", classes: "border-green-200 bg-green-50 text-green-700" },
  { ch: "SMS Channel", provider: "Twilio", classes: "border-amber-200 bg-amber-50 text-amber-700" },
  { ch: "Log Store", provider: "PostgreSQL", classes: "border-violet-200 bg-violet-50 text-violet-700" },
];

const scalability = [
  {
    title: "Horizontal Scaling",
    desc: "Stateless service design enabling deployment across multiple container instances behind a load balancer.",
  },
  {
    title: "Async Queue Processing",
    desc: "High-volume notification bursts handled through background job queues with configurable worker concurrency.",
  },
  {
    title: "Provider Abstraction",
    desc: "Strategy pattern for notification providers enables new channel integrations with zero breaking changes to existing API.",
  },
  {
    title: "Tenant Isolation",
    desc: "Per-tenant rate limits and delivery quotas with independent billing and reporting namespaces.",
  },
];

export function BuzzPlatform() {
  return (
    <PageShell id="buzz" wide>
      <ProjectHeader
        num="03"
        name="Buzz Platform"
        subtitle="Centralized Multi-Channel Notification Infrastructure"
      />

      <div className="mb-9 grid grid-cols-1 gap-10 md:grid-cols-2">
        <TextBlock label="Business Problem">
          Enterprise applications needed to send time-sensitive notifications — transactional emails, SMS
          alerts, and in-app messages — across multiple provider integrations. Each application maintained
          its own notification logic, creating duplicated code, inconsistent delivery behavior, and zero
          visibility into delivery success rates.
        </TextBlock>
        <TextBlock label="Solution">
          Built Buzz — a notification microservice that abstracts all delivery channels behind a single
          REST API. Applications send one request; Buzz handles routing to Resend (email), Twilio (SMS),
          or in-app queues, with template rendering, logging, and retry orchestration built in.
        </TextBlock>
      </div>

      {/* Notification flow diagram */}
      <div className="mb-8 rounded-lg border border-slate-200 bg-slate-50 p-6 sm:p-7">
        <div className="mb-5 text-[11px] font-bold tracking-wide text-slate-500">
          NOTIFICATION DELIVERY ARCHITECTURE
        </div>
        <div className="flex flex-col items-stretch gap-3 sm:flex-row sm:items-center">
          <div className="rounded-md border border-slate-700 bg-ink-950 px-4 py-3 text-center text-xs font-semibold whitespace-nowrap text-white">
            Client Application
          </div>
          <ArrowRight className="mx-auto h-4 w-4 shrink-0 rotate-90 text-slate-400 sm:mx-0 sm:rotate-0" aria-hidden />
          <div className="rounded-md bg-brand-600 px-4 py-3 text-center text-xs font-semibold whitespace-nowrap text-white">
            Buzz API
          </div>
          <ArrowRight className="mx-auto h-4 w-4 shrink-0 rotate-90 text-slate-400 sm:mx-0 sm:rotate-0" aria-hidden />
          <div className="flex flex-1 flex-col gap-2">
            {channels.map(({ ch, provider, classes }) => (
              <div key={ch} className={`flex items-center justify-between rounded-md border px-3.5 py-2 ${classes}`}>
                <span className="text-[11px] font-semibold">{ch}</span>
                <span className="font-mono text-[10px] opacity-70">{provider}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mb-9 grid grid-cols-2 gap-4 lg:grid-cols-4">
        <MetricCard value="2" label="Delivery Channels" />
        <MetricCard value="100%" label="Delivery Logging Coverage" />
        <MetricCard value="3x" label="Retry Attempts on Failure" />
        <MetricCard value="∞" label="Template Configurations" />
      </div>

      <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
        <CheckList
          label="Platform Features"
          items={[
            "Unified notification API abstracting all channels",
            "Dynamic template engine with variable interpolation",
            "Per-notification delivery status tracking and logging",
            "Webhook callbacks for delivery confirmation events",
            "Provider failover routing on delivery failure",
            "Rate limiting and burst protection per tenant",
            "Notification history and audit trail per recipient",
          ]}
        />
        <DetailCards label="Scalability Strategy" items={scalability} />
      </div>

      <PageIndex current="10–11" />
    </PageShell>
  );
}
