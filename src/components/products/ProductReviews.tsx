import { Star } from "lucide-react";
import { averageRating } from "@/lib/utils";
import type { Avis } from "@/types/product";

export function ProductReviews({ avis }: { avis: Avis[] }) {
  const avg = averageRating(avis);

  if (!avis.length) {
    return (
      <p className="text-base text-charcoal/60">
        Aucun avis pour le moment. Soyez le premier à partager votre expérience.
      </p>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-1">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star
              key={i}
              className={`h-5 w-5 ${i < Math.round(avg) ? "fill-gold text-gold" : "text-charcoal/20"}`}
            />
          ))}
        </div>
        <span className="text-lg font-semibold text-charcoal">{avg}/5</span>
        <span className="text-base text-charcoal/55">({avis.length} avis)</span>
      </div>
      <ul className="space-y-4">
        {avis.map((a) => (
          <li
            key={a.id}
            className="border-b border-charcoal/10 py-6"
          >
            <div className="mb-2 flex items-center justify-between">
              <span className="font-medium text-charcoal">{a.auteur}</span>
              <span className="text-sm text-charcoal/50">
                {new Date(a.date).toLocaleDateString("fr-FR")}
              </span>
            </div>
            <div className="mb-2 flex gap-0.5">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className={`h-4 w-4 ${i < a.note ? "fill-gold text-gold" : "text-charcoal/20"}`}
                />
              ))}
            </div>
            <p className="text-base leading-relaxed text-charcoal/75">{a.commentaire}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
