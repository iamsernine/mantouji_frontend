import {
  Heart,
  LogOut,
  MessageCircle,
  Settings,
  Star,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { MenuRow } from "@/components/ui/MenuRow";
import { PageHeader } from "@/components/ui/PageHeader";
import { generateWhatsAppLink } from "@/lib/whatsapp";

export default function ComptePage() {
  const whatsappHref = generateWhatsAppLink("212612345678");

  return (
    <div className="mx-auto max-w-lg space-y-10">
      <section className="flex items-center gap-4 border-b border-charcoal/10 pb-8">
        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-sage-light font-serif text-xl text-sage">
          M
        </div>
        <div>
          <p className="font-serif text-lg text-charcoal">Invité Mantouji</p>
          <p className="text-sm text-charcoal/50">Compte démo</p>
        </div>
      </section>

      <PageHeader
        title="Mon compte"
        description="Gérez vos préférences et vos favoris (aperçu mock)."
      />

      <nav className="divide-y divide-charcoal/10 border-t border-charcoal/10">
        <MenuRow href="/favoris" icon={Heart} label="Mes favoris" />
        <MenuRow href="/produits" icon={Star} label="Mes avis" />
        <MenuRow href="/compte" icon={Settings} label="Préférences" />
        <MenuRow
          href={whatsappHref}
          icon={MessageCircle}
          label="Aide & contact WhatsApp"
          subtitle="Réponse rapide"
        />
        <MenuRow href="/login" icon={LogOut} label="Déconnexion" variant="danger" />
      </nav>

      <div className="text-center">
        <Badge variant="outline" className="px-4 py-2">
          Compte démo — aucune authentification réelle
        </Badge>
      </div>
    </div>
  );
}
