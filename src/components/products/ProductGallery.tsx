"use client";

import { useState } from "react";
import { ProductImage } from "@/components/ui/product-image";
import { cn } from "@/lib/utils";
import type { Media } from "@/types/product";

export function ProductGallery({ medias }: { medias: Media[] }) {
  const [active, setActive] = useState(0);
  const current = medias[active] ?? medias[0];

  return (
    <div className="flex flex-col gap-3">
      <div className="relative aspect-[3/4] overflow-hidden rounded-2xl bg-sand">
        <ProductImage
          src={current.url}
          alt={current.alt}
          sizes="(max-width: 768px) 100vw, 50vw"
          priority
        />
      </div>
      {medias.length > 1 && (
        <div className="flex gap-2 overflow-x-auto pb-1">
          {medias.map((m, i) => (
            <button
              key={m.id}
              type="button"
              onClick={() => setActive(i)}
              className={cn(
                "relative h-16 w-16 shrink-0 overflow-hidden rounded-xl border-2 transition-colors",
                i === active ? "border-terracotta" : "border-transparent"
              )}
            >
              <ProductImage src={m.url} alt={m.alt} sizes="64px" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
