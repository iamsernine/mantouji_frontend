"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { LogOut } from "lucide-react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/contexts/auth-context";

type DashboardSidebarFooterProps = {
  accountHref: string;
  accountLabel: string;
};

export function DashboardSidebarFooter({
  accountHref,
  accountLabel,
}: DashboardSidebarFooterProps) {
  const router = useRouter();
  const { logout } = useAuth();
  const t = useTranslations("coop.footer");

  const handleLogout = () => {
    logout();
    router.push("/login");
  };

  return (
    <div className="space-y-3 border-t border-charcoal/10 px-5 py-4">
      <Link
        href={accountHref}
        className="block text-sm text-charcoal/75 underline-offset-2 hover:text-burgundy hover:underline"
      >
        {accountLabel}
      </Link>
      <Link
        href="/"
        className="block text-sm text-charcoal/60 underline-offset-2 hover:text-burgundy hover:underline"
      >
        {t("public")}
      </Link>
      <Button
        type="button"
        variant="outline"
        size="sm"
        className="w-full border-charcoal/15 text-charcoal hover:bg-sand/80"
        onClick={handleLogout}
      >
        <LogOut className="mr-2 h-4 w-4" />
        {t("logout")}
      </Button>
    </div>
  );
}
