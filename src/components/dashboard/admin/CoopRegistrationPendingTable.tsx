"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { RegistrationReviewSheet } from "@/components/dashboard/admin/RegistrationReviewSheet";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { adminListPendingCoopRequests } from "@/lib/api";
import type { CoopRegistrationRequest } from "@/types/coop-registration";

type PendingReq = {
  id: string;
  nomCooperative: string;
  contactEmail: string;
};

export function CoopRegistrationPendingTable() {
  const t = useTranslations("admin");
  const [items, setItems] = useState<PendingReq[]>([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState<{ id: string } | null>(null);
  const [sheetOpen, setSheetOpen] = useState(false);

  const refresh = async () => {
    setLoading(true);
    try {
      const res = await adminListPendingCoopRequests();
      setItems(
        (res.data ?? []).map((r: CoopRegistrationRequest) => ({
          id: String(r.id),
          nomCooperative: r.nomCooperative,
          contactEmail: r.contactEmail,
        }))
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void refresh();
  }, []);

  if (loading) {
    return <p className="text-sm text-charcoal/60">{t("registrations.loading")}</p>;
  }

  if (!items.length) {
    return <p className="text-sm text-charcoal/60">{t("registrations.empty")}</p>;
  }

  return (
    <>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>{t("overview.tableCoop")}</TableHead>
            <TableHead>{t("registrationsTable.email")}</TableHead>
            <TableHead className="text-right">{t("registrationsTable.action")}</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {items.map((r) => (
            <TableRow key={r.id}>
              <TableCell className="font-medium">{r.nomCooperative}</TableCell>
              <TableCell className="text-sm text-charcoal/70">{r.contactEmail}</TableCell>
              <TableCell className="text-right">
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => {
                    setSelected({ id: r.id });
                    setSheetOpen(true);
                  }}
                >
                  {t("registrations.examine")}
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      <RegistrationReviewSheet
        requestId={selected?.id ?? null}
        open={sheetOpen}
        onOpenChange={setSheetOpen}
        onReviewed={refresh}
      />
    </>
  );
}
