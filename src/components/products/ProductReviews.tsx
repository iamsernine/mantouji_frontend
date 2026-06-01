"use client";

import { Star } from "lucide-react";
import { useTranslations } from "next-intl";
import { useFormat } from "@/lib/i18n/use-format";
import { averageRating } from "@/lib/utils";
import type { Avis } from "@/types/product";

export function ProductReviews({ avis }: { avis: Avis[] }) {
  const t = useTranslations("products.reviews");
  const { formatDate } = useFormat();
  const avg = averageRating(avis);

  return (
    <section className="rounded-2xl border border-charcoal/10 bg-white p-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="font-serif text-xl font-semibold text-charcoal">{t("title")}</h2>
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-1" aria-label={t("avgAria")}>
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                className={`h-5 w-5 ${
                  i < Math.round(avg) ? "fill-gold text-gold" : "text-charcoal/20"
                }`}
              />
            ))}
          </div>
          <span className="text-sm font-semibold text-charcoal">{avg}/5</span>
          <span className="text-sm text-charcoal/55">({avis.length})</span>
          <a
            href="#avis-composer"
            className="rounded-xl border border-charcoal/20 bg-white px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-charcoal hover:bg-cream"
          >
            {t("rate")}
          </a>
        </div>
      </div>

      {!avis.length ? (
        <div className="mt-4 rounded-xl border border-charcoal/10 bg-sand/40 p-4">
          <p className="text-base text-charcoal/60">{t("empty")}</p>
          <div className="mt-3">
            <a
              href="#avis-composer"
              className="inline-flex rounded-xl bg-burgundy px-4 py-2 text-sm font-semibold text-white hover:bg-burgundy/90"
            >
              {t("leave")}
            </a>
          </div>
        </div>
      ) : (
        <ul className="mt-4 divide-y divide-charcoal/10">
          {avis.map((a) => (
            <li key={a.id} className="py-5">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="truncate font-medium text-charcoal">{a.auteur}</p>
                  <div className="mt-2 flex gap-0.5">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className={`h-4 w-4 ${
                          i < a.note ? "fill-gold text-gold" : "text-charcoal/20"
                        }`}
                      />
                    ))}
                  </div>
                </div>
                <span className="shrink-0 text-sm text-charcoal/50">{formatDate(a.date)}</span>
              </div>
              {a.commentaire ? (
                <p className="mt-3 text-base leading-relaxed text-charcoal/75">{a.commentaire}</p>
              ) : (
                <p className="mt-3 text-sm text-charcoal/50">{t("noComment")}</p>
              )}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
