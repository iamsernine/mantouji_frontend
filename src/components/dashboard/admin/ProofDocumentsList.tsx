"use client";

import { Download, FileText } from "lucide-react";
import { formatFileSize } from "@/lib/coop-proof-upload";
import type { CoopProofDocument } from "@/types/coop-registration";

export function ProofDocumentsList({
  documents,
  compact,
}: {
  documents: CoopProofDocument[];
  compact?: boolean;
}) {
  if (!documents?.length) {
    return (
      <p className="text-sm text-charcoal/50">
        Aucun document joint (dossier antérieur à la mise à jour).
      </p>
    );
  }

  return (
    <ul className={compact ? "space-y-2" : "grid gap-2 sm:grid-cols-2"}>
      {documents.map((doc) => (
        <li
          key={doc.id}
          className="flex items-start gap-3 border border-charcoal/10 bg-white p-3"
        >
          <FileText className="mt-0.5 h-4 w-4 shrink-0 text-sage" />
          <div className="min-w-0 flex-1">
            <p className="text-sm font-medium text-charcoal">{doc.label}</p>
            <p className="truncate text-xs text-charcoal/55">
              {doc.fileName} · {formatFileSize(doc.sizeBytes)}
            </p>
          </div>
          <a
            href={doc.dataUrl}
            download={doc.fileName}
            className="flex h-9 w-9 shrink-0 items-center justify-center text-burgundy hover:bg-sand/80"
            title="Télécharger"
          >
            <Download className="h-4 w-4" />
          </a>
        </li>
      ))}
    </ul>
  );
}
