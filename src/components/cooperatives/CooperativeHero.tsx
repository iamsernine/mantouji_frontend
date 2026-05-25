import { Award, Leaf, Recycle } from "lucide-react";
import { ProductImage } from "@/components/ui/product-image";
import { ZelligePattern } from "@/components/ui/zellige-pattern";
import { coopCover } from "@/lib/images";
import type { Cooperative } from "@/types/cooperative";

export function CooperativeHero({ cooperative }: { cooperative: Cooperative }) {
  return (
    <>
      <section className="relative -mx-4 aspect-[4/3] overflow-hidden md:mx-0 md:rounded-3xl">
        <ProductImage
          src={coopCover(cooperative.id)}
          alt={cooperative.nomCooperative}
          priority
          sizes="100vw"
        />
        <ZelligePattern variant="hero" className="mix-blend-soft-light opacity-[0.07]" />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-charcoal/30 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 p-6 text-white">
          <span className="inline-flex items-center gap-1 rounded-full bg-gold/90 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-charcoal">
            <Award className="h-3.5 w-3.5" />
            Artisanat marocain authentique
          </span>
          <h1 className="mt-3 font-serif text-3xl font-bold">
            {cooperative.nomCooperative}
          </h1>
        </div>
      </section>

      <div className="grid grid-cols-3 gap-6 border-t border-charcoal/10 py-8">
        {[
          { icon: Recycle, label: "Commerce équitable" },
          { icon: Leaf, label: "Bio" },
          { icon: Award, label: "Fait main" },
        ].map(({ icon: Icon, label }) => (
          <div key={label} className="flex flex-col items-center gap-1 text-center">
            <Icon className="h-5 w-5 text-muted" />
            <span className="text-xs font-medium text-charcoal">{label}</span>
          </div>
        ))}
      </div>
    </>
  );
}
