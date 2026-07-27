import { CheckList } from "@/components/ui/CheckList";
import { MetricCard } from "@/components/ui/MetricCard";
import { PageIndex } from "@/components/ui/PageIndex";
import { PageShell } from "@/components/ui/PageShell";
import { ProjectHeader } from "@/components/ui/ProjectHeader";
import { TextBlock } from "@/components/ui/TextBlock";

const layers = [
  {
    layer: "Domain",
    items: ["Entities", "Value Objects", "Domain Events", "Repository Interfaces"],
    classes: "border-violet-200 bg-violet-50",
    head: "bg-violet-600",
  },
  {
    layer: "Application",
    items: ["Use Cases", "DTOs", "Application Services", "Command Handlers"],
    classes: "border-blue-200 bg-blue-50",
    head: "bg-blue-600",
  },
  {
    layer: "Infrastructure",
    items: ["TypeORM Repos", "External APIs", "Email Service", "Config Providers"],
    classes: "border-green-200 bg-green-50",
    head: "bg-green-600",
  },
  {
    layer: "Presentation",
    items: ["Controllers", "Guards & Filters", "Interceptors", "Swagger Decorators"],
    classes: "border-amber-200 bg-amber-50",
    head: "bg-amber-600",
  },
];

const designPrinciples = [
  {
    title: "RESTful Resource Modeling",
    desc: "Consistent URL conventions, HTTP verbs, and status code semantics across all endpoints.",
  },
  {
    title: "Versioned API Surface",
    desc: "URL-based versioning (/api/v1/) enabling non-breaking evolution of endpoint contracts.",
  },
  {
    title: "Guard-Based Authentication",
    desc: "NestJS guards enforce JWT validation and role checks at the controller level, globally applied.",
  },
  {
    title: "Paginated Responses",
    desc: "Cursor and offset pagination on all list endpoints with configurable page size limits.",
  },
];

export function OmniMediaAPI() {
  return (
    <PageShell id="omni-api" background="muted" wide>
      <ProjectHeader
        num="02"
        name="Omni Media API"
        subtitle="Enterprise-Grade REST API Engine Built on Clean Architecture"
      />

      <div className="mb-9 grid grid-cols-1 gap-10 md:grid-cols-2">
        <TextBlock label="Business Problem">
          The Omni Media Platform required a dedicated, independently deployable API capable of serving
          multiple frontend clients simultaneously — web, mobile, and third-party integrations — with
          consistent performance, strict authentication, and a developer experience that would support
          long-term team growth.
        </TextBlock>
        <TextBlock label="Solution">
          Built a standalone NestJS API service following Clean Architecture with strict separation
          between domain, application, and infrastructure layers. The API delivers 40+ endpoints with
          full OpenAPI documentation, granular RBAC, and sub-100ms response times under load.
        </TextBlock>
      </div>

      {/* Clean Architecture layers */}
      <div className="mb-8 rounded-lg border border-slate-200 bg-white p-6 sm:p-7">
        <div className="mb-5 text-[11px] font-bold tracking-wide text-slate-500">
          CLEAN ARCHITECTURE LAYERS
        </div>
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          {layers.map(({ layer, items, classes, head }) => (
            <div key={layer} className={`overflow-hidden rounded-md border ${classes}`}>
              <div className={`px-3 py-2 text-[11px] font-bold text-white ${head}`}>{layer}</div>
              <div className="p-3">
                {items.map((item) => (
                  <div key={item} className="border-b border-black/[0.04] py-1 text-[11px] text-slate-600 last:border-b-0">
                    {item}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mb-9 grid grid-cols-2 gap-4 lg:grid-cols-4">
        <MetricCard value="40+" label="API Endpoints" />
        <MetricCard value="<100ms" label="Avg. Response Time" />
        <MetricCard value="100%" label="OpenAPI Coverage" />
        <MetricCard value="3" label="Client Types Supported" />
      </div>

      <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
        <div>
          <div className="mb-3 text-xs font-bold tracking-wide text-ink-950 uppercase">
            API Design Principles
          </div>
          <div className="flex flex-col gap-2.5">
            {designPrinciples.map(({ title, desc }) => (
              <div key={title} className="rounded-md border border-slate-200 bg-white p-3.5">
                <div className="mb-1 text-xs font-semibold text-ink-950">{title}</div>
                <div className="text-[11px] leading-relaxed text-slate-500">{desc}</div>
              </div>
            ))}
          </div>
        </div>
        <div>
          <CheckList
            label="Developer Experience"
            items={[
              "Full Swagger UI with authentication support",
              "Request/response DTOs with validation decorators",
              "Structured error responses with error codes",
              "API key support for third-party integrations",
              "Health check endpoint for uptime monitoring",
              "Detailed request logging with correlation IDs",
            ]}
          />
          <div className="mt-6">
            <div className="mb-3 text-xs font-bold tracking-wide text-ink-950 uppercase">
              Lessons Learned
            </div>
            <div className="rounded-r-md border-l-[3px] border-brand-600 bg-blue-50 px-4 py-3.5 text-xs leading-relaxed text-blue-900">
              Implementing Clean Architecture from the start—rather than refactoring toward it—dramatically
              reduces the cost of changing business rules without touching infrastructure. Discipline in
              layer separation pays dividends across every future feature sprint.
            </div>
          </div>
        </div>
      </div>

      <PageIndex current="08–09" />
    </PageShell>
  );
}
