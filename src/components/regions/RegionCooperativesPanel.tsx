"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { ArrowRight } from "lucide-react";
import { CooperativeCard } from "@/components/cooperatives/CooperativeCard";
import { EmptyState } from "@/components/ui/EmptyState";
import type { MoroccoAdminRegion } from "@/data/morocco-admin-regions";
import type { RegionCatalogMeta } from "@/types/region-catalog";
import type { Cooperative } from "@/types/cooperative";

type RegionCooperativesPanelProps = {
  adminRegion: MoroccoAdminRegion;
  catalogRegion?: RegionCatalogMeta;
  cooperatives: Cooperative[];
  onClose: () => void;
};

export function RegionCooperativesPanel({
  adminRegion,
  catalogRegion,
  cooperatives,
  onClose,
}: RegionCooperativesPanelProps) {
  const t = useTranslations("regions");
  const tCard = useTranslations("regions.card");
  const tCommon = useTranslations("common");
  const tNav = useTranslations("nav");
  const panelRef = useRef<HTMLElement>(null);
  const title = catalogRegion?.nom ?? adminRegion.nom;
  const description = catalogRegion?.description ?? t("panel.fallbackDesc");

  useEffect(() => {
    panelRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }, [adminRegion.mapCode]);

  return (
    <section
      ref={panelRef}
      id={`region-${adminRegion.mapCode}`}
      className="scroll-mt-24 border-t border-charcoal/10 pt-8"
      aria-labelledby={`region-heading-${adminRegion.mapCode}`}
    >
      <div className="space-y-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-xs font-medium uppercase tracking-widest text-sage">
              {t("panel.eyebrow")}
            </p>
            <h2
              id={`region-heading-${adminRegion.mapCode}`}
              className="mt-1 font-serif text-3xl text-burgundy lg:text-4xl"
            >
              {title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="text-xs uppercase tracking-widest text-charcoal/50 underline-offset-4 hover:text-burgundy hover:underline"
          >
            {tCommon("close")}
          </button>
        </div>

        <p className="max-w-2xl font-light leading-relaxed text-charcoal/70">{description}</p>

        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-charcoal/10 pb-4">
          <p className="text-xs uppercase tracking-widest text-charcoal/50">
            {tCard("coopCount", { count: cooperatives.length })}
            {catalogRegion?.productCount !== undefined && (
              <> · {tCard("productCount", { count: catalogRegion.productCount })}</>
            )}
          </p>
          {catalogRegion && (
            <Link
              href={`/produits?region=${catalogRegion.id}`}
              className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-burgundy"
            >
              {tNav("explore")}
              <ArrowRight className="h-4 w-4" />
            </Link>
          )}
        </div>

        {cooperatives.length === 0 ? (
          <EmptyState
            title={t("panelEmptyTitle")}
            description={t("panelEmptyDescription")}
            actionLabel={t("detailEmptyAction")}
            actionHref="/produits"
          />
        ) : (
          <ul className="divide-y divide-charcoal/10">
            {cooperatives.map((coop) => (
              <li key={coop.id}>
                <CooperativeCard cooperative={coop} variant="directory" />
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
