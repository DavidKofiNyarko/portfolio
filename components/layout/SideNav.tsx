"use client";

import { useEffect, useState } from "react";

import { sections } from "@/lib/sections";

export function SideNav() {
  const [activeId, setActiveId] = useState(sections[0]?.id);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { threshold: 0.3, rootMargin: "-10% 0px -10% 0px" },
    );

    sections.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <nav
      aria-label="Section navigation"
      data-print-hide="true"
      className="fixed top-1/2 left-4 z-40 hidden -translate-y-1/2 flex-col gap-2 lg:flex xl:left-6"
    >
      {sections.map(({ id, label }) => {
        const isActive = activeId === id;
        return (
          <a
            key={id}
            href={`#${id}`}
            title={label}
            aria-label={label}
            aria-current={isActive ? "true" : undefined}
            className={`h-1.5 rounded-full transition-all duration-300 ease-out ${
              isActive ? "w-7 bg-brand-600" : "w-1.5 bg-slate-300 hover:bg-slate-400"
            }`}
          />
        );
      })}
    </nav>
  );
}
