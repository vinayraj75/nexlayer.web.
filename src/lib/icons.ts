import {
  Binary,
  BookOpen,
  Boxes,
  Brain,
  Building2,
  Cloud,
  Compass,
  Cpu,
  Database,
  GraduationCap,
  Globe,
  Handshake,
  HeartPulse,
  Landmark,
  Layers,
  Lightbulb,
  Network,
  PenTool,
  Rocket,
  ShieldCheck,
  ShoppingBag,
  Smartphone,
  Sparkles,
  Target,
  Truck,
  Users,
  Webhook,
  Workflow,
  CodeXml,
  Gauge,
  Puzzle,
  type LucideIcon,
} from "lucide-react";

/**
 * Central icon registry. Data files reference icons by name so they
 * stay plain, editable objects (no JSX in data).
 */
export const iconMap = {
  Binary,
  BookOpen,
  Boxes,
  Brain,
  Building2,
  Cloud,
  Compass,
  Cpu,
  Database,
  GraduationCap,
  Globe,
  Handshake,
  HeartPulse,
  Landmark,
  Layers,
  Lightbulb,
  Network,
  PenTool,
  Rocket,
  ShieldCheck,
  ShoppingBag,
  Smartphone,
  Sparkles,
  Target,
  Truck,
  Users,
  Webhook,
  Workflow,
  CodeXml,
  Gauge,
  Puzzle,
} satisfies Record<string, LucideIcon>;

export type IconName = keyof typeof iconMap;

export function getIcon(name: IconName): LucideIcon {
  return iconMap[name];
}
