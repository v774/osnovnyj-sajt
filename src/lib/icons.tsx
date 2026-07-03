import {
  Box,
  Compass,
  Lightbulb,
  MonitorSmartphone,
  Package,
  Send,
  Sparkles,
  Wand2,
  type LucideIcon,
} from "lucide-react";
import type { IconName } from "@/data/admin-config";

export const iconMap: Record<IconName, LucideIcon> = {
  sparkles: Sparkles,
  box: Box,
  "monitor-smartphone": MonitorSmartphone,
  send: Send,
  compass: Compass,
  lightbulb: Lightbulb,
  wand2: Wand2,
  package: Package,
};

export function SiteIcon({ name, className }: { name: IconName; className?: string }) {
  const Icon = iconMap[name];
  return <Icon className={className} />;
}
