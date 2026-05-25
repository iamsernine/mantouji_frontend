import Link from "next/link";
import { ProductImage } from "@/components/ui/product-image";
import { ArrowRight } from "lucide-react";
import { images } from "@/lib/images";
import type { RegionWithMeta } from "@/data/mock-regions";

type RegionCardProps = {
  region: RegionWithMeta;
  coopCount?: number;
};

export function RegionCard({ region, coopCount }: RegionCardProps) {
  return (
    <Link
      href={`/regions?region=${region.mapCode}`}
      className="group flex flex-col border-b border-charcoal/10 py-8"
    >
      <div className="relative mb-6 aspect-[4/5] w-full overflow-hidden">
        <ProductImage
          src={region.imageUrl ?? images.regions.r1}
          alt={region.nom}
          className="transition-transform duration-700 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, 33vw"
        />
      </div>
      <h3 className="font-serif text-2xl text-charcoal transition-colors group-hover:text-burgundy">
        {region.nom}
      </h3>
      <p className="mt-2 font-light leading-relaxed text-charcoal/60">{region.description}</p>
      {(coopCount !== undefined || region.productCount !== undefined) && (
        <p className="mt-3 text-xs uppercase tracking-widest text-charcoal/40">
          {coopCount !== undefined && (
            <>
              {coopCount} coopérative{coopCount !== 1 ? "s" : ""}
              {region.productCount !== undefined && " · "}
            </>
          )}
          {region.productCount !== undefined && (
            <>
              {region.productCount} produit{region.productCount !== 1 ? "s" : ""}
            </>
          )}
        </p>
      )}
      <span className="mt-4 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-burgundy">
        Voir les coopératives
        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
      </span>
    </Link>
  );
}
