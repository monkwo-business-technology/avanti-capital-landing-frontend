import {
  Banknote,
  Briefcase,
  ClipboardCheck,
  Eye,
  FileCheck,
  HandCoins,
  Headset,
  Lightbulb,
  LineChart,
  MessageCircle,
  Rocket,
  Scale,
  Search,
  ShieldCheck,
  Sparkles,
  Target,
  Users,
  type LucideIcon,
} from "lucide-react";

import type { IconName } from "@/content/site";

const icons: Record<IconName, LucideIcon> = {
  handCoins: HandCoins,
  rocket: Rocket,
  lineChart: LineChart,
  briefcase: Briefcase,
  users: Users,
  eye: Eye,
  lightbulb: Lightbulb,
  shieldCheck: ShieldCheck,
  sparkles: Sparkles,
  headset: Headset,
  search: Search,
  scale: Scale,
  fileCheck: FileCheck,
  messageCircle: MessageCircle,
  clipboardCheck: ClipboardCheck,
  banknote: Banknote,
  target: Target,
};

/** Decorative content icon by name (names are referenced from the content file). */
export function ContentIcon({ name, className = "size-6" }: { name: IconName; className?: string }) {
  const Icon = icons[name];
  return <Icon aria-hidden="true" className={className} />;
}
