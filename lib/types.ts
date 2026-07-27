import type { LucideIcon } from "lucide-react";

export interface StackGroup {
  label: string;
  items: string[];
}

export interface HeroStat {
  value: string;
  label: string;
}

export interface Competency {
  icon: LucideIcon;
  title: string;
  items: string[];
}

export interface TechCategoryItem {
  name: string;
  desc: string;
}

export interface TechCategory {
  title: string;
  accent: AccentColor;
  items: TechCategoryItem[];
}

export interface ProcessStep {
  num: string;
  title: string;
  desc: string;
}

export interface Metric {
  value: string;
  label: string;
}

export interface DocItem {
  doc: string;
  desc: string;
}

export interface DetailCard {
  title: string;
  desc: string;
}

export interface RoleAccess {
  role: string;
  perms: string[];
}

export interface DeploymentLayer {
  layer: string;
  tech: string;
  note: string;
}

export type AccentColor =
  | "blue"
  | "violet"
  | "emerald"
  | "amber"
  | "red"
  | "cyan"
  | "sky";

export interface AchievementItem {
  label: string;
  detail: string;
}

export interface AchievementGroup {
  category: string;
  items: AchievementItem[];
}

export interface PlatformCapability {
  platform: string;
  accent: AccentColor;
  features: string[];
}

export interface ContactChannel {
  icon: LucideIcon;
  label: string;
  value: string;
  href: string;
}
