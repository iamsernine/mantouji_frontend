import Link from "next/link";
import { notFound } from "next/navigation";
import { CooperativeHero } from "@/components/cooperatives/CooperativeHero";
import { ProductCatalogCard } from "@/components/products/ProductCatalogCard";
import { CertificationBadge } from "@/components/products/CertificationBadge";
import { WhatsAppCTA } from "@/components/products/WhatsAppCTA";
import {
  getCooperative,
  getProductsByCooperative,
} from "@/lib/api-mock";
import { mockCertifications } from "@/data/mock-certifications";

export default async function CooperativePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const cooperative = getCooperative(id);
  if (!cooperative) notFound();

  const products = getProductsByCooperative(id);
  const coopCerts = [
    ...new Set(products.flatMap((p) => p.certifications.map((c) => c.id))),
  ]
    .map((cid) => mockCertifications.find((c) => c.id === cid))
    .filter(Boolean);

  return (
    <div className="space-y-8">
      <CooperativeHero cooperative={cooperative} />

      <section className="rounded-2xl bg-gradient-to-br from-terracotta/15 via-gold-light/30 to-sand p-6">
        <h2 className="font-serif text-2xl font-bold text-burgundy">Our Story</h2>
        <p className="mt-4 text-base leading-relaxed text-muted">
          {cooperative.histoire}
        </p>
        <blockquote className="mt-4 border-l-2 border-burgundy/40 pl-4 font-serif italic text-charcoal/80">
          « Chaque récolte porte la mémoire de notre terroir et le savoir-faire
          de nos membres. »
        </blockquote>
      </section>

      <section className="rounded-2xl bg-sage-light p-6">
        <h2 className="font-serif text-xl font-semibold text-sage-dark">
          Connect Directly
        </h2>
        <p className="mt-2 text-base text-muted">
          Une question sur nos produits ou une commande personnalisée ?
          Contactez la coopérative via WhatsApp.
        </p>
        <div className="mt-4">
          <WhatsAppCTA phone={cooperative.whatsapp} label="WhatsApp" />
        </div>
      </section>

      {coopCerts.length > 0 && (
        <section className="space-y-3">
          <p className="text-xs font-semibold uppercase tracking-widest text-muted">
            Certifications
          </p>
          <div className="flex flex-wrap gap-2">
            {coopCerts.map((c) => c && <CertificationBadge key={c.id} cert={c} />)}
          </div>
        </section>
      )}

      <section className="space-y-4">
        <div className="flex items-end justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-muted">
              Collection
            </p>
            <h2 className="font-serif text-2xl font-bold text-charcoal">
              Trésors artisanaux
            </h2>
          </div>
          <Link href="/produits" className="text-sm font-medium text-burgundy">
            Voir tout
          </Link>
        </div>
        <div className="space-y-5">
          {products.map((p) => (
            <ProductCatalogCard key={p.id} produit={p} />
          ))}
        </div>
      </section>
    </div>
  );
}
