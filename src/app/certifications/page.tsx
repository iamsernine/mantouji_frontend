import Image from "next/image";
import Link from "next/link";
import { ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/ui/PageHeader";
import { images } from "@/lib/images";
import { mockCertifications } from "@/data/mock-certifications";
import { onssaFilieres } from "@/data/onssa-filieres";

export default function CertificationsPage() {
  const onssa = mockCertifications[0];

  return (
    <div className="space-y-16">
      <PageHeader
        title="Agrément ONSSA par filière"
        description="Sur Mantouji, la conformité sanitaire repose sur l'ONSSA : les coopératives demandent un agrément par filière d'activité (miel, dattes, huile d'olive…), et non produit par produit."
        centered
      />

      <div className="mx-auto max-w-2xl border border-sage/30 bg-sage-light/30 p-8 text-center">
        <ShieldCheck className="mx-auto mb-4 h-10 w-10 text-sage" />
        <h3 className="font-serif text-xl text-charcoal">{onssa?.nom}</h3>
        <p className="mt-3 font-light text-sm leading-relaxed text-charcoal/65">
          {onssa?.description}
        </p>
      </div>

      <section>
        <h2 className="text-center font-serif text-2xl text-charcoal">
          Filières couvertes par le dispositif
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-center text-sm text-charcoal/60">
          Exemples de filières déclarables par les coopératives agréées sur la plateforme.
        </p>
        <ul className="mx-auto mt-8 grid max-w-3xl grid-cols-1 gap-2 sm:grid-cols-2">
          {onssaFilieres.map((f) => (
            <li
              key={f.id}
              className="border-b border-charcoal/10 py-2 text-sm text-charcoal/80"
            >
              {f.nom}
            </li>
          ))}
        </ul>
      </section>

      <section className="border-t border-charcoal/10 py-12">
        <h2 className="text-center font-serif text-2xl text-charcoal">
          Comment lire une fiche produit
        </h2>
        <div className="mt-10 grid gap-10 md:grid-cols-3">
          {[
            {
              step: "1",
              title: "Badge ONSSA",
              text: "Indique que la coopérative est agréée ONSSA pour la filière du produit.",
            },
            {
              step: "2",
              title: "Filière d'activité",
              text: "L'agrément porte sur la filière (ex. Miel), pas sur un article précis.",
            },
            {
              step: "3",
              title: "Traçabilité",
              text: "Origine, coopérative et méthodes sont détaillées sur chaque fiche.",
            },
          ].map((s) => (
            <div key={s.step} className="border-b border-charcoal/10 pb-8 text-center md:border-0">
              <span className="font-serif text-2xl text-burgundy">{s.step}</span>
              <h4 className="mt-3 font-serif text-lg">{s.title}</h4>
              <p className="mt-2 font-light text-sm text-charcoal/60">{s.text}</p>
            </div>
          ))}
        </div>
        <div className="mt-10 flex justify-center">
          <Button asChild size="lg">
            <Link href="/produits">Explorer le catalogue</Link>
          </Button>
        </div>
      </section>

      <section className="grid gap-10 md:grid-cols-2 md:items-center">
        <div className="relative aspect-[4/3] overflow-hidden">
          <Image
            src={images.hero.main}
            alt="Artisanat marocain"
            fill
            className="object-cover"
            sizes="50vw"
          />
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-sage">
            Sécurité sanitaire
          </p>
          <h3 className="mt-2 font-serif text-2xl text-charcoal">
            Base nationale et bureau ONSSA
          </h3>
          <p className="mt-4 font-light leading-relaxed text-charcoal/60">
            Les demandes sont comparées à la base nationale ONSSA : agrément automatique si
            la filière y figure, sinon refus avec notification à la coopérative et suivi au
            bureau régional.
          </p>
        </div>
      </section>
    </div>
  );
}
