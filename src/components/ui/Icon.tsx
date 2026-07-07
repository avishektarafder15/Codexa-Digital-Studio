import {
  Palette, Code2, MousePointerClick, Building2, UserRound, ShoppingBag,
  RefreshCw, Gauge, Search, Map, LayoutTemplate, Bug, Rocket, HeartPulse,
  TrendingUp, Award, Zap, Eye, type LucideIcon,
} from "lucide-react";

const map: Record<string, LucideIcon> = {
  Palette, Code2, MousePointerClick, Building2, UserRound, ShoppingBag,
  RefreshCw, Gauge, Search, Map, LayoutTemplate, Bug, Rocket, HeartPulse,
  TrendingUp, Award, Zap, Eye,
};

/** Renders a Lucide icon by string name from the content model. */
export function Icon({ name, className }: { name: string; className?: string }) {
  const Cmp = map[name] ?? Palette;
  return <Cmp className={className} />;
}
