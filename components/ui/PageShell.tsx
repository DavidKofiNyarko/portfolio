import type { ReactNode } from "react";

interface PageShellProps {
  id: string;
  background?: "white" | "muted" | "navy";
  borderTop?: boolean;
  wide?: boolean;
  className?: string;
  children: ReactNode;
}

const backgroundClasses: Record<NonNullable<PageShellProps["background"]>, string> = {
  white: "bg-white",
  muted: "bg-slate-50",
  navy: "bg-ink-950",
};

export function PageShell({
  id,
  background = "white",
  borderTop = true,
  wide = false,
  className = "",
  children,
}: PageShellProps) {
  return (
    <section
      id={id}
      className={`relative scroll-mt-4 ${backgroundClasses[background]} ${
        borderTop ? (background === "navy" ? "border-t border-white/5" : "border-t border-slate-200") : ""
      }`}
    >
      <div
        className={`mx-auto px-6 py-20 sm:px-10 sm:py-24 md:px-16 lg:px-20 ${
          wide ? "max-w-6xl" : "max-w-5xl"
        } ${className}`}
      >
        {children}
      </div>
    </section>
  );
}
