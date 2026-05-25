"use client";

import { useCallback, useEffect, useState } from "react";
import { Eye, Mail } from "lucide-react";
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
import { getSentEmails } from "@/lib/mock-email";
import type { CoopRegistrationRequest } from "@/types/coop-registration";
import type { SentEmailRecord } from "@/types/coop-registration";

function regionName(id: string) {
  return mockRegions.find((r) => r.id === id)?.nom ?? id;
}

export function CoopRegistrationHistoryTable() {
  const [history, setHistory] = useState<CoopRegistrationRequest[]>([]);
  const [emails, setEmails] = useState<SentEmailRecord[]>([]);
  const [ready, setReady] = useState(false);
  const [selected, setSelected] = useState<CoopRegistrationRequest | null>(null);
  const [sheetOpen, setSheetOpen] = useState(false);

  const refresh = useCallback(() => {
    setHistory(
      loadCoopRegistrations()
        .filter((r) => r.status !== "pending")
        .sort(
          (a, b) =>
            new Date(b.reviewedAt ?? b.createdAt).getTime() -
            new Date(a.reviewedAt ?? a.createdAt).getTime()
        )
    );
    setEmails(getSentEmails());
    setReady(true);
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  if (!ready) {
    return <p className="py-12 text-center text-charcoal/50">Chargement…</p>;
  }

  return (
    <div className="space-y-8">
      <div>
        <p className="text-sm font-medium uppercase tracking-widest text-burgundy">
          Historique
        </p>
        <h1 className="font-serif text-2xl text-charcoal sm:text-3xl">
          Dossiers traités & emails
        </h1>
        <p className="mt-2 max-w-xl text-sm text-charcoal/65">
          Consultez les inscriptions approuvées ou refusées et les notifications envoyées.
        </p>
      </div>

      <DashboardSection title={`Inscriptions traitées (${history.length})`}>
        {history.length === 0 ? (
          <p className="text-charcoal/60">Aucun dossier traité pour le moment.</p>
        ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Coopérative</TableHead>
                <TableHead className="hidden md:table-cell">Contact</TableHead>
                <TableHead className="hidden sm:table-cell">Région</TableHead>
                <TableHead>Statut</TableHead>
                <TableHead className="hidden lg:table-cell">Traité le</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {history.map((req) => (
                <TableRow key={req.id}>
                  <TableCell className="font-medium">{req.nomCooperative}</TableCell>
                  <TableCell className="hidden md:table-cell text-sm">
                    {req.contactEmail}
                  </TableCell>
                  <TableCell className="hidden sm:table-cell">
                    {regionName(req.regionId)}
                  </TableCell>
                  <TableCell>
                    <StatusBadge status={req.status} />
                  </TableCell>
                  <TableCell className="hidden lg:table-cell text-charcoal/70">
                    {req.reviewedAt
                      ? new Date(req.reviewedAt).toLocaleDateString("fr-FR")
                      : "—"}
                  </TableCell>
                  <TableCell className="text-right">
                    <Button
                      type="button"
                      size="sm"
                      variant="ghost"
                      onClick={() => {
                        setSelected(req);
                        setSheetOpen(true);
                      }}
                    >
                      <Eye className="h-4 w-4" />
                      Voir
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </DashboardSection>

      <DashboardSection
        title="Emails envoyés (simulation)"
        description="En production, relié à un service SMTP."
      >
        {emails.length === 0 ? (
          <p className="text-sm text-charcoal/60">Aucun email enregistré.</p>
        ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Date</TableHead>
                <TableHead>Destinataire</TableHead>
                <TableHead>Objet</TableHead>
                <TableHead className="hidden md:table-cell">Aperçu</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {emails.map((mail) => (
                <TableRow key={mail.id}>
                  <TableCell className="whitespace-nowrap text-charcoal/70">
                    {new Date(mail.sentAt).toLocaleString("fr-FR", {
                      dateStyle: "short",
                      timeStyle: "short",
                    })}
                  </TableCell>
                  <TableCell>{mail.to}</TableCell>
                  <TableCell>
                    <span className="inline-flex items-center gap-1.5">
                      <Mail className="h-3.5 w-3.5 text-sage" />
                      {mail.subject}
                    </span>
                  </TableCell>
                  <TableCell className="hidden max-w-xs truncate md:table-cell text-charcoal/60">
                    {mail.body.replace(/\n/g, " ").slice(0, 80)}…
                  </TableCell>
                </TableRow>
              ))}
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
