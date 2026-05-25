import { ProductCatalogCard } from "@/components/products/ProductCatalogCard";
import { EmptyState } from "@/components/ui/EmptyState";
import { PageHeader } from "@/components/ui/PageHeader";
import { mockProducts } from "@/data/mock-products";
import { MOCK_FAVORITE_IDS } from "@/lib/favorites";

export default function FavorisPage() {
  const favorites = mockProducts.filter((p) => MOCK_FAVORITE_IDS.includes(p.id));

  return (
    <div className="space-y-8">
      <PageHeader
        title="Mes favoris"
        description="Une sélection de vos trésors du terroir marocain, sauvegardés pour leur authenticité."
      />

      {favorites.length === 0 ? (
        <EmptyState
          title="Aucun produit enregistré"
          description="Parcourez le catalogue et ajoutez vos coups de cœur du terroir."
        />
      ) : (
        <div className="space-y-5">
          {favorites.map((p) => (
            <ProductCatalogCard key={p.id} produit={p} variant="favorite" />
          ))}
        </div>
      )}
    </div>
  );
}
