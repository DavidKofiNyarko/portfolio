interface PageIndexProps {
  current: string;
  tone?: "light" | "dark";
}

export function PageIndex({ current, tone = "dark" }: PageIndexProps) {
  return (
    <div
      className={`page-index absolute right-6 bottom-6 hidden sm:right-16 sm:bottom-10 md:block ${
        tone === "light" ? "text-slate-700" : "text-slate-300"
      }`}
    >
      {current} / 20
    </div>
  );
}
