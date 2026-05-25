"use client";

import { useEffect, useState } from "react";
import { Award, Eye, MessageSquare, Package, Shield } from "lucide-react";
import { DashboardSection } from "@/components/dashboard/DashboardSection";
import { StatCard } from "@/components/dashboard/StatCard";
import { useCoopDashboard } from "@/contexts/coop-dashboard-context";
import {
  getApprovedFilieresForCoop,
  getCoopOnssaDemands,
  loadCoopNotifications,
} from "@/lib/onssa-accreditation-storage";
import { averageRating } from "@/lib/utils";

const MOCK_VIEWS = [
  { label: "Lun", value: 42 },
  { label: "Mar", value: 58 },
  { label: "Mer", value: 51 },
  { label: "Jeu", value: 73 },
  { label: "Ven", value: 65 },
  { label: "Sam", value: 88 },
  { label: "Dim", value: 61 },
];

export function CoopAnalyticsPanel() {
  const { coopId, products } = useCoopDashboard();
  const [approvedCount, setApprovedCount] = useState(0);
  const [demandsApproved, setDemandsApproved] = useState(0);
  const [demandsRejected, setDemandsRejected] = useState(0);
  const [unreadNotifs, setUnreadNotifs] = useState(0);

  useEffect(() => {
    setApprovedCount(getApprovedFilieresForCoop(coopId).length);
    const demands = getCoopOnssaDemands(coopId);
    setDemandsApproved(demands.filter((d) => d.status === "approved").length);
    setDemandsRejected(demands.filter((d) => d.status === "rejected").length);
    setUnreadNotifs(loadCoopNotifications(coopId).filter((n) => !n.read).length);
  }, [coopId]);

  const totalReviews = products.reduce((s, p) => s + p.avis.length, 0);
  const avgRating =
    products.length > 0
      ? (
          products.reduce((s, p) => s + averageRating(p.avis), 0) / products.length
        ).toFixed(1)
      : "—";
  const maxView = Math.max(...MOCK_VIEWS.map((v) => v.value));

  return (
    <div className="space-y-8">
      <div>
        <p className="text-sm font-medium uppercase tracking-widest text-sage">
          Statistiques
        </p>
        <h1 className="font-serif text-2xl text-burgundy sm:text-3xl">Analytique</h1>
        <p className="mt-2 max-w-xl text-sm text-charcoal/65">
          Aperçu de l&apos;activité de votre coopérative sur Mantouji (données démo).
        </p>
      </div>

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-3 lg:gap-4">
        <StatCard title="Produits publiés" value={products.length} icon={Package} />
        <StatCard
          title="Vues vitrine"
          value={418}
          subtitle="7 derniers jours"
          icon={Eye}
          accent="sage"
        />
        <StatCard
          title="Avis clients"
          value={totalReviews}
          subtitle={`Note moy. ${avgRating}`}
          icon={MessageSquare}
          accent="gold"
        />
        <StatCard
          title="Filières agréées"
          value={approvedCount}
          icon={Award}
          accent="sage"
        />
        <StatCard
          title="Demandes ONSSA"
          value={`${demandsApproved} / ${demandsRejected}`}
          subtitle="Accordées / refusées"
          icon={Shield}
        />
        <StatCard
          title="Notifications"
          value={unreadNotifs}
          subtitle="Non lues"
          icon={MessageSquare}
          accent="burgundy"
        />
      </div>

      <DashboardSection
        title="Vues de la vitrine (7 jours)"
        description="Synchronisé avec l'API Mantouji en production."
      >
        <div className="flex items-end gap-2 border border-charcoal/10 bg-white p-4 pt-8">
          {MOCK_VIEWS.map((d) => (
            <div key={d.label} className="flex flex-1 flex-col items-center gap-2">
              <div
                className="w-full max-w-[2.5rem] bg-sage/70 transition-all"
                style={{ height: `${(d.value / maxView) * 120}px` }}
                title={`${d.value} vues`}
              />
              <span className="text-[10px] uppercase text-charcoal/50">{d.label}</span>
            </div>
          ))}
        </div>
      </DashboardSection>
    </div>
  );
}
