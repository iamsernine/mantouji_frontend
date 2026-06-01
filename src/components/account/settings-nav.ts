import type { LucideIcon } from "lucide-react";
import { Globe, KeyRound, Mail, Trash2, User, UserCircle } from "lucide-react";

export type SettingsSectionId =
  | "language"
  | "avatar"
  | "name"
  | "email"
  | "password"
  | "delete-account";

export type SettingsNavItem = {
  id: SettingsSectionId;
  label: string;
  icon: LucideIcon;
};

/** Client personal account (photo, name, etc.) */
export const settingsNavItems: SettingsNavItem[] = [
  { id: "language", label: "Langue", icon: Globe },
  { id: "avatar", label: "Photo de profil", icon: UserCircle },
  { id: "name", label: "Nom complet", icon: User },
  { id: "email", label: "Email", icon: Mail },
  { id: "password", label: "Mot de passe", icon: KeyRound },
  { id: "delete-account", label: "Supprimer le compte", icon: Trash2 },
];

/** Coop manager login — not shown on the public vitrine */
export const coopLoginSettingsNavItems: SettingsNavItem[] = [
  { id: "language", label: "Langue", icon: Globe },
  { id: "name", label: "Nom du contact", icon: User },
  { id: "email", label: "Email de connexion", icon: Mail },
  { id: "password", label: "Mot de passe", icon: KeyRound },
  { id: "delete-account", label: "Supprimer le compte", icon: Trash2 },
];

/** Platform admin account */
export const adminSettingsNavItems: SettingsNavItem[] = [
  { id: "language", label: "Langue", icon: Globe },
  { id: "avatar", label: "Photo de profil", icon: UserCircle },
  { id: "name", label: "Nom", icon: User },
  { id: "email", label: "Email", icon: Mail },
  { id: "password", label: "Mot de passe", icon: KeyRound },
];

export type SettingsMode = "client" | "cooperative" | "admin";

export function getSettingsNavItems(mode: SettingsMode) {
  if (mode === "cooperative") return coopLoginSettingsNavItems;
  if (mode === "admin") return adminSettingsNavItems;
  return settingsNavItems;
}

export function settingsSectionTitle(
  id: SettingsSectionId,
  mode: SettingsMode = "client"
): string {
  const items = getSettingsNavItems(mode);
  return items.find((i) => i.id === id)?.label ?? "Paramètres";
}
