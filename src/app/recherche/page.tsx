"use client";

import { useMemo, useState, useEffect } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { Search } from "lucide-react";
import { ProductCatalogCard } from "@/components/products/ProductCatalogCard";
import { CategoryPills } from "@/components/products/CategoryPills";
import { EmptyState } from "@/components/ui/EmptyState";
import { PageHeader } from "@/components/ui/PageHeader";
import { Input } from "@/components/ui/input";
import { mockProducts } from "@/data/mock-products";

export default function RecherchePage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const initialQ = searchParams.get("q") ?? "";
  const [query, setQuery] = useState(initialQ);
  const [categorieId, setCategorieId] = useState("");

  useEffect(() => {
    setQuery(searchParams.get("q") ?? "");
  }, [searchParams]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return mockProducts.filter((p) => {
      if (categorieId && p.categorie.id !== categorieId) return false;
      if (!q) return true;
      return (
        p.nom.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.cooperative.region.nom.toLowerCase().includes(q)
      );
    });
  }, [query, categorieId]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = query.trim();
    router.push(q ? `/recherche?q=${encodeURIComponent(q)}` : "/recherche");
  };

  return (
    <div className="space-y-6">
      <form onSubmit={handleSubmit} className="relative">
        <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-charcoal/40" />
        <Input
          type="search"
          placeholder="Rechercher un produit, une région..."
          className="h-12 pl-12"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </form>

      <PageHeader
        title={query ? `Résultats pour : ${query}` : "Recherche"}
        description={`${filtered.length} produit${filtered.length !== 1 ? "s" : ""} trouvé${filtered.length !== 1 ? "s" : ""}`}
      />

      <CategoryPills
        activeId={categorieId}
        onChange={setCategorieId}
        totalCount={mockProducts.length}
      />

      {filtered.length === 0 ? (
        <EmptyState
          title="Aucun résultat"
          description="Essayez un autre mot-clé ou explorez le catalogue complet."
          actionLabel="Voir tout le catalogue"
          actionHref="/produits"
        />
      ) : (
        <div className="space-y-5">
          {filtered.map((p) => (
            <ProductCatalogCard key={p.id} produit={p} />
          ))}
        </div>
      )}
    </div>
  );
}
