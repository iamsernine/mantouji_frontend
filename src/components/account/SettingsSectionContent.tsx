"use client";

import { useTranslations } from "next-intl";
import { ImagePlus, Trash2 } from "lucide-react";
import type { SettingsMode, SettingsSectionId } from "@/components/account/settings-nav";
import type { SettingsAccountState } from "@/components/account/use-settings-account";
import { useSettingsSectionLabel } from "@/components/account/use-settings-labels";
import { LanguageSettingsSection } from "@/components/settings/LanguageSettingsSection";
import { UserAvatarDisplay } from "@/components/account/UserAvatarDisplay";
import { DashboardSection } from "@/components/dashboard/DashboardSection";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const ACCEPT = "image/jpeg,image/png,image/webp";

export function SettingsSectionContent({
  section,
  s,
  bare,
  mode = "client",
}: {
  section: SettingsSectionId;
  s: SettingsAccountState;
  bare?: boolean;
  mode?: SettingsMode;
}) {
  const t = useTranslations("settings");
  const tCommon = useTranslations("common");
  const sectionLabel = useSettingsSectionLabel(section, mode);

  if (section === "avatar" && mode === "cooperative") return null;

  const wrap = (title: string, description: string | undefined, children: React.ReactNode) =>
    bare ? (
      children
    ) : (
      <DashboardSection title={title} description={description}>
        {children}
      </DashboardSection>
    );

  switch (section) {
    case "language":
      return wrap(sectionLabel, undefined, <LanguageSettingsSection />);

    case "avatar":
      return wrap(
        t("avatar.title"),
        t("avatar.description"),
        <div className="flex flex-wrap items-center gap-6">
          <UserAvatarDisplay nom={s.displayNom} avatarUrl={s.avatarUrl} size="lg" />
          <div className="flex flex-wrap gap-2">
            <label className="cursor-pointer">
              <Button type="button" variant="outline" size="sm" disabled={s.uploadingAvatar} asChild>
                <span>
                  <ImagePlus className="mr-2 inline h-4 w-4" />
                  {s.uploadingAvatar ? t("avatar.uploading") : t("avatar.modify")}
                </span>
              </Button>
              <input
                type="file"
                accept={ACCEPT}
                className="sr-only"
                onChange={(e) => {
                  void s.handleAvatarUpload(e.target.files?.[0]);
                  e.target.value = "";
                }}
              />
            </label>
            {s.avatarUrl ? (
              <Button
                type="button"
                variant="ghost"
                size="sm"
                disabled={s.uploadingAvatar}
                onClick={() => void s.handleRemoveAvatar()}
              >
                <Trash2 className="mr-2 inline h-4 w-4" />
                {t("avatar.remove")}
              </Button>
            ) : null}
          </div>
        </div>
      );

    case "name":
      return wrap(
        mode === "cooperative"
          ? t("contactName")
          : mode === "admin"
            ? t("name")
            : t("fullName"),
        mode === "cooperative"
          ? t("nameSection.descCoop")
          : mode === "admin"
            ? t("nameSection.descAdmin")
            : undefined,
        <form onSubmit={(e) => void s.handleSaveName(e)} className="max-w-md space-y-4">
          <Input value={s.nom} onChange={(e) => s.setNom(e.target.value)} required maxLength={100} />
          <Button type="submit" disabled={s.busy}>
            {s.busy ? tCommon("saving") : tCommon("save")}
          </Button>
        </form>
      );

    case "email":
      return wrap(
        mode === "cooperative" ? t("loginEmail") : t("email"),
        mode === "admin" ? t("emailSection.descAdmin") : t("emailSection.descClient"),
        <>
          <p className="font-mono text-sm text-charcoal">{s.displayEmail}</p>
          {s.stored && !s.stored.isVerified ? (
            <div className="mt-6 rounded-2xl border border-gold/30 bg-gold/10 p-4">
              <p className="text-sm font-medium text-charcoal">{t("emailSection.unverified")}</p>
              <Button variant="outline" size="sm" className="mt-3" onClick={() => void s.resendVerification()}>
                {t("emailSection.resend")}
              </Button>
            </div>
          ) : null}
        </>
      );

    case "password":
      return wrap(
        t("password"),
        undefined,
        <form onSubmit={(e) => void s.handleChangePassword(e)} className="max-w-md space-y-4">
          <Input
            type="password"
            placeholder={t("passwordSection.current")}
            autoComplete="current-password"
            value={s.currentPassword}
            onChange={(e) => s.setCurrentPassword(e.target.value)}
            required
          />
          <Input
            type="password"
            placeholder={t("passwordSection.new")}
            autoComplete="new-password"
            value={s.newPassword}
            onChange={(e) => s.setNewPassword(e.target.value)}
            required
            minLength={8}
          />
          <Input
            type="password"
            placeholder={t("passwordSection.confirm")}
            autoComplete="new-password"
            value={s.confirmPassword}
            onChange={(e) => s.setConfirmPassword(e.target.value)}
            required
            minLength={8}
          />
          <Button type="submit" variant="outline" disabled={s.busy}>
            {s.busy ? t("passwordSection.updating") : t("passwordSection.update")}
          </Button>
        </form>
      );

    case "delete-account":
      return wrap(
        t("deleteAccount"),
        t("deleteSection.description"),
        <form onSubmit={(e) => void s.handleDeleteAccount(e)} className="max-w-md space-y-4">
          <Input
            type="password"
            value={s.deletePassword}
            onChange={(e) => s.setDeletePassword(e.target.value)}
            required
            placeholder={t("deleteSection.confirmPlaceholder")}
            autoComplete="current-password"
          />
          <Button
            type="submit"
            variant="outline"
            className="border-burgundy/40 text-burgundy hover:bg-burgundy/5"
            disabled={s.busy || s.role === "ADMIN"}
          >
            {s.role === "ADMIN" ? t("deleteSection.adminBlocked") : t("deleteSection.submit")}
          </Button>
        </form>
      );

    default:
      return null;
  }
}
