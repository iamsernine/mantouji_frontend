"use client";

import { useMemo, useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { CategoryPills } from "@/components/products/CategoryPills";
import { ProductCatalogCard } from "@/components/products/ProductCatalogCard";
import {
  ProductFilters,
  defaultFilters,
  type ProductFiltersState,
} from "@/components/products/ProductFilters";
import { mockProducts } from "@/data/mock-products";

export default function ProduitsPage() {
  const searchParams = useSearchParams();
  const [filters, setFilters] = useState<ProductFiltersState>(defaultFilters);

  useEffect(() => {
    const q = searchParams.get("q") ?? "";
    const categorie = searchParams.get("categorie") ?? "";
    const region = searchParams.get("region") ?? "";
    setFilters((prev) => ({
      ...prev,
      search: q || prev.search,
      categorieId: categorie || prev.categorieId,
      regionId: region || prev.regionId,
    }));
  }, [searchParams]);

  const filtered = useMemo(() => {
    return mockProducts.filter((p) => {
      if (
        filters.search &&
        !p.nom.toLowerCase().includes(filters.search.toLowerCase()) &&
        !p.description.toLowerCase().includes(filters.search.toLowerCase())
      ) {
        return false;
      }
      if (filters.regionId && p.regionId !== filters.regionId) return false;
      if (filters.categorieId && p.categorie.id !== filters.categorieId)
        return false;
      if (
        filters.certificationId &&
        !p.certifications.some((c) => c.id === filters.certificationId)
      )
        return false;
      if (p.prix > filters.prixMax) return false;
      if (filters.disponibilite && p.disponibilite !== filters.disponibilite)
        return false;
      return true;
    });
  }, [filters]);

  return (
    <div className="space-y-6">
      <header className="space-y-2">
        <p className="text-xs font-semibold uppercase tracking-widest text-muted">
          Nos Produits
        </p>
        <h1 className="font-serif text-3xl font-bold text-charcoal md:text-4xl">
          Curated Terroir Wonders
        </h1>
        <p className="max-w-xl text-base leading-relaxed text-muted">
          Des trésors du terroir marocain sélectionnés auprès de coopératives
          authentiques — contactez directement via WhatsApp.
        </p>
      </header>

      <CategoryPills
        activeId={filters.categorieId}
        onChange={(id) => setFilters((f) => ({ ...f, categorieId: id }))}
        totalCount={mockProducts.length}
      />

      <div className="lg:hidden">
        <ProductFilters filters={filters} onChange={setFilters} />
      </div>

      <div className="flex flex-col gap-6 lg:flex-row">
        <ProductFilters filters={filters} onChange={setFilters} />
        <div className="min-w-0 flex-1 space-y-5">
          {filtered.length === 0 ? (
            <p className="rounded-2xl border border-dashed border-charcoal/20 bg-white p-8 text-center text-base text-muted">
              Aucun produit ne correspond à vos critères.
            </p>
          ) : (
            filtered.map((p) => <ProductCatalogCard key={p.id} produit={p} />)
          )}
        </div>
      </div>
    </div>
  );
}
