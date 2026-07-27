import { ArrowRight } from "lucide-react";

import { CheckList } from "@/components/ui/CheckList";
import { DetailCards } from "@/components/ui/DetailCards";
import { PageIndex } from "@/components/ui/PageIndex";
import { PageShell } from "@/components/ui/PageShell";
import { ProjectHeader } from "@/components/ui/ProjectHeader";
import { TextBlock } from "@/components/ui/TextBlock";

const flowNodes = [
  { label: "Client App", sub: "Initiates payment", classes: "border-blue-500/40 bg-blue-500/[0.15] text-blue-400" },
  { label: "Payment API", sub: "Validates request", classes: "border-slate-700 bg-ink-900 text-white" },
  { label: "Paystack", sub: "Processes payment", classes: "border-green-500/40 bg-green-500/[0.15] text-green-400" },
  { label: "Webhook", sub: "HMAC verified", classes: "border-amber-500/40 bg-amber-500/[0.15] text-amber-400" },
  { label: "Audit Log", sub: "Transaction stored", classes: "border-violet-500/40 bg-violet-500/[0.15] text-violet-400" },
];

const stats = [
  { v: "HMAC", l: "Webhook Signature Verification" },
  { v: "100%", l: "Transaction Audit Coverage" },
  { v: "UUID", l: "Idempotency Key Strategy" },
  { v: "Auto", l: "Reconciliation Engine" },
];

const errorHandling = [
  {
    title: "Transactional Rollbacks",
    desc: "Database transactions wrap all payment state mutations ensuring atomicity on failure.",
  },
  {
    title: "Retry with Backoff",
    desc: "Exponential backoff on Paystack API timeouts with circuit breaker after 5 consecutive failures.",
  },
  {
    title: "Dead Letter Queue",
    desc: "Unprocessable webhooks routed to DLQ with manual review workflow and alerting.",
  },
  {
    title: "Structured Error Codes",
    desc: "Machine-readable error codes with human-readable messages for downstream application handling.",
  },
];

export function PaymentEngine() {
  return (
    <PageShell id="payment-engine" background="navy" wide>
      <ProjectHeader
        num="04"
        name="Payment Engine API"
        subtitle="Secure Payment Processing & Transaction Orchestration Layer"
        tone="light"
      />

      <div className="mb-9 grid grid-cols-1 gap-10 md:grid-cols-2">
        <TextBlock tone="light" label="Business Problem">
          Multiple product lines required payment processing without the risk of each team implementing
          Paystack independently — inconsistent webhook handling, absent idempotency controls, and no
          shared transaction audit trail created unacceptable financial and compliance risk.
        </TextBlock>
        <TextBlock tone="light" label="Solution">
          Engineered a standalone payment microservice exposing a clean REST API over Paystack&rsquo;s
          payment rails. The engine handles transaction initiation, HMAC webhook signature verification,
          idempotency enforcement, and a complete audit log — isolating payment logic from business
          applications.
        </TextBlock>
      </div>

      {/* Payment flow */}
      <div className="mb-8 rounded-lg border border-white/[0.08] bg-white/[0.03] p-6 sm:p-7">
        <div className="mb-6 text-[11px] font-bold tracking-wide text-slate-500">
          PAYMENT PROCESSING FLOW
        </div>
        <div className="flex flex-col gap-2 sm:flex-row sm:items-start">
          {flowNodes.map((node, i) => (
            <div key={node.label} className="flex flex-1 items-center gap-2 sm:block sm:gap-0">
              <div className={`flex-1 rounded-md border px-2.5 py-3 text-center sm:flex-none ${node.classes}`}>
                <div className="mb-1 text-[11px] font-bold">{node.label}</div>
                <div className="text-[10px] text-slate-500">{node.sub}</div>
              </div>
              {i < flowNodes.length - 1 && (
                <ArrowRight className="mx-2 hidden h-4 w-4 shrink-0 self-center text-slate-600 sm:mt-3 sm:block" aria-hidden />
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="mb-9 grid grid-cols-2 gap-4 lg:grid-cols-4">
        {stats.map(({ v, l }) => (
          <div key={l} className="rounded-lg border border-white/[0.08] bg-white/[0.03] px-4 py-5 text-center">
            <div className="text-[22px] font-extrabold tracking-tight text-brand-600">{v}</div>
            <div className="mt-1 text-[10px] leading-snug font-medium text-slate-500">{l}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
        <CheckList
          tone="light"
          label="Security Architecture"
          items={[
            "HMAC-SHA512 webhook signature verification",
            "Idempotency keys prevent duplicate charge execution",
            "IP allowlist for webhook source validation",
            "Encrypted transaction metadata storage at rest",
            "Request signing for outbound Paystack API calls",
            "Automated alerts on anomalous transaction volumes",
          ]}
        />
        <DetailCards tone="light" label="Error Handling Strategy" items={errorHandling} />
      </div>

      <PageIndex current="12–13" tone="light" />
    </PageShell>
  );
}
