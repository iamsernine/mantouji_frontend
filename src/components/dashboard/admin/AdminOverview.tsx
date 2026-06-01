"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { Building2, ClipboardList, Users, BarChart3 } from "lucide-react";
import { StatCard } from "@/components/dashboard/StatCard";
import { DashboardSection } from "@/components/dashboard/DashboardSection";
import { StatusBadge } from "@/components/dashboard/StatusBadge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { approveCooperative, listAdminUsers, listPendingCooperatives } from "@/lib/api";
import type { Cooperative } from "@/types/cooperative";

export function AdminOverview() {
  const t = useTranslations("admin");
  const [pendingCoops, setPendingCoops] = useState<Cooperative[]>([]);
  const [userTotal, setUserTotal] = useState(0);
  const [loading, setLoading] = useState(true);

  const refresh = async () => {
    setLoading(true);
    try {
      const [pendingRes, usersRes] = await Promise.all([
        listPendingCooperatives(),
        listAdminUsers(1, 1),
      ]);
      setPendingCoops(pendingRes.data);
      setUserTotal(usersRes.data.total);
    } catch {
      setPendingCoops([]);
      setUserTotal(0);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void refresh();
  }, []);

  const handleApprove = async (id: string) => {
    await approveCooperative(id);
    await refresh();
  };

  return (
    <div className="space-y-8">
      <div>
        <p className="text-sm font-medium uppercase tracking-widest text-burgundy">
          {t("shell.eyebrow")}
        </p>
        <h1 className="font-serif text-2xl font-bold text-charcoal sm:text-3xl">
          {t("overview.dashboardTitle")}
        </h1>
      </div>

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
        <StatCard
          title={t("overview.statsRequests")}
          value={loading ? "…" : pendingCoops.length}
          icon={ClipboardList}
        />
        <StatCard
          title={t("overview.statsUsers")}
          value={loading ? "…" : userTotal}
          icon={Users}
        />
        <StatCard title={t("overview.statsCoops")} value="—" icon={Building2} />
        <StatCard title={t("overview.statsAnalytics")} value="—" icon={BarChart3} />
      </div>

      <DashboardSection title={t("overview.pendingTitle")} description={t("overview.pendingDesc")}>
        {pendingCoops.length === 0 ? (
          <p className="text-sm text-charcoal/60">{t("overview.pendingEmpty")}</p>
        ) : (
          <Card>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>{t("overview.tableCoop")}</TableHead>
                    <TableHead>{t("overview.tableRegion")}</TableHead>
                    <TableHead>{t("overview.tableStatus")}</TableHead>
                    <TableHead className="text-right">{t("overview.tableAction")}</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {pendingCoops.slice(0, 5).map((c) => (
                    <TableRow key={c.id}>
                      <TableCell className="font-medium">{c.nomCooperative}</TableCell>
                      <TableCell>{c.region.nom}</TableCell>
                      <TableCell>
                        <StatusBadge status="pending" />
                      </TableCell>
                      <TableCell className="text-right">
                        <Button size="sm" onClick={() => void handleApprove(c.id)}>
                          {t("overview.approve")}
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        )}
        <div className="mt-4 flex gap-3">
          <Button variant="outline" asChild>
            <Link href="/dashboard/admin/inscriptions">{t("overview.viewAll")}</Link>
          </Button>
        </div>
      </DashboardSection>
    </div>
  );
}
