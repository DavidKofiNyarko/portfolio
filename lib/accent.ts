import type { AccentColor } from "./types";

interface AccentTokens {
  text: string;
  bg: string;
  border: string;
  solidBg: string;
  dot: string;
}

export const accentTokens: Record<AccentColor, AccentTokens> = {
  blue: {
    text: "text-blue-700",
    bg: "bg-blue-50",
    border: "border-blue-200",
    solidBg: "bg-blue-600",
    dot: "bg-blue-500",
  },
  violet: {
    text: "text-violet-700",
    bg: "bg-violet-50",
    border: "border-violet-200",
    solidBg: "bg-violet-600",
    dot: "bg-violet-500",
  },
  emerald: {
    text: "text-emerald-700",
    bg: "bg-emerald-50",
    border: "border-emerald-200",
    solidBg: "bg-emerald-600",
    dot: "bg-emerald-500",
  },
  amber: {
    text: "text-amber-700",
    bg: "bg-amber-50",
    border: "border-amber-200",
    solidBg: "bg-amber-600",
    dot: "bg-amber-500",
  },
  red: {
    text: "text-red-700",
    bg: "bg-red-50",
    border: "border-red-200",
    solidBg: "bg-red-600",
    dot: "bg-red-500",
  },
  cyan: {
    text: "text-cyan-700",
    bg: "bg-cyan-50",
    border: "border-cyan-200",
    solidBg: "bg-cyan-600",
    dot: "bg-cyan-500",
  },
  sky: {
    text: "text-sky-700",
    bg: "bg-sky-50",
    border: "border-sky-200",
    solidBg: "bg-sky-600",
    dot: "bg-sky-500",
  },
};
