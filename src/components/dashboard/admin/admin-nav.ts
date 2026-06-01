"use client";

import {
  BarChart3,
  ClipboardList,
  Database,
  History,
  LayoutDashboard,
  Settings,
  type LucideIcon,
} from "lucide-react";
import { useTranslations } from "next-intl";

export type AdminNavItem = {
  href: string;
  label: string;
  icon: LucideIcon;
  shortLabel?: string;
  badgeKey?: "inscriptions";
};

/** @deprecated Use `useAdminNavItems()` instead. */
export const adminNavItems: AdminNavItem[] = [];

export function useAdminNavItems(): AdminNavItem[] {
  const t = useTranslations("admin.nav");

  return [
    {
      href: "/dashboard/admin",
      label: t("overview"),
      shortLabel: t("overviewShort"),
      icon: LayoutDashboard,
    },
    {
      href: "/dashboard/admin/inscriptions",
      label: t("registrations"),
      shortLabel: t("registrationsShort"),
      icon: ClipboardList,
      badgeKey: "inscriptions",
    },
    {
      href: "/dashboard/admin/historique",
      label: t("history"),
      shortLabel: t("historyShort"),
      icon: History,
    },
    {
      href: "/dashboard/admin/onssa",
      label: t("onssa"),
      shortLabel: t("onssaShort"),
      icon: Database,
    },
    {
      href: "/dashboard/admin/analytique",
      label: t("analytics"),
      shortLabel: t("analyticsShort"),
      icon: BarChart3,
    },
    {
      href: "/dashboard/admin/parametres",
      label: t("account"),
      shortLabel: t("accountShort"),
      icon: Settings,
    },
  ];
}
