import { brand, heroStackGroups, heroStats } from "@/lib/data";

export function Cover() {
  return (
    <section
      id="cover"
      className="flex min-h-screen scroll-mt-4 flex-col bg-ink-950"
    >
      {/* Top bar */}
      <div className="flex items-center justify-between border-b border-white/[0.08] px-6 py-5 sm:px-10 md:px-20">
        <div className="eyebrow text-accent-400">Technical Portfolio · {brand.year}</div>
        <div className="page-index hidden text-slate-600 sm:block">Confidential</div>
      </div>

      {/* Main content */}
      <div className="mx-auto grid w-full max-w-4xl flex-1 grid-cols-1 items-center gap-12 px-6 py-16 sm:px-10 md:grid-cols-2 md:px-20 md:py-0">
        {/* Left */}
        <div>
          <div className="eyebrow mb-6 text-accent-400">{brand.title}</div>

          <h1 className="text-5xl leading-[1.05] font-black tracking-tight text-white sm:text-6xl">
            David
            <br />
            Nyarko
          </h1>

          <div className="my-6 h-1 w-12 bg-brand-600" />

          <p className="max-w-xs text-[13px] leading-relaxed text-slate-400">{brand.tagline}</p>

          <div className="mt-9 flex flex-col gap-1.5">
            {brand.secondaryTitles.map((t) => (
              <div key={t} className="flex items-center gap-2.5 text-xs font-medium text-slate-500">
                <span className="h-px w-4 bg-brand-600" aria-hidden />
                {t}
              </div>
            ))}
          </div>
        </div>

        {/* Right — tech stack card */}
        <div className="rounded-xl border border-white/[0.08] bg-white/[0.03] p-7">
          <div className="eyebrow mb-6 text-slate-600">Core Technology Stack</div>

          {heroStackGroups.map(({ label, items }) => (
            <div key={label} className="mb-5">
              <div className="page-index mb-2 text-slate-600">{label.toUpperCase()}</div>
              <div className="flex flex-wrap gap-1.5">
                {items.map((item) => (
                  <span
                    key={item}
                    className="rounded border border-blue-500/30 bg-blue-500/[0.15] px-2.5 py-1 text-[11px] font-medium text-blue-300"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}

          <div className="mt-6 grid grid-cols-2 gap-4 border-t border-white/[0.08] pt-5">
            {heroStats.map(({ value, label }) => (
              <div key={label}>
                <div className="text-[22px] font-extrabold tracking-tight text-brand-600">{value}</div>
                <div className="mt-0.5 text-[10px] font-medium text-slate-500">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="mx-auto flex w-full max-w-4xl items-center justify-between border-t border-white/[0.06] px-6 py-5 sm:px-10 md:px-20">
        <div className="hidden gap-6 sm:flex">
          {[brand.site, brand.github, brand.linkedin].map((link) => (
            <div key={link} className="page-index text-slate-600">
              {link}
            </div>
          ))}
        </div>
        <div className="page-index text-slate-700 sm:hidden">{brand.site}</div>
        <div className="page-index text-slate-800">01 / 20</div>
      </div>
    </section>
  );
}
