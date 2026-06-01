"use client";

import { useMemo } from "react";
import { useTranslations } from "next-intl";
import { DashboardMobileHeader } from "@/components/dashboard/DashboardMobileHeader";
import type { AnimatedMobileMenuLink } from "@/components/layout/AnimatedMobileMenu";
import { usePathname } from "next/navigation";

export function OnssaBureauMobileChrome() {
  const pathname = usePathname();
  const t = useTranslations("onssa.bureau");

  const menuLinks: AnimatedMobileMenuLink[] = useMemo(
    () => [
      { href: "/dashboard/onssa", label: t("mobileJournal") },
      { href: "/dashboard/admin/onssa", label: t("mobileManage") },
      { href: "/dashboard/admin", label: t("mobileAdmin") },
    ],
    [t]
  );

  return (
    <div className="lg:hidden">
      <DashboardMobileHeader
        homeHref="/dashboard/onssa"
        centerMode="context"
        eyebrow={t("eyebrow")}
        title={t("mobileTitle")}
        menuLinks={menuLinks}
        rightLink={{ href: "/dashboard/admin", label: t("mobileAdmin") }}
      />
      {pathname === "/dashboard/onssa" && (
        <div className="border-b border-olive/20 bg-olive/10 px-4 py-3">
          <p className="text-[10px] font-medium uppercase tracking-widest text-olive">
            {t("mobileRead")}
          </p>
        </div>
      )}
    </div>
  );
}
