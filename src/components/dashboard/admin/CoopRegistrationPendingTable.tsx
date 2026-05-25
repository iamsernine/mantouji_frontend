"use client";

import { useCallback, useEffect, useState } from "react";
import { Eye, FileText } from "lucide-react";
import { DashboardSection } from "@/components/dashboard/DashboardSection";
import { StatusBadge } from "@/components/dashboard/StatusBadge";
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
import { mockRegions } from "@/data/mock-regions";
import { loadCoopRegistrations } from "@/lib/coop-registration-storage";
import type { CoopRegistrationRequest } from "@/types/coop-registration";

function regionName(id: string) {
  return mockRegions.find((r) => r.id === id)?.nom ?? id;
}

export function CoopRegistrationPendingTable() {
  const [requests, setRequests] = useState<CoopRegistrationRequest[]>([]);
  const [ready, setReady] = useState(false);
  const [selected, setSelected] = useState<CoopRegistrationRequest | null>(null);
  const [sheetOpen, setSheetOpen] = useState(false);

  const refresh = useCallback(() => {
    setRequests(loadCoopRegistrations().filter((r) => r.status === "pending"));
    setReady(true);
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const openDossier = (req: CoopRegistrationRequest) => {
    setSelected(req);
    setSheetOpen(true);
  };

  if (!ready) {
    return <p className="py-12 text-center text-charcoal/50">Chargement…</p>;
  }

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm font-medium uppercase tracking-widest text-burgundy">
          Inscriptions
        </p>
        <h1 className="font-serif text-2xl text-charcoal sm:text-3xl">
          Demandes en attente
        </h1>
        <p className="mt-2 max-w-xl text-sm text-charcoal/65">
          Vérifiez les pièces justificatives, puis approuvez ou refusez. Un email est
          envoyé automatiquement (simulation).
        </p>
      </div>

      <DashboardSection
        title={`${requests.length} dossier${requests.length !== 1 ? "s" : ""} à traiter`}
      >
        {requests.length === 0 ? (
          <p className="text-charcoal/60">Aucune demande en attente.</p>
        ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Coopérative</TableHead>
                <TableHead className="hidden md:table-cell">Contact</TableHead>
                <TableHead className="hidden sm:table-cell">Région</TableHead>
                <TableHead className="hidden lg:table-cell">Reçue le</TableHead>
                <TableHead>Documents</TableHead>
                <TableHead>Statut</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {requests.map((req) => {
                const docCount = req.proofDocuments?.length ?? 0;
                return (
                  <TableRow key={req.id}>
                    <TableCell className="font-medium">{req.nomCooperative}</TableCell>
                    <TableCell className="hidden md:table-cell">
                      <p>{req.contactPrenom} {req.contactNom}</p>
                      <p className="text-xs text-charcoal/50">{req.contactEmail}</p>
                    </TableCell>
                    <TableCell className="hidden sm:table-cell">
                      {regionName(req.regionId)}
                    </TableCell>
                    <TableCell className="hidden lg:table-cell text-charcoal/70">
                      {new Date(req.createdAt).toLocaleDateString("fr-FR")}
                    </TableCell>
                    <TableCell>
                      <span className="inline-flex items-center gap-1 text-sm">
                        <FileText className="h-3.5 w-3.5 text-sage" />
                        {docCount}
                      </span>
                    </TableCell>
                    <TableCell>
                      <StatusBadge status="pending" />
                    </TableCell>
                    <TableCell className="text-right">
                      <Button
                        type="button"
                        size="sm"
                        variant="outline"
                        onClick={() => openDossier(req)}
                      >
                        <Eye className="h-4 w-4" />
                        Dossier
                      </Button>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        )}
      </DashboardSection>

      <RegistrationReviewSheet
        request={selected}
        open={sheetOpen}
        onOpenChange={setSheetOpen}
        onReviewed={refresh}
      />
    </div>
  );
}
