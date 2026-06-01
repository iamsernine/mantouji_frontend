"use client";

import { useTranslations } from "next-intl";
import { Badge } from "@/components/ui/badge";

type Status = "approved" | "pending" | "rejected" | "reported";

const variants: Record<Status, "olive" | "gold" | "default" | "outline"> = {
  approved: "olive",
  pending: "gold",
  rejected: "default",
  reported: "outline",
};

export function StatusBadge({ status }: { status: Status }) {
  const t = useTranslations("onssa.statusBadge");
  return <Badge variant={variants[status]}>{t(status)}</Badge>;
}
