"use client";

import { DashboardSection } from "@/components/dashboard/DashboardSection";
import { useCoopDashboard } from "@/contexts/coop-dashboard-context";

export function CoopReviews() {
  const { products, ready } = useCoopDashboard();

  const reviews = products
    .flatMap((p) => p.avis.map((a) => ({ ...a, produit: p.nom })))
    .sort((a, b) => b.date.localeCompare(a.date));

  if (!ready) {
    return <p className="py-12 text-center text-charcoal/50">Chargement…</p>;
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-serif text-2xl text-burgundy sm:text-3xl">Avis clients</h1>
        <p className="mt-1 text-sm text-charcoal/60">
          Lecture seule — les avis proviennent des fiches publiques (mock).
        </p>
      </div>

      <DashboardSection title={`${reviews.length} avis reçus`}>
        {reviews.length === 0 ? (
          <p className="text-charcoal/60">Aucun avis pour vos produits.</p>
        ) : (
          <ul className="space-y-3">
            {reviews.map((a) => (
              <li
                key={a.id}
                className="border border-charcoal/10 bg-white p-4"
              >
                <p className="text-xs uppercase tracking-widest text-sage">{a.produit}</p>
                <p className="mt-1 font-medium text-charcoal">
                  {a.auteur} — {a.note}/5
                </p>
                <p className="mt-2 text-sm text-charcoal/70">{a.commentaire}</p>
                <p className="mt-2 text-xs text-charcoal/45">{a.date}</p>
              </li>
            ))}
          </ul>
        )}
      </DashboardSection>
    </div>
  );
}
