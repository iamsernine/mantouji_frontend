import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { logos } from "@/lib/brand";

export default function RegisterPage() {
  return (
    <div className="mx-auto flex max-w-md flex-col px-4 py-8 pb-24">
      <Image
        src={logos.fullcolor}
        alt="Mantouji"
        width={180}
        height={64}
        className="mb-10 h-14 w-auto"
      />
      <div className="border-b border-charcoal/10 pb-10">
        <h1 className="font-serif text-3xl text-burgundy">Inscription</h1>
        <p className="mt-2 font-light text-charcoal/60">
          Créez un compte client ou demandez l&apos;accès coopérative.
        </p>

        <div className="mt-8 rounded-xl border border-sage/30 bg-sage-light/40 p-5">
          <h2 className="font-serif text-lg text-burgundy">Vous êtes une coopérative ?</h2>
          <p className="mt-2 text-sm text-charcoal/70">
            Remplissez votre dossier en ligne. L&apos;équipe Mantouji vérifie votre
            authenticité puis vous envoie un email d&apos;approbation ou de refus.
          </p>
          <Button asChild className="mt-4 w-full">
            <Link href="/register/cooperative">Demande d&apos;inscription coopérative</Link>
          </Button>
        </div>

        <div className="mt-10">
          <h2 className="mb-4 text-sm font-medium uppercase tracking-widest text-charcoal/70">
            Compte client (démo)
          </h2>
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="mb-2 block text-sm font-medium">Prénom</label>
                <Input placeholder="Prénom" />
              </div>
              <div>
                <label className="mb-2 block text-sm font-medium">Nom</label>
                <Input placeholder="Nom" />
              </div>
            </div>
            <div>
              <label className="mb-2 block text-sm font-medium">Email</label>
              <Input type="email" placeholder="vous@exemple.ma" />
            </div>
            <div>
              <label className="mb-2 block text-sm font-medium">Mot de passe</label>
              <Input type="password" placeholder="••••••••" />
            </div>
            <Button className="w-full" type="button">
              Créer mon compte client (mock)
            </Button>
          </div>
        </div>

        <p className="mt-8 text-center text-sm text-charcoal/60">
          Déjà inscrit ?{" "}
          <Link href="/login" className="font-medium text-burgundy">
            Se connecter
          </Link>
        </p>
      </div>
    </div>
  );
}
