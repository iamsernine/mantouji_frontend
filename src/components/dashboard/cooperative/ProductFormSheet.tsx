"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { mockCategories } from "@/data/mock-categories";
import type { CoopProductInput, CoopProductRecord } from "@/types/coop-dashboard";
import type { Disponibilite } from "@/types/api";

const selectClass =
  "flex h-11 w-full rounded-xl border border-charcoal/15 bg-white px-4 text-base text-charcoal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-burgundy/30";

const textareaClass =
  "min-h-[88px] w-full resize-y rounded-xl border border-charcoal/15 bg-white px-4 py-3 text-base text-charcoal placeholder:text-charcoal/45 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-burgundy/30";

function emptyForm(): CoopProductInput {
  return {
    nom: "",
    description: "",
    origine: "",
    composition: "",
    prix: 0,
    disponibilite: "EN_STOCK",
    categorieId: mockCategories[0]?.id ?? "c1",
    histoire: "",
  };
}

function fromProduct(product: CoopProductRecord): CoopProductInput {
  return {
    nom: product.nom,
    description: product.description,
    origine: product.origine,
    composition: product.composition,
    prix: product.prix,
    disponibilite: product.disponibilite,
    categorieId: product.categorie.id,
    histoire: product.histoire ?? "",
  };
}

type ProductFormSheetProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  product?: CoopProductRecord | null;
  onSubmit: (input: CoopProductInput) => void;
};

export function ProductFormSheet({
  open,
  onOpenChange,
  product,
  onSubmit,
}: ProductFormSheetProps) {
  const [form, setForm] = useState<CoopProductInput>(emptyForm);
  const [error, setError] = useState<string | null>(null);

  const isEdit = Boolean(product);

  useEffect(() => {
    if (open) {
      setForm(product ? fromProduct(product) : emptyForm());
      setError(null);
    }
  }, [open, product]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.nom.trim() || !form.description.trim()) {
      setError("Le nom et la description sont obligatoires.");
      return;
    }
    if (form.prix <= 0) {
      setError("Indiquez un prix supérieur à 0.");
      return;
    }
    onSubmit(form);
    onOpenChange(false);
  };

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="responsive" className="overflow-y-auto">
        <SheetHeader>
          <SheetTitle>{isEdit ? "Modifier le produit" : "Nouveau produit"}</SheetTitle>
        </SheetHeader>

        <form onSubmit={handleSubmit} className="mt-4 space-y-4 pb-8">
          <div>
            <label className="mb-2 block text-sm font-medium text-charcoal" htmlFor="nom">
              Nom du produit
            </label>
            <Input
              id="nom"
              value={form.nom}
              onChange={(e) => setForm((f) => ({ ...f, nom: e.target.value }))}
              placeholder="Ex. Dattes Aziza de Figuig"
              required
            />
          </div>

          <div>
            <label
              className="mb-2 block text-sm font-medium text-charcoal"
              htmlFor="description"
            >
              Description courte
            </label>
            <textarea
              id="description"
              className={textareaClass}
              value={form.description}
              onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
              placeholder="Résumé pour la fiche produit"
              required
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm font-medium text-charcoal" htmlFor="prix">
                Prix (MAD)
              </label>
              <Input
                id="prix"
                type="number"
                min={1}
                step={1}
                value={form.prix || ""}
                onChange={(e) =>
                  setForm((f) => ({ ...f, prix: Number(e.target.value) || 0 }))
                }
                required
              />
            </div>
            <div>
              <label
                className="mb-2 block text-sm font-medium text-charcoal"
                htmlFor="disponibilite"
              >
                Disponibilité
              </label>
              <select
                id="disponibilite"
                className={selectClass}
                value={form.disponibilite}
                onChange={(e) =>
                  setForm((f) => ({
                    ...f,
                    disponibilite: e.target.value as Disponibilite,
                  }))
                }
              >
                <option value="EN_STOCK">En stock</option>
                <option value="LIMITE">Stock limité</option>
                <option value="RUPTURE">Rupture</option>
              </select>
            </div>
          </div>

          <div>
            <label
              className="mb-2 block text-sm font-medium text-charcoal"
              htmlFor="categorie"
            >
              Catégorie
            </label>
            <select
              id="categorie"
              className={selectClass}
              value={form.categorieId}
              onChange={(e) => setForm((f) => ({ ...f, categorieId: e.target.value }))}
            >
              {mockCategories.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.icone} {c.nom}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-charcoal" htmlFor="origine">
              Origine
            </label>
            <Input
              id="origine"
              value={form.origine}
              onChange={(e) => setForm((f) => ({ ...f, origine: e.target.value }))}
              placeholder="Région, terroir"
            />
          </div>

          <div>
            <label
              className="mb-2 block text-sm font-medium text-charcoal"
              htmlFor="composition"
            >
              Composition
            </label>
            <Input
              id="composition"
              value={form.composition}
              onChange={(e) => setForm((f) => ({ ...f, composition: e.target.value }))}
              placeholder="Ingrédients, 100% naturel…"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-charcoal" htmlFor="histoire">
              Histoire (optionnel)
            </label>
            <textarea
              id="histoire"
              className={textareaClass}
              value={form.histoire}
              onChange={(e) => setForm((f) => ({ ...f, histoire: e.target.value }))}
              placeholder="Récit artisanal du produit"
            />
          </div>

          {error && <p className="text-sm text-burgundy">{error}</p>}

          <div className="flex flex-col gap-2 pt-2 sm:flex-row">
            <Button type="submit" className="w-full sm:flex-1">
              {isEdit ? "Enregistrer" : "Créer le produit"}
            </Button>
            <Button
              type="button"
              variant="outline"
              className="w-full sm:flex-1"
              onClick={() => onOpenChange(false)}
            >
              Annuler
            </Button>
          </div>
        </form>
      </SheetContent>
    </Sheet>
  );
}
