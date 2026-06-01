"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { Heart, LogOut, Settings, Star } from "lucide-react";
import { AccountMenuGroup, AccountMenuRow } from "@/components/account/AccountMenuRow";
import { UserAvatarDisplay } from "@/components/account/UserAvatarDisplay";
import { Button } from "@/components/ui/button";
import { useTopNotification } from "@/components/ui/top-notification";
import { useAuth } from "@/contexts/auth-context";
import { resendVerificationEmail } from "@/lib/auth";
import { getFavoriteIds } from "@/lib/favorites";

export function ClientAccountHome() {
  const router = useRouter();
  const top = useTopNotification();
  const { user, logout } = useAuth();
  const t = useTranslations("account");
  const tSettings = useTranslations("settings");

  if (!user) return null;

  const favoriteCount = getFavoriteIds().length;

  return (
    <div className="mx-auto max-w-lg space-y-6">
      <h1 className="font-serif text-2xl text-burgundy md:text-3xl">{t("title")}</h1>

      <div className="flex items-center gap-4 rounded-2xl border border-charcoal/10 bg-white p-5">
        <UserAvatarDisplay nom={user.nom} avatarUrl={user.avatarUrl} size="lg" />
        <div className="min-w-0 flex-1">
          <p className="truncate font-serif text-lg text-charcoal">{user.nom}</p>
          <p className="truncate text-sm text-charcoal/55">{user.email}</p>
        </div>
        <Link
          href="/compte/parametres"
          className="shrink-0 text-sm font-medium text-burgundy hover:underline"
        >
          {t("edit")}
        </Link>
      </div>

      {!user.isVerified ? (
        <div className="rounded-2xl border border-gold/30 bg-gold/10 p-5">
          <p className="text-sm font-semibold text-charcoal">{t("emailUnverifiedTitle")}</p>
          <p className="mt-1 text-sm text-charcoal/70">{t("emailUnverifiedBody")}</p>
          <Button
            variant="outline"
            size="sm"
            className="mt-4"
            onClick={async () => {
              try {
                await resendVerificationEmail(user.email);
                top.show({
                  variant: "success",
                  title: tSettings("toast.emailSent"),
                  description: tSettings("toast.checkInbox"),
                });
              } catch {
                top.show({ variant: "error", title: tSettings("toast.sendFailed") });
              }
            }}
          >
            {t("emailResend")}
          </Button>
        </div>
      ) : null}

      <AccountMenuGroup title={t("menu.activity")}>
        <AccountMenuRow
          href="/favoris"
          icon={Heart}
          label={t("menu.favorites")}
          description={
            favoriteCount > 0
              ? t("menu.favoritesCount", { count: favoriteCount })
              : t("menu.favoritesEmpty")
          }
        />
        <AccountMenuRow
          href="/compte/avis"
          icon={Star}
          label={t("menu.reviews")}
          description={t("menu.reviewsDesc")}
        />
      </AccountMenuGroup>

      <AccountMenuGroup title={t("menu.account")}>
        <AccountMenuRow
          href="/compte/parametres"
          icon={Settings}
          label={t("menu.settings")}
          description={t("menu.settingsDesc")}
        />
        <AccountMenuRow
          icon={LogOut}
          label={t("menu.logout")}
          danger
          onClick={() => {
            logout();
            router.push("/login");
          }}
        />
      </AccountMenuGroup>
    </div>
  );
}
