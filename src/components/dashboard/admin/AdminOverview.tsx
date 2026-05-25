"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  Building2,
  AlertTriangle,
  Users,
  ClipboardList,
  Database,
  History,
  BarChart3,
} from "lucide-react";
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
import { mockCooperatives } from "@/data/mock-cooperatives";
import {
  getPendingCoopRegistrations,
  loadCoopRegistrations,
} from "@/lib/coop-registration-storage";

export function AdminOverview() {
  const [pendingCoops, setPendingCoops] = useState(0);
  const [recentPending, setRecentPending] = useState<
    ReturnType<typeof loadCoopRegistrations>
  >([]);

  useEffect(() => {
    const pending = getPendingCoopRegistrations();
    setPendingCoops(pending.length);
    setRecentPending(pending.slice(0, 3));
  }, []);

  return (
    <div className="space-y-8">
      <div>
        <p className="text-sm font-medium uppercase tracking-widest text-burgundy">
          Administration
        </p>
        <h1 className="font-serif text-2xl font-bold text-charcoal sm:text-3xl">
          Tableau de bord Mantouji
        </h1>
      </div>

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
        <StatCard
          title="Demandes coop."
          value={pendingCoops}
          icon={ClipboardList}
          accent="gold"
        />
        <StatCard
          title="Coopératives"
          value={mockCooperatives.length}
          icon={Building2}
          accent="sage"
        />
        <StatCard title="Utilisateurs" value={128} icon={Users} accent="gold" />
        <StatCard title="Signalements" value={2} icon={AlertTriangle} accent="burgundy" />
      </div>

      <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap">
        <Button asChild>
          <Link href="/dashboard/admin/inscriptions">
            <ClipboardList className="h-4 w-4" />
            Traiter les inscriptions
            {pendingCoops > 0 ? ` (${pendingCoops})` : ""}
          </Link>
        </Button>
        <Button asChild variant="outline">
          <Link href="/dashboard/admin/onssa">
            <Database className="h-4 w-4" />
            Bases ONSSA
          </Link>
        </Button>
        <Button asChild variant="outline">
          <Link href="/dashboard/admin/analytique">
            <BarChart3 className="h-4 w-4" />
            Analytique
          </Link>
        </Button>
        <Button asChild variant="outline">
          <Link href="/dashboard/admin/historique">
            <History className="h-4 w-4" />
            Historique
          </Link>
        </Button>
      </div>

      {recentPending.length > 0 && (
        <DashboardSection
          title="Dernières demandes d'inscription"
          description="Accès rapide — dossier complet dans Inscriptions."
        >
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Coopérative</TableHead>
                <TableHead className="hidden sm:table-cell">Email</TableHead>
                <TableHead>Statut</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {recentPending.map((r) => (
                <TableRow key={r.id}>
                  <TableCell className="font-medium">{r.nomCooperative}</TableCell>
                  <TableCell className="hidden sm:table-cell text-charcoal/70">
                    {r.contactEmail}
                  </TableCell>
                  <TableCell>
                    <StatusBadge status="pending" />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
          <Link
            href="/dashboard/admin/inscriptions"
            className="mt-2 inline-block text-sm text-burgundy underline-offset-2 hover:underline"
          >
            Voir toutes les demandes →
          </Link>
        </DashboardSection>
      )}

      <DashboardSection title="Coopératives actives — aperçu">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {mockCooperatives.slice(0, 6).map((c) => (
            <Card key={c.id}>
              <CardContent className="py-4">
                <p className="font-serif font-semibold">{c.nomCooperative}</p>
                <p className="text-sm text-charcoal/55">{c.region.nom}</p>
                <div className="mt-2">
                  <StatusBadge status="approved" />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </DashboardSection>
    </div>
  );
}
