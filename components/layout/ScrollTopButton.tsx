"use client";

import { ArrowUp } from "lucide-react";
import { useEffect, useState } from "react";

export function ScrollTopButton() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > window.innerHeight * 0.6);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!visible) return null;

  return (
    <a
      href="#cover"
      aria-label="Back to top"
      data-print-hide="true"
      className="fixed right-5 bottom-5 z-40 flex h-10 w-10 items-center justify-center rounded-full bg-brand-600 text-white shadow-lg shadow-blue-900/20 transition-transform hover:scale-105 sm:right-8 sm:bottom-8"
    >
      <ArrowUp className="h-4 w-4" aria-hidden />
    </a>
  );
}
