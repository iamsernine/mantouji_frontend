import Link from "next/link";
import { MapPin } from "lucide-react";
import { ProductImage } from "@/components/ui/product-image";
import { CertificationBadge } from "./CertificationBadge";
import { formatPrice } from "@/lib/utils";
import type { Produit } from "@/types/product";

export function ProductGridCard({ produit }: { produit: Produit }) {
  const main = produit.medias[0];

  return (
    <Link href={`/produits/${produit.id}`} className="group flex flex-col">
      <div className="relative mb-6 aspect-[4/5] w-full overflow-hidden">
        <ProductImage
          src={main.url}
          alt={main.alt}
          className="transition-transform duration-1000 group-hover:scale-105"
          sizes="(max-width: 768px) 50vw, 25vw"
        />
        <div className="absolute inset-0 bg-charcoal/0 transition-colors duration-700 group-hover:bg-charcoal/10" />
        {produit.certifications[0] && (
          <div className="absolute left-0 top-0">
            <CertificationBadge cert={produit.certifications[0]} />
          </div>
        )}
      </div>
      <span className="text-xs font-medium uppercase tracking-widest text-sage">
        {produit.cooperative.nomCooperative}
      </span>
      <h3 className="mt-2 font-serif text-xl text-charcoal transition-colors group-hover:text-burgundy md:text-2xl">
        {produit.nom}
      </h3>
      <p className="mt-1 text-sm font-medium text-burgundy">{formatPrice(produit.prix)}</p>
      <p className="mt-2 flex items-center gap-1 text-xs text-charcoal/50">
        <MapPin className="h-3 w-3 shrink-0" />
        <span className="truncate">{produit.cooperative.region.nom}</span>
      </p>
    </Link>
  );
}
