import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { CooperativeCard } from "@/components/cooperatives/CooperativeCard";
import { PageHeader } from "@/components/ui/PageHeader";
import { EmptyState } from "@/components/ui/EmptyState";
import {
  getAdminRegionBySlug,
  getRegionSlug,
  isMoroccoRegionSlug,
  MOROCCO_ADMIN_REGIONS,
} from "@/data/morocco-admin-regions";
import { mockRegions } from "@/data/mock-regions";
import { getCooperativesByRegionSlug } from "@/lib/api-mock";

export const dynamicParams = true;

export function generateStaticParams() {
  return MOROCCO_ADMIN_REGIONS.map((r) => ({ slug: getRegionSlug(r) }));
}

export default async function RegionDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  if (!isMoroccoRegionSlug(slug)) notFound();

  const adminRegion = getAdminRegionBySlug(slug)!;
  const catalogRegion = adminRegion.mockRegionId
    ? mockRegions.find((r) => r.id === adminRegion.mockRegionId)
    : undefined;
  const cooperatives = getCooperativesByRegionSlug(slug);
  const title = catalogRegion?.nom ?? adminRegion.nom;
  const description =
    catalogRegion?.description ??
    "Ce terroir n'a pas encore de coopérative partenaire référencée sur Mantouji.";

  return (
    <div className="mx-auto max-w-xl space-y-8">
      <Link
        href="/regions"
        className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-charcoal/50 transition-colors hover:text-burgundy"
      >
        <ArrowLeft className="h-4 w-4" />
        Carte des régions
      </Link>

      <PageHeader
        eyebrow="Terroir"
        title={title}
        description={description}
      />

      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-charcoal/10 pb-4">
        <p className="text-xs uppercase tracking-widest text-charcoal/50">
          {cooperatives.length} coopérative
          {cooperatives.length !== 1 ? "s" : ""}
          {catalogRegion?.productCount !== undefined && (
            <>
              {" "}
              · {catalogRegion.productCount} produit
              {catalogRegion.productCount !== 1 ? "s" : ""}
            </>
          )}
        </p>
        {catalogRegion && (
          <Link
            href={`/produits?region=${catalogRegion.id}`}
            className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-burgundy"
          >
            Voir les produits
            <ArrowRight className="h-4 w-4" />
          </Link>
        )}
      </div>

      {cooperatives.length === 0 ? (
        <EmptyState
          title="Aucune coopérative pour l'instant"
          description="Revenez bientôt — de nouveaux artisans rejoignent ce terroir."
          actionLabel="Explorer le catalogue"
          actionHref="/produits"
        />
      ) : (
        <div className="space-y-0">
          {cooperatives.map((coop) => (
            <CooperativeCard key={coop.id} cooperative={coop} variant="directory" />
          ))}
        </div>
      )}
    </div>
  );
}
