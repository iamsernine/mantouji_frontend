import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check, MapPin } from "lucide-react";
import { CertificationBadge } from "@/components/products/CertificationBadge";
import { ProductGallery } from "@/components/products/ProductGallery";
import { ProductReviews } from "@/components/products/ProductReviews";
import { WhatsAppCTA } from "@/components/products/WhatsAppCTA";
import { Badge } from "@/components/ui/badge";
import { mockCooperatives } from "@/data/mock-cooperatives";
import { getProduct } from "@/lib/api-mock";
import { formatPrice } from "@/lib/utils";

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const produit = getProduct(id);
  if (!produit) notFound();

  const cooperative = mockCooperatives.find((c) => c.id === produit.cooperative.id);

  return (
    <div className="space-y-8 pb-28 md:pb-8">
      <ProductGallery medias={produit.medias} />

      <div className="space-y-4">
        <div className="flex flex-wrap gap-2">
          <Badge variant="olive" className="rounded-full px-3 py-1 text-xs uppercase">
            Produit du terroir marocain
          </Badge>
          {produit.certifications.slice(0, 2).map((c) => (
            <CertificationBadge key={c.id} cert={c} />
          ))}
        </div>

        <h1 className="font-serif text-3xl font-bold text-charcoal">
          {produit.nom}
        </h1>
        <p className="text-base text-muted">
          Produit par{" "}
          <Link
            href={`/cooperatives/${produit.cooperative.id}`}
            className="font-medium text-burgundy underline"
          >
            {produit.cooperative.nomCooperative}
          </Link>
        </p>
        <p className="text-xl font-semibold text-burgundy">
          {formatPrice(produit.prix)}
          <span className="ml-2 text-sm font-normal text-muted">
            indication prix
          </span>
        </p>
      </div>

      <section className="space-y-3 border-l-4 border-burgundy pl-4">
        <h2 className="font-serif text-xl font-semibold">
          Le parcours artisanal
        </h2>
        <p className="text-base leading-relaxed text-muted">
          {produit.histoire ?? produit.description}
        </p>
      </section>

      <section className="rounded-2xl bg-sand/80 p-5">
        <h2 className="mb-3 font-serif text-lg font-semibold">Composition</h2>
        <ul className="space-y-2">
          {produit.composition.split(",").map((line) => (
            <li key={line} className="flex items-start gap-2 text-base text-muted">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-sage" />
              {line.trim()}
            </li>
          ))}
        </ul>
      </section>

      <section className="relative overflow-hidden rounded-2xl bg-sage-light p-6">
        <h2 className="font-serif text-lg font-semibold text-charcoal">
          Origine
        </h2>
        <p className="mt-2 flex items-center gap-2 text-base text-muted">
          <MapPin className="h-4 w-4 text-sage" />
          {produit.origine}
        </p>
        <div className="mt-4 flex h-32 items-center justify-center rounded-xl bg-white/60 text-sm text-muted">
          Carte du terroir — {produit.cooperative.region.nom}
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="font-serif text-2xl font-semibold">Avis clients</h2>
        <ProductReviews avis={produit.avis} />
      </section>

      {cooperative && (
        <WhatsAppCTA
          phone={cooperative.whatsapp}
          productName={produit.nom}
          label="Commander via WhatsApp"
          sticky
          className="md:hidden"
        />
      )}

      {cooperative && (
        <div className="hidden md:block">
          <WhatsAppCTA
            phone={cooperative.whatsapp}
            productName={produit.nom}
            label="Commander via WhatsApp"
            size="lg"
          />
        </div>
      )}
    </div>
  );
}
