"use client";

import { useTranslations } from "next-intl";

export type FooterLink = {
  label: string;
  href: string;
  external?: boolean;
};

export type FooterColumn = {
  title: string;
  links: FooterLink[];
};

/** @deprecated Use `useFooterColumns()` instead. */
export const footerColumns: FooterColumn[] = [];

export function useFooterColumns(): FooterColumn[] {
  const t = useTranslations("footer");

  return [
    {
      title: t("columns.explorer.title"),
      links: [
        { label: t("columns.explorer.produits"), href: "/produits" },
        { label: t("columns.explorer.cooperatives"), href: "/cooperatives" },
        { label: t("columns.explorer.regions"), href: "/regions" },
        { label: t("columns.explorer.onssa"), href: "/certifications" },
      ],
    },
    {
      title: t("columns.mantouji.title"),
      links: [
        { label: t("columns.mantouji.histoire"), href: "/a-propos" },
        { label: t("columns.mantouji.recherche"), href: "/recherche" },
        { label: t("columns.mantouji.compte"), href: "/compte" },
      ],
    },
    {
      title: t("columns.aide.title"),
      links: [
        { label: t("columns.aide.centre"), href: "/a-propos#aide" },
        { label: t("columns.aide.contact"), href: "/compte" },
        {
          label: t("columns.aide.whatsapp"),
          href: "https://wa.me/212612345678",
          external: true,
        },
      ],
    },
    {
      title: t("columns.legal.title"),
      links: [
        { label: t("columns.legal.mentions"), href: "/a-propos#mentions" },
        { label: t("columns.legal.confidentialite"), href: "/a-propos#confidentialite" },
        { label: t("columns.legal.conditions"), href: "/a-propos#conditions" },
        { label: t("columns.legal.cookies"), href: "/a-propos#cookies" },
      ],
    },
  ];
}
