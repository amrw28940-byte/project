import { Clapperboard, CodeXml, LayoutTemplate, MousePointerClick, ShoppingBag, TrendingUp } from "lucide-react";
import type { ServiceKey } from "@/lib/nav";

const ICONS = {
  nextjs: CodeXml,
  seo: TrendingUp,
  shopify: ShoppingBag,
  wordpress: LayoutTemplate,
  landing: MousePointerClick,
  ai: Clapperboard,
} satisfies Record<ServiceKey, unknown>;

export function ServiceIcon({ k, className }: { k: ServiceKey; className?: string }) {
  const Icon = ICONS[k];
  return <Icon aria-hidden className={className} strokeWidth={1.75} />;
}
