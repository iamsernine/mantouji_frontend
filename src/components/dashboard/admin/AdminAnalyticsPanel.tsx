"use client";

import { useEffect, useState } from "react";
import {
  Building2,
  ClipboardList,
  Mail,
  Shield,
  Users,
} from "lucide-react";
import { DashboardSection } from "@/components/dashboard/DashboardSection";
import { StatCard } from "@/components/dashboard/StatCard";
import { mockCooperatives } from "@/data/mock-cooperatives";
import { loadCoopRegistrations } from "@/lib/coop-registration-storage";
import { getSentEmails } from "@/lib/mock-email";
import {
  getApprovedDemandsForBureau,
  getRejectedDemandsForBureau,
  loadOnssaDemands,
} from "@/lib/onssa-accreditation-storage";
import { getApprovedFiliereIdsFromSheet, getFilieresFromSheet } from "@/lib/onssa-db-storage";

const MOCK_SIGNUPS = [
  { month: "Jan", count: 2 },
  { month: "Fév", count: 4 },
  { month: "Mar", count: 3 },
  { month: "Avr", count: 6 },
  { month: "Mai", count: 5 },
];

export function AdminAnalyticsPanel() {
  const [pending, setPending] = useState(0);
  const [approved, setApproved] = useState(0);
  const [rejected, setRejected] = useState(0);
  const [onssaApproved, setOnssaApproved] = useState(0);
  const [onssaRejected, setOnssaRejected] = useState(0);
  const [filieresInBase, setFilieresInBase] = useState(0);
  const [emails, setEmails] = useState(0);

  useEffect(() => {
    const regs = loadCoopRegistrations();
    setPending(regs.filter((r) => r.status === "pending").length);
    setApproved(regs.filter((r) => r.status === "approved").length);
    setRejected(regs.filter((r) => r.status === "rejected").length);
    setOnssaApproved(getApprovedDemandsForBureau().length);
    setOnssaRejected(getRejectedDemandsForBureau().length);
    setFilieresInBase(getApprovedFiliereIdsFromSheet().length);
    setEmails(getSentEmails().length);
    void loadOnssaDemands();
    void getFilieresFromSheet();
  }, []);

  const maxSignup = Math.max(...MOCK_SIGNUPS.map((s) => s.count));

  return (
    <div className="space-y-8">
      <div>
        <p className="text-sm font-medium uppercase tracking-widest text-burgundy">
          Statistiques
        </p>
        <h1 className="font-serif text-2xl text-charcoal sm:text-3xl">Analytique</h1>
        <p className="mt-2 max-w-xl text-sm text-charcoal/65">
          Vue globale des inscriptions, agréments ONSSA et activité plateforme.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
        <StatCard
          title="Inscriptions en attente"
          value={pending}
          icon={ClipboardList}
          accent="gold"
        />
        <StatCard
          title="Coops inscrites"
          value={approved}
          subtitle={`${rejected} refusées`}
          icon={Building2}
          accent="sage"
        />
        <StatCard
          title="Coops catalogue"
          value={mockCooperatives.length}
          icon={Users}
        />
        <StatCard title="Emails envoyés" value={emails} icon={Mail} accent="gold" />
        <StatCard
          title="Agréments ONSSA"
          value={onssaApproved}
          subtitle={`${onssaRejected} refus auto.`}
          icon={Shield}
          accent="sage"
        />
        <StatCard
          title="Filières en base"
          value={filieresInBase}
          subtitle="Base nationale éditable"
          icon={Shield}
        />
      </div>

      <DashboardSection title="Nouvelles inscriptions coop. (démo)">
        <div className="flex items-end gap-3 border border-charcoal/10 bg-white p-4 pt-8">
          {MOCK_SIGNUPS.map((s) => (
            <div key={s.month} className="flex flex-1 flex-col items-center gap-2">
              <div
                className="w-full max-w-[3rem] bg-burgundy/60"
                style={{ height: `${(s.count / maxSignup) * 100}px` }}
              />
              <span className="text-xs text-charcoal/55">{s.month}</span>
            </div>
          ))}
        </div>
      </DashboardSection>
    </div>
  );
}
