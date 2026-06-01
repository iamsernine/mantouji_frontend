"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { useTranslations } from "next-intl";
import { StatusBadge } from "@/components/dashboard/StatusBadge";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { getOnssaFiliereName } from "@/data/onssa-filieres";
import { useFormat } from "@/lib/i18n/use-format";
import { getOnssaFiliereFromDb } from "@/lib/onssa-db-storage";
import { loadOnssaDemands } from "@/lib/onssa-accreditation-storage";
import type { OnssaAccreditationDemand } from "@/types/onssa";

type StatusFilter = "all" | "approved" | "rejected";

export function OnssaDemandJournal() {
  const t = useTranslations("admin.onssa");
  const tData = useTranslations("data");
  const tCommon = useTranslations("common");
  const { formatDateTime } = useFormat();
  const [demands, setDemands] = useState<OnssaAccreditationDemand[]>([]);
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
  const [filiereFilter, setFiliereFilter] = useState("");
  const [search, setSearch] = useState("");

  const refresh = useCallback(() => {
    setDemands(
      loadOnssaDemands().sort(
        (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      )
    );
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const filiereOptions = useMemo(() => {
    const ids = [...new Set(demands.map((d) => d.filiereId))];
    return ids.map((id) => ({
      id,
      nom: getOnssaFiliereFromDb(id)?.nom ?? getOnssaFiliereName(id, tData),
    }));
  }, [demands, tData]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return demands.filter((d) => {
      if (statusFilter !== "all" && d.status !== statusFilter) return false;
      if (filiereFilter && d.filiereId !== filiereFilter) return false;
      if (!q) return true;
      const filiereNom =
        getOnssaFiliereFromDb(d.filiereId)?.nom?.toLowerCase() ??
        getOnssaFiliereName(d.filiereId, tData).toLowerCase();
      return (
        d.coopName.toLowerCase().includes(q) ||
        d.coopId.toLowerCase().includes(q) ||
        d.filiereId.toLowerCase().includes(q) ||
        filiereNom.includes(q)
      );
    });
  }, [demands, statusFilter, filiereFilter, search, tData]);

  const entrySuffix =
    filtered.length === 1 ? t("journalEntryOne") : t("journalEntryMany");

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 gap-3 border border-charcoal/10 bg-white p-3 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <label className="mb-1 block text-xs font-medium uppercase tracking-wide text-charcoal/55">
            {t("journalSearch")}
          </label>
          <Input
            placeholder={t("journalSearchPlaceholder")}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div>
          <label className="mb-1 block text-xs font-medium uppercase tracking-wide text-charcoal/55">
            {t("journalStatus")}
          </label>
          <select
            className="flex h-11 w-full border border-charcoal/15 bg-white px-3 text-sm"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as StatusFilter)}
          >
            <option value="all">{t("journalStatusAll")}</option>
            <option value="approved">{t("journalStatusApproved")}</option>
            <option value="rejected">{t("journalStatusRejected")}</option>
          </select>
        </div>
        <div>
          <label className="mb-1 block text-xs font-medium uppercase tracking-wide text-charcoal/55">
            {t("journalFiliere")}
          </label>
          <select
            className="flex h-11 w-full border border-charcoal/15 bg-white px-3 text-sm"
            value={filiereFilter}
            onChange={(e) => setFiliereFilter(e.target.value)}
          >
            <option value="">{tCommon("allFemale")}</option>
            {filiereOptions.map((f) => (
              <option key={f.id} value={f.id}>
                {f.nom}
              </option>
            ))}
          </select>
        </div>
        <div className="flex items-end">
          <p className="text-sm text-charcoal/60">
            {t("journalEntries", {
              filtered: filtered.length,
              total: demands.length,
              suffix: entrySuffix,
            })}
          </p>
        </div>
      </div>

      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>{t("journalDate")}</TableHead>
            <TableHead>{t("journalCoop")}</TableHead>
            <TableHead>{t("journalFiliere")}</TableHead>
            <TableHead>{t("journalInBase")}</TableHead>
            <TableHead>{t("journalStatus")}</TableHead>
            <TableHead className="hidden md:table-cell">{t("journalReason")}</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {filtered.length === 0 ? (
            <TableRow>
              <TableCell colSpan={6} className="py-8 text-center text-charcoal/50">
                {t("journalEmptyFilter")}
              </TableCell>
            </TableRow>
          ) : (
            filtered.map((d) => (
              <TableRow key={d.id}>
                <TableCell className="whitespace-nowrap text-charcoal/70">
                  {formatDateTime(d.createdAt, { dateStyle: "short", timeStyle: "short" })}
                </TableCell>
                <TableCell>
                  <p className="font-medium">{d.coopName}</p>
                  <p className="text-xs text-charcoal/45">{d.coopId}</p>
                </TableCell>
                <TableCell>
                  {getOnssaFiliereFromDb(d.filiereId)?.nom ??
                    getOnssaFiliereName(d.filiereId, tData)}
                </TableCell>
                <TableCell className="text-sm">
                  {d.inOnssaDatabase ? (
                    <span className="text-sage">{t("journalYes")}</span>
                  ) : (
                    <span className="text-burgundy">{t("journalNo")}</span>
                  )}
                </TableCell>
                <TableCell>
                  <StatusBadge status={d.status} />
                </TableCell>
                <TableCell className="hidden max-w-xs truncate md:table-cell text-charcoal/65">
                  {d.rejectionReason ?? "—"}
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </div>
  );
}
