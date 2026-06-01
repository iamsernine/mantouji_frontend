"use client";

import Link from "next/link";
import { Star } from "lucide-react";
import { useTranslations } from "next-intl";
import { DashboardSection } from "@/components/dashboard/DashboardSection";
import { useCoopDashboard } from "@/contexts/coop-dashboard-context";
import { useFormat } from "@/lib/i18n/use-format";
import { productRatingStats } from "@/lib/utils";

export function CoopReviews() {
  const t = useTranslations("coop.reviews");
  const tCommon = useTranslations("common");
  const { formatDate } = useFormat();
  const { products, reviews, ready } = useCoopDashboard();

  const totalReviews = products.reduce((s, p) => s + productRatingStats(p).count, 0);
  const ratedProducts = products.filter((p) => productRatingStats(p).count > 0);
  const globalAvg =
    totalReviews > 0
      ? (
          products.reduce(
            (s, p) => s + productRatingStats(p).average * productRatingStats(p).count,
            0
          ) / totalReviews
        ).toFixed(1)
      : "—";

  if (!ready) {
    return <p className="py-12 text-center text-charcoal/50">{tCommon("loading")}</p>;
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-serif text-2xl text-burgundy sm:text-3xl">{t("title")}</h1>
        <p className="mt-1 text-sm text-charcoal/60">{t("desc")}</p>
      </div>

      <div className="grid gap-3 sm:grid-cols-3">
        <div className="rounded-xl border border-charcoal/10 bg-white p-4">
          <p className="text-xs font-semibold uppercase tracking-widest text-charcoal/50">
            {t("total")}
          </p>
          <p className="mt-1 font-serif text-2xl text-charcoal">{totalReviews}</p>
        </div>
        <div className="rounded-xl border border-charcoal/10 bg-white p-4">
          <p className="text-xs font-semibold uppercase tracking-widest text-charcoal/50">
            {t("avgCatalog")}
          </p>
          <p className="mt-1 flex items-center gap-1 font-serif text-2xl text-charcoal">
            {globalAvg !== "—" ? (
              <>
                <Star className="h-5 w-5 fill-gold text-gold" />
                {globalAvg}
              </>
            ) : (
              "—"
            )}
          </p>
        </div>
        <div className="rounded-xl border border-charcoal/10 bg-white p-4">
          <p className="text-xs font-semibold uppercase tracking-widest text-charcoal/50">
            {t("ratedProducts")}
          </p>
          <p className="mt-1 font-serif text-2xl text-charcoal">
            {ratedProducts.length}/{products.length}
          </p>
        </div>
      </div>

      <DashboardSection title={t("recent", { n: reviews.length })}>
        {reviews.length === 0 ? (
          <p className="text-charcoal/60">{t("empty")}</p>
        ) : (
          <ul className="space-y-3">
            {reviews.map((a) => (
              <li key={a.id} className="border border-charcoal/10 bg-white p-4">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <p className="text-xs font-semibold uppercase tracking-widest text-sage">
                    <Link href={`/produits/${a.produitId}`} className="hover:text-burgundy">
                      {a.produitNom}
                    </Link>
                  </p>
                  <span className="text-xs text-charcoal/45">{formatDate(a.date)}</span>
                </div>
                <p className="mt-2 flex items-center gap-2 font-medium text-charcoal">
                  {a.auteur}
                  <span className="inline-flex items-center gap-0.5 text-sm text-charcoal/70">
                    <Star className="h-3.5 w-3.5 fill-gold text-gold" />
                    {a.note}/5
                  </span>
                </p>
                {a.commentaire ? (
                  <p className="mt-2 text-sm leading-relaxed text-charcoal/70">{a.commentaire}</p>
                ) : (
                  <p className="mt-2 text-sm text-charcoal/50">{t("noComment")}</p>
                )}
              </li>
            ))}
          </ul>
        )}
      </DashboardSection>
    </div>
  );
}
