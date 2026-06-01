"use client";

import { useTranslations } from "next-intl";
import { SlidersHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import type { Disponibilite } from "@/types/api";
import type { Categorie, Certification, Region } from "@/types/product";
import { cn } from "@/lib/utils";

export type ProductFiltersState = {
  search: string;
  regionId: string;
  categorieId: string;
  certificationId: string;
  prixMax: number;
  disponibilite: Disponibilite | "";
};

type ProductFiltersProps = {
  filters: ProductFiltersState;
  onChange: (filters: ProductFiltersState) => void;
  prixMaxRange?: number;
  categories: Categorie[];
  regions: Region[];
  certifications: Certification[];
};

const selectClassName =
  "flex h-11 w-full min-w-0 rounded-xl border border-charcoal/15 bg-white px-3 text-sm text-charcoal";

const labelClassName =
  "mb-1.5 block text-xs font-medium uppercase tracking-wide text-charcoal/70";

function FilterFields({
  filters,
  onChange,
  prixMaxRange = 200,
  categories,
  regions,
  certifications,
  layout = "vertical",
}: ProductFiltersProps & { layout?: "vertical" | "horizontal" }) {
  const t = useTranslations("products.filters");
  const tAvail = useTranslations("products.availability");
  const tCommon = useTranslations("common");
  const update = (patch: Partial<ProductFiltersState>) =>
    onChange({ ...filters, ...patch });

  const isHorizontal = layout === "horizontal";

  const fieldClass = (basis: string) =>
    cn(isHorizontal ? cn("min-w-0", basis) : "w-full");

  const resetButton = (
    <Button
      variant="ghost"
      type="button"
      className={cn(isHorizontal && "shrink-0 self-end")}
      onClick={() =>
        onChange({
          search: "",
          regionId: "",
          categorieId: "",
          certificationId: "",
          prixMax: prixMaxRange,
          disponibilite: "",
        })
      }
    >
      {t("reset")}
    </Button>
  );

  return (
    <div
      className={cn(
        isHorizontal
          ? "flex flex-col gap-4"
          : "flex flex-col gap-5",
      )}
    >
      <div
        className={cn(
          isHorizontal &&
            "flex flex-wrap items-end gap-x-4 gap-y-3",
        )}
      >
        <div className={fieldClass(isHorizontal ? "min-w-[12rem] flex-[2] basis-56" : "")}>
          <label className={labelClassName}>{t("search")}</label>
          <Input
            placeholder={t("searchPlaceholder")}
            value={filters.search}
            onChange={(e) => update({ search: e.target.value })}
            className="h-11"
          />
        </div>

        <div className={fieldClass(isHorizontal ? "min-w-[9rem] flex-1 basis-36" : "")}>
          <label className={labelClassName}>{t("region")}</label>
          <select
            className={selectClassName}
            value={filters.regionId}
            onChange={(e) => update({ regionId: e.target.value })}
          >
            <option value="">{t("allRegions")}</option>
            {regions.map((r) => (
              <option key={r.id} value={r.id}>
                {r.nom}
              </option>
            ))}
          </select>
        </div>

        <div className={fieldClass(isHorizontal ? "min-w-[9rem] flex-1 basis-36" : "")}>
          <label className={labelClassName}>{t("category")}</label>
          <select
            className={selectClassName}
            value={filters.categorieId}
            onChange={(e) => update({ categorieId: e.target.value })}
          >
            <option value="">{t("allCategories")}</option>
            {categories.map((c) => (
              <option key={c.id} value={c.id}>
                {c.icone} {c.nom}
              </option>
            ))}
          </select>
        </div>

        {!isHorizontal && (
          <>
            <div>
              <label className={labelClassName}>{t("certification")}</label>
              <select
                className={selectClassName}
                value={filters.certificationId}
                onChange={(e) => update({ certificationId: e.target.value })}
              >
                <option value="">{tCommon("allFemale")}</option>
                {certifications.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.nom}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className={labelClassName}>
                {t("priceMax", { amount: filters.prixMax })}
              </label>
              <input
                type="range"
                min={20}
                max={prixMaxRange}
                step={5}
                value={filters.prixMax}
                onChange={(e) => update({ prixMax: Number(e.target.value) })}
                className="w-full accent-burgundy"
              />
            </div>
            <div>
              <label className={labelClassName}>{t("availability")}</label>
              <select
                className={selectClassName}
                value={filters.disponibilite}
                onChange={(e) =>
                  update({
                    disponibilite: e.target.value as ProductFiltersState["disponibilite"],
                  })
                }
              >
                <option value="">{tCommon("allFemale")}</option>
                <option value="EN_STOCK">{tAvail("inStock")}</option>
                <option value="LIMITE">{tAvail("limited")}</option>
                <option value="RUPTURE">{tAvail("out")}</option>
              </select>
            </div>
          </>
        )}
      </div>

      {isHorizontal && (
        <div className="flex flex-wrap items-end gap-x-4 gap-y-3">
          <div className="min-w-[9rem] flex-1 basis-36">
            <label className={labelClassName}>{t("certification")}</label>
            <select
              className={selectClassName}
              value={filters.certificationId}
              onChange={(e) => update({ certificationId: e.target.value })}
            >
              <option value="">{tCommon("allFemale")}</option>
              {certifications.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.nom}
                </option>
              ))}
            </select>
          </div>

          <div className="min-w-[10rem] flex-1 basis-40">
            <label className={labelClassName}>{t("availability")}</label>
            <select
              className={selectClassName}
              value={filters.disponibilite}
              onChange={(e) =>
                update({
                  disponibilite: e.target.value as ProductFiltersState["disponibilite"],
                })
              }
            >
              <option value="">{tCommon("allFemale")}</option>
              <option value="EN_STOCK">{tAvail("inStock")}</option>
              <option value="LIMITE">{tAvail("limited")}</option>
              <option value="RUPTURE">{tAvail("out")}</option>
            </select>
          </div>

          <div className="min-w-[10rem] flex-[1.2] basis-44">
            <label className={labelClassName}>
              {t("priceMax", { amount: filters.prixMax })}
            </label>
            <input
              type="range"
              min={20}
              max={prixMaxRange}
              step={5}
              value={filters.prixMax}
              onChange={(e) => update({ prixMax: Number(e.target.value) })}
              className="mt-3 w-full accent-burgundy"
            />
          </div>

          {resetButton}
        </div>
      )}

      {!isHorizontal && resetButton}
    </div>
  );
}

export function ProductFilters(props: ProductFiltersProps) {
  const t = useTranslations("products.filters");

  return (
    <>
      <section className="hidden md:block">
        <h2 className="sr-only">{t("title")}</h2>
        <div className="border-y border-charcoal/10 bg-cream/50 py-4">
          <FilterFields {...props} layout="horizontal" />
        </div>
      </section>

      <div className="md:hidden">
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="outline" className="w-full">
              <SlidersHorizontal className="h-4 w-4" />
              {t("title")}
            </Button>
          </SheetTrigger>
          <SheetContent>
            <SheetHeader>
              <SheetTitle>{t("sheetTitle")}</SheetTitle>
            </SheetHeader>
            <FilterFields {...props} layout="vertical" />
          </SheetContent>
        </Sheet>
      </div>
    </>
  );
}

export const defaultFilters: ProductFiltersState = {
  search: "",
  regionId: "",
  categorieId: "",
  certificationId: "",
  prixMax: 200,
  disponibilite: "",
};
