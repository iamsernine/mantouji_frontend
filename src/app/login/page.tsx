import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { logos } from "@/lib/brand";

export default function LoginPage() {
  return (
    <div className="mx-auto flex max-w-md flex-col py-8">
      <Image
        src={logos.fullcolor}
        alt="Mantouji"
        width={180}
        height={64}
        className="mb-10 h-14 w-auto"
      />
      <div className="border-b border-charcoal/10 pb-10">
        <h1 className="font-serif text-3xl text-burgundy">Connexion</h1>
        <p className="mt-2 font-light text-charcoal/60">
          Écran de démonstration — aucune authentification réelle
        </p>
        <div className="mt-8 space-y-4">
          <div>
            <label className="mb-2 block text-sm font-medium uppercase tracking-widest text-charcoal/70">
              Email
            </label>
            <Input type="email" placeholder="vous@exemple.ma" />
          </div>
          <div>
            <label className="mb-2 block text-sm font-medium uppercase tracking-widest text-charcoal/70">
              Mot de passe
            </label>
            <Input type="password" placeholder="••••••••" />
          </div>
          <Button className="w-full" type="button">
            Se connecter (mock)
          </Button>
          <p className="text-center text-sm text-charcoal/60">
            Pas encore de compte ?{" "}
            <Link href="/register" className="font-medium text-burgundy">
              S&apos;inscrire
            </Link>
          </p>
        </div>
        <div className="mt-8 flex flex-col gap-3 border-t border-charcoal/10 pt-8">
          <Button variant="outline" asChild>
            <Link href="/register/cooperative">Inscrire ma coopérative</Link>
          </Button>
          <Button variant="outline" asChild>
            <Link href="/dashboard/cooperative">Accès coopérative (demo)</Link>
          </Button>
          <Button variant="ghost" asChild>
            <Link href="/dashboard/admin">Accès admin (demo)</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
