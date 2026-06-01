"use client";

import { useMemo, useState, useEffect } from "react";
import { useTranslations } from "next-intl";
import { useSearchParams, useRouter } from "next/navigation";
import { Search } from "lucide-react";
import { ProductCatalogCard } from "@/components/products/ProductCatalogCard";
import { CategoryPills } from "@/components/products/CategoryPills";
import { EmptyState } from "@/components/ui/EmptyState";
import { PageHeader } from "@/components/ui/PageHeader";
import { Input } from "@/components/ui/input";
import { getCategories, getProducts } from "@/lib/api";
import type { Categorie, Produit } from "@/types/product";

export default function RecherchePage() {
  const t = useTranslations("pages.search");
  const tCommon = useTranslations("common");
  const searchParams = useSearchParams();
  const router = useRouter();
  const initialQ = searchParams.get("q") ?? "";
  const [query, setQuery] = useState(initialQ);
  const [categorieId, setCategorieId] = useState("");
  const [products, setProducts] = useState<Produit[]>([]);
  const [categories, setCategories] = useState<Categorie[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setQuery(searchParams.get("q") ?? "");
  }, [searchParams]);

  useEffect(() => {
    const q = searchParams.get("q") ?? "";
    setLoading(true);
    Promise.all([getProducts({ search: q || undefined }), getCategories()])
      .then(([productsRes, categoriesRes]) => {
        setProducts(productsRes.data);
        setCategories(categoriesRes.data);
      })
      .finally(() => setLoading(false));
  }, [searchParams]);

  const filtered = useMemo(() => {
    return products.filter((p) => {
      if (categorieId && p.categorie.id !== categorieId) return false;
      const q = query.trim().toLowerCase();
      if (!q) return true;
      return p.nom.toLowerCase().includes(q) || p.description.toLowerCase().includes(q);
    });
  }, [products, query, categorieId]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = query.trim();
    router.push(q ? `/recherche?q=${encodeURIComponent(q)}` : "/recherche");
  };

  return (
    <div className="space-y-6">
      <form
        onSubmit={handleSubmit}
        className="flex w-full items-center gap-3 border-b border-burgundy/30 pb-1 focus-within:border-burgundy/60"
      >
        <Search className="h-5 w-5 shrink-0 stroke-1 text-charcoal/50" />
        <Input
          type="search"
          placeholder={t("placeholder")}
          className="h-12 flex-1 border-0 bg-transparent px-0 shadow-none focus-visible:ring-0"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </form>

      <PageHeader
        title={query ? t("resultsTitle", { query }) : t("title")}
        description={t("count", { count: filtered.length })}
      />

      <CategoryPills
        categories={categories}
        selectedId={categorieId}
        onSelect={setCategorieId}
        totalCount={products.length}
      />

      {loading ? (
        <p className="text-center text-charcoal/60">{tCommon("loadingSearch")}</p>
      ) : filtered.length === 0 ? (
        <EmptyState
          title={t("emptyTitle")}
          description={t("emptyDescription")}
          actionLabel={t("emptyAction")}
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
