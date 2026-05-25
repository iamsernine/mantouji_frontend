import {
  Award,
  BarChart3,
  Bell,
  LayoutDashboard,
  MessageSquare,
  Package,
  Store,
  type LucideIcon,
} from "lucide-react";

export type CoopNavItem = {
  href: string;
  label: string;
  icon: LucideIcon;
  shortLabel?: string;
  badgeKey?: "notifications";
};

export const coopNavItems: CoopNavItem[] = [
  {
    href: "/dashboard/cooperative",
    label: "Vue d'ensemble",
    shortLabel: "Accueil",
    icon: LayoutDashboard,
  },
  {
    href: "/dashboard/cooperative/produits",
    label: "Mes produits",
    shortLabel: "Produits",
    icon: Package,
  },
  {
    href: "/dashboard/cooperative/onssa",
    label: "ONSSA — Filières",
    shortLabel: "ONSSA",
    icon: Award,
  },
  {
    href: "/dashboard/cooperative/notifications",
    label: "Notifications",
    shortLabel: "Alertes",
    icon: Bell,
    badgeKey: "notifications",
  },
  {
    href: "/dashboard/cooperative/analytique",
    label: "Analytique",
    shortLabel: "Stats",
    icon: BarChart3,
  },
  {
    href: "/dashboard/cooperative/avis",
    label: "Avis clients",
    shortLabel: "Avis",
    icon: MessageSquare,
  },
];

export const coopSecondaryNav: CoopNavItem[] = [
  {
    href: "/cooperatives/coop1",
    label: "Voir ma vitrine",
    icon: Store,
  },
];
