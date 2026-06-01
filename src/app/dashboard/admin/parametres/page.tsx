import { SettingsHub } from "@/components/account/SettingsHub";

export default function AdminParametresPage() {
  return (
    <div className="mx-auto max-w-2xl">
      <SettingsHub mode="admin" backHref="/dashboard/admin" backLabel="Administration" />
    </div>
  );
}
