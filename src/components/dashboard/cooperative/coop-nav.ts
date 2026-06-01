"use client";

import {
  Award,
  BarChart3,
  Bell,
  LayoutDashboard,
  MessageSquare,
  Package,
  Settings,
  Store,
  UserCircle,
  type LucideIcon,
} from "lucide-react";
import { useTranslations } from "next-intl";

export type CoopNavItem = {
  href: string;
  label: string;
  icon: LucideIcon;
  shortLabel?: string;
  badgeKey?: "notifications";
};

/** @deprecated Use `useCoopNavItems()` instead. */
export const coopNavItems: CoopNavItem[] = [];

export function useCoopNavItems(): CoopNavItem[] {
  const t = useTranslations("coop.nav");

  return [
    {
      href: "/dashboard/cooperative",
      label: t("overview"),
      shortLabel: t("overviewShort"),
      icon: LayoutDashboard,
    },
    {
      href: "/dashboard/cooperative/produits",
      label: t("products"),
      shortLabel: t("productsShort"),
      icon: Package,
    },
    {
      href: "/dashboard/cooperative/profil",
      label: t("profile"),
      shortLabel: t("profileShort"),
      icon: UserCircle,
    },
    {
      href: "/dashboard/cooperative/parametres",
      label: t("account"),
      shortLabel: t("accountShort"),
      icon: Settings,
    },
    {
      href: "/dashboard/cooperative/onssa",
      label: t("onssa"),
      shortLabel: t("onssaShort"),
      icon: Award,
    },
    {
      href: "/dashboard/cooperative/notifications",
      label: t("notifications"),
      shortLabel: t("notificationsShort"),
      icon: Bell,
      badgeKey: "notifications",
    },
    {
      href: "/dashboard/cooperative/analytique",
      label: t("analytics"),
      shortLabel: t("analyticsShort"),
      icon: BarChart3,
    },
    {
      href: "/dashboard/cooperative/avis",
      label: t("reviews"),
      shortLabel: t("reviewsShort"),
      icon: MessageSquare,
    },
  ];
}

/** Public storefront path for the logged-in cooperative (API profile UUID). */
export function coopStorefrontHref(coopProfileId: string): string | null {
  if (!coopProfileId.trim()) return null;
  return `/cooperatives/${coopProfileId}`;
}

export function useCoopStorefrontNavItem(): Pick<CoopNavItem, "label" | "icon"> {
  const t = useTranslations("coop.nav");
  return {
    label: t("storefront"),
    icon: Store,
  };
}

/** @deprecated Use `useCoopStorefrontNavItem()` instead. */
export const coopStorefrontNavItem: Omit<CoopNavItem, "href"> = {
  label: "",
  icon: Store,
};
