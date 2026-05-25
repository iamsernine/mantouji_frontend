"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { BarChart3, Bell, MessageSquare, Package, Plus, Shield } from "lucide-react";
import { DashboardSection } from "@/components/dashboard/DashboardSection";
import { StatCard } from "@/components/dashboard/StatCard";
import { Button } from "@/components/ui/button";
import { useCoopDashboard } from "@/contexts/coop-dashboard-context";
import {
  getApprovedFilieresForCoop,
  loadCoopNotifications,
} from "@/lib/onssa-accreditation-storage";
import { getOnssaFiliereFromDb } from "@/lib/onssa-db-storage";
import { averageRating, formatPrice } from "@/lib/utils";

export function CoopOverview() {
  const { coopId, cooperative, products, ready } = useCoopDashboard();
  const [unread, setUnread] = useState(0);
  const [approvedFilieres, setApprovedFilieres] = useState<string[]>([]);

  useEffect(() => {
    if (!ready) return;
    setUnread(loadCoopNotifications(coopId).filter((n) => !n.read).length);
    setApprovedFilieres(getApprovedFilieresForCoop(coopId));
  }, [coopId, ready]);

  const totalReviews = products.reduce((s, p) => s + p.avis.length, 0);
  const avgRating =
    products.length > 0
      ? (
          products.reduce((s, p) => s + averageRating(p.avis), 0) / products.length
        ).toFixed(1)
      : "—";

  if (!ready) {
    return <p className="py-12 text-center text-charcoal/50">Chargement…</p>;
  }

  return (
    <div className="space-y-8">
      <div>
        <p className="text-sm font-medium uppercase tracking-widest text-sage">
          Espace coopérative
        </p>
        <h1 className="font-serif text-2xl text-burgundy sm:text-3xl">
          {cooperative?.nomCooperative ?? "Tableau de bord"}
        </h1>
        <p className="mt-2 max-w-xl text-sm text-charcoal/65">
          Gérez vos produits, filières ONSSA et consultez vos statistiques.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
        <StatCard title="Produits" value={products.length} icon={Package} />
        <StatCard
          title="Avis"
          value={totalReviews}
          subtitle={`Note moy. ${avgRating}`}
          icon={MessageSquare}
          accent="sage"
        />
        <StatCard
          title="Filières agréées"
          value={approvedFilieres.length}
          icon={Shield}
          accent="gold"
        />
        <StatCard
          title="Notifications"
          value={unread}
          subtitle="Non lues"
          icon={Bell}
          accent="burgundy"
        />
      </div>

      <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap">
        <Button asChild className="w-full sm:w-auto">
          <Link href="/dashboard/cooperative/produits">
            <Plus className="h-4 w-4" />
            Gérer mes produits
          </Link>
        </Button>
        <Button variant="outline" asChild className="w-full sm:w-auto">
          <Link href="/dashboard/cooperative/notifications">
            <Bell className="h-4 w-4" />
            Notifications{unread > 0 ? ` (${unread})` : ""}
          </Link>
        </Button>
        <Button variant="outline" asChild className="w-full sm:w-auto">
          <Link href="/dashboard/cooperative/analytique">
            <BarChart3 className="h-4 w-4" />
            Analytique
          </Link>
        </Button>
        <Button variant="outline" asChild className="w-full sm:w-auto">
          <Link href="/dashboard/cooperative/onssa">
            <Shield className="h-4 w-4" />
            ONSSA — Filières
          </Link>
        </Button>
      </div>

      {approvedFilieres.length > 0 && (
        <DashboardSection
          title="Filières agréées ONSSA"
          description="Agrément par filière d'activité"
        >
          <ul className="flex flex-wrap gap-2">
            {approvedFilieres.map((id) => (
              <li
                key={id}
                className="border border-sage/40 bg-sage-light/40 px-3 py-1.5 text-sm text-charcoal"
              >
                {getOnssaFiliereFromDb(id)?.nom ?? id}
              </li>
            ))}
          </ul>
        </DashboardSection>
      )}

      <DashboardSection
        title="Derniers produits"
        description="Aperçu rapide — modifier dans Mes produits"
      >
        <ul className="space-y-3">
          {products.slice(0, 4).map((p) => (
            <li
              key={p.id}
              className="flex items-center justify-between gap-3 border-b border-charcoal/10 py-3 last:border-0"
            >
              <div className="min-w-0">
                <p className="truncate font-medium text-charcoal">{p.nom}</p>
                <p className="text-sm text-burgundy">{formatPrice(p.prix)}</p>
              </div>
            </li>
          ))}
        </ul>
      </DashboardSection>
    </div>
  );
}
