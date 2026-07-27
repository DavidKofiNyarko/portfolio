import { brand, contactChannels, engagementTypes } from "@/lib/data";

// Fixed (non-random) dot pattern so the visual is identical on server and client render.
const qrPattern = [
  1, 1, 1, 0, 1, 1, 1,
  1, 0, 1, 0, 1, 0, 1,
  1, 1, 1, 0, 1, 1, 1,
  0, 0, 0, 1, 0, 0, 0,
  1, 1, 1, 0, 1, 1, 1,
  1, 0, 1, 0, 1, 0, 0,
  1, 1, 1, 0, 1, 1, 1,
];

export function Contact() {
  return (
    <section id="contact" className="relative flex min-h-screen scroll-mt-4 flex-col border-t border-white/[0.06] bg-ink-950">
      <div className="flex flex-1 items-center justify-center px-6 py-20 sm:px-10 sm:py-24 md:px-20">
        <div className="w-full max-w-4xl">
          <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-2 lg:gap-20">
            {/* Left */}
            <div>
              <div className="eyebrow mb-6 text-accent-400">Let&rsquo;s Build Something Exceptional</div>

              <h2 className="text-[38px] leading-[1.1] font-black tracking-tight text-white sm:text-[44px]">
                Ready to
                <br />
                collaborate?
              </h2>

              <div className="mt-7 mb-7 h-[3px] w-10 bg-brand-600" />

              <p className="mb-10 text-sm leading-[1.8] text-slate-500">
                Whether you&rsquo;re scaling an existing platform, building a new product from the ground
                up, or need a technical architect to lead your engineering team — I&rsquo;m available for
                consulting engagements, fractional technical lead roles, and senior contract positions.
              </p>

              <div className="flex flex-col gap-4">
                {contactChannels.map(({ icon: Icon, label, value, href }) => (
                  <a key={label} href={href} className="group flex items-center gap-3.5">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-blue-500/30 bg-blue-500/[0.15] text-blue-400 transition-colors group-hover:border-blue-400/50">
                      <Icon className="h-4 w-4" aria-hidden />
                    </span>
                    <span>
                      <span className="eyebrow block text-slate-600">{label}</span>
                      <span className="mt-0.5 block text-[13px] font-medium text-white">{value}</span>
                    </span>
                  </a>
                ))}
              </div>
            </div>

            {/* Right */}
            <div>
              <div className="mb-6 rounded-xl bg-white p-8 text-center">
                <div className="mx-auto mb-4 flex h-[140px] w-[140px] items-center justify-center overflow-hidden rounded-lg bg-ink-950">
                  <div className="grid grid-cols-7 gap-[2px] p-3">
                    {qrPattern.map((filled, i) => (
                      <span
                        key={i}
                        className={`h-2 w-2 rounded-[1px] ${filled ? "bg-white" : "bg-ink-950"}`}
                      />
                    ))}
                  </div>
                </div>
                <div className="mb-1 text-[11px] text-slate-500">Scan to visit portfolio</div>
                <div className="font-mono text-[11px] font-semibold text-ink-950">{brand.site}</div>
              </div>

              <div className="rounded-[10px] border border-blue-500/25 bg-blue-500/10 p-6">
                <div className="mb-3 text-[11px] font-semibold tracking-wide text-blue-300">
                  ENGAGEMENT TYPES
                </div>
                <div className="flex flex-col gap-2">
                  {engagementTypes.map((item) => (
                    <div key={item} className="flex gap-2.5 text-xs text-slate-400">
                      <span className="mt-1.5 h-[3px] w-[3px] shrink-0 rounded-full bg-accent-400" aria-hidden />
                      {item}
                    </div>
                  ))}
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-white/[0.08] pt-4">
                  <div>
                    <div className="mb-0.5 text-[10px] text-slate-600">Rate Range</div>
                    <div className="text-lg font-extrabold text-white">
                      $150 – $300<span className="text-xs font-normal text-slate-500">/hr</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="mb-0.5 text-[10px] text-slate-600">Availability</div>
                    <div className="text-[13px] font-bold text-accent-400">Open to Opportunities</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Closing statement */}
          <div className="mt-12 border-t border-white/[0.08] pt-6 text-center">
            <p className="text-sm leading-relaxed text-slate-600 italic">
              &ldquo;I don&rsquo;t just write code — I architect systems, document decisions, and deliver
              software that teams can own and operate with confidence for years.&rdquo;
            </p>
            <div className="mt-2 text-xs font-semibold text-slate-700">
              — David Nyarko, Senior Full-Stack Software Engineer
            </div>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-white/[0.06] px-6 py-4 sm:px-10 md:px-20">
        <div className="page-index text-slate-700">© {brand.year} David Nyarko — All Rights Reserved</div>
        <div className="page-index text-slate-700">20 / 20</div>
      </div>
    </section>
  );
}
