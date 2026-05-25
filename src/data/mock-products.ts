import { images } from "@/lib/images";
import { mockCategories } from "./mock-categories";
import { mockCertifications } from "./mock-certifications";
import { mockCooperatives } from "./mock-cooperatives";
import { mockReviewsByProduct } from "./mock-reviews";
import type { Produit } from "@/types/product";

const cat = (id: string) => mockCategories.find((c) => c.id === id)!;
const cert = (...ids: string[]) =>
  mockCertifications.filter((c) => ids.includes(c.id));
const coop = (id: string) => {
  const c = mockCooperatives.find((x) => x.id === id)!;
  return {
    id: c.id,
    nomCooperative: c.nomCooperative,
    logoUrl: c.logoUrl,
    region: c.region,
    description: c.description,
  };
};

const media = (
  productId: keyof typeof images.products,
  alt: string,
  extra?: { id: string; alt: string }[]
) => {
  const urls = images.products[productId];
  const list = urls.map((url, i) => ({
    id: `m-${productId}-${i}`,
    url,
    alt: i === 0 ? alt : extra?.[i - 1]?.alt ?? alt,
    type: "image" as const,
  }));
  return list;
};

export const mockProducts: Produit[] = [
  {
    id: "p1",
    nom: "Dattes Aziza de Figuig",
    description:
      "Dattes Medjool sélectionnées à la main dans la palmeraie de Figuig, douceur caramel et texture fondante.",
    origine: "Palmeraie de Figuig, Drâa-Tafilalet",
    composition: "100% dattes Medjool séchées naturellement",
    prix: 120,
    disponibilite: "EN_STOCK",
    categorie: cat("c1"),
    cooperative: coop("coop1"),
    regionId: "r3",
    medias: media("p1", "Dattes Aziza de Figuig", [
      { id: "m1b", alt: "Palmeraie de Figuig" },
    ]),
    certifications: cert("cert1"),
    avis: mockReviewsByProduct.p1,
    histoire:
      "Les dattes Aziza sont récoltées à maturité dans les palmeraies centenaires de Figuig, classées au patrimoine mondial de l'UNESCO.",
  },
  {
    id: "p2",
    nom: "Huile d'Argan du Souss",
    description:
      "Huile d'argan alimentaire pressée à froid, notes noisettes et amandes, idéale en finition.",
    origine: "Souss-Massa, coopératives féminines",
    composition: "100% amandes d'argan grillées et pressées à froid",
    prix: 180,
    disponibilite: "EN_STOCK",
    categorie: cat("c2"),
    cooperative: coop("coop2"),
    regionId: "r2",
    medias: media("p2", "Huile d'Argan du Souss"),
    certifications: cert("cert1"),
    avis: mockReviewsByProduct.p2,
    histoire:
      "Chaque litre soutient l'autonomie économique des femmes berbères du Souss qui perpétuent l'art de l'argan.",
  },
  {
    id: "p3",
    nom: "Miel de Talsint",
    description:
      "Miel de montagne aux arômes floraux intenses, récolté en transhumance dans l'Atlas oriental.",
    origine: "Talsint, Oriental",
    composition: "100% miel brut non pasteurisé",
    prix: 95,
    disponibilite: "LIMITE",
    categorie: cat("c3"),
    cooperative: coop("coop3"),
    regionId: "r1",
    medias: media("p3", "Miel de Talsint"),
    certifications: cert("cert1"),
    avis: mockReviewsByProduct.p3,
    histoire:
      "Les ruchers suivent les floraisons de thym et de lavande de montagne pour un miel unique chaque saison.",
  },
  {
    id: "p4",
    nom: "Couscous artisanal de Figuig",
    description:
      "Semoule de blé dur roulée à la main, grain moyen parfait pour les tajines familiaux.",
    origine: "Figuig, Drâa-Tafilalet",
    composition: "Blé dur 100%, séchage naturel au soleil",
    prix: 45,
    disponibilite: "EN_STOCK",
    categorie: cat("c4"),
    cooperative: coop("coop1"),
    regionId: "r3",
    medias: media("p4", "Couscous artisanal de Figuig"),
    certifications: cert("cert1"),
    avis: mockReviewsByProduct.p4,
    histoire:
      "Le couscous est roulé sur des tamis en bois de palmier selon une méthode transmise par les grand-mères de la coopérative.",
  },
  {
    id: "p5",
    nom: "Cumin de l'Oriental",
    description:
      "Graines de cumin torréfiées lentement, parfum intense et notes citronnées.",
    origine: "Jerada, Oriental",
    composition: "100% graines de cumin entières",
    prix: 35,
    disponibilite: "EN_STOCK",
    categorie: cat("c5"),
    cooperative: coop("coop4"),
    regionId: "r1",
    medias: media("p5", "Cumin de l'Oriental"),
    certifications: cert("cert1"),
    avis: mockReviewsByProduct.p5,
    histoire:
      "Le cumin de Jerada est récolté à la main dans les oasis, puis séché au soleil du désert oriental.",
  },
  {
    id: "p6",
    nom: "Eau de rose de Kelaat M'Gouna",
    description:
      "Hydrolat de roses de Damas distillé en cuivre, parfum floral pur et apaisant.",
    origine: "Vallée des roses, Marrakech-Safi",
    composition: "Eau florale de Rosa damascena, sans alcool ajouté",
    prix: 75,
    disponibilite: "EN_STOCK",
    categorie: cat("c6"),
    cooperative: coop("coop5"),
    regionId: "r5",
    medias: media("p6", "Eau de rose de Kelaat M'Gouna"),
    certifications: cert("cert1"),
    avis: mockReviewsByProduct.p6,
    histoire:
      "Distillée au lever du soleil pendant la fête des roses, chaque flacon capture l'essence de la vallée.",
  },
  {
    id: "p7",
    nom: "Huile d'olive Beni Tadjit",
    description:
      "Huile d'olive extra vierge, fruitée et légèrement poivrée, extraction à froid.",
    origine: "Plaine de Beni Tadjit, Fès-Meknès",
    composition: "100% olives Picholine marocaine, acidité < 0,8%",
    prix: 110,
    disponibilite: "EN_STOCK",
    categorie: cat("c2"),
    cooperative: coop("coop6"),
    regionId: "r4",
    medias: media("p7", "Huile d'olive Beni Tadjit"),
    certifications: cert("cert1"),
    avis: mockReviewsByProduct.p7,
    histoire:
      "Les olives sont pressées dans les 24 heures suivant la récolte pour préserver les polyphénols et la fraîcheur.",
  },
  {
    id: "p8",
    nom: "Safran de Taliouine",
    description:
      "Filaments de safran pur, récoltés à la main au lever du jour dans le Haut Atlas.",
    origine: "Taliouine, Marrakech-Safi",
    composition: "100% stigmates de Crocus sativus séchés",
    prix: 320,
    disponibilite: "LIMITE",
    categorie: cat("c5"),
    cooperative: coop("coop3"),
    regionId: "r5",
    medias: media("p8", "Safran de Taliouine"),
    certifications: cert("cert1"),
    avis: mockReviewsByProduct.p8,
    histoire:
      "Chaque fleur est égrainée manuellement par les femmes de la coopérative, un travail patient qui donne l'or rouge du Maroc.",
  },
  {
    id: "p9",
    nom: "Amandes douces du Rif",
    description:
      "Amandes entières, grillées lentement, croquantes et légèrement beurrées.",
    origine: "Rif, Tanger-Tétouan-Al Hoceïma",
    composition: "100% amandes décortiquées, sans sel ajouté",
    prix: 85,
    disponibilite: "EN_STOCK",
    categorie: cat("c1"),
    cooperative: coop("coop4"),
    regionId: "r1",
    medias: media("p9", "Amandes douces du Rif"),
    certifications: cert("cert1"),
    avis: mockReviewsByProduct.p9,
    histoire:
      "Les amandiers du Rif sont cultivés en terrasses selon des pratiques agroforestières respectueuses de la biodiversité.",
  },
  {
    id: "p10",
    nom: "Figues séchées du Rif",
    description:
      "Figues blanches séchées au soleil, chair fondante et notes de miel.",
    origine: "Chefchaouen, Rif",
    composition: "100% figues entières séchées naturellement",
    prix: 55,
    disponibilite: "EN_STOCK",
    categorie: cat("c1"),
    cooperative: coop("coop6"),
    regionId: "r1",
    medias: media("p10", "Figues séchées du Rif"),
    certifications: cert("cert1"),
    avis: mockReviewsByProduct.p10,
    histoire:
      "Étendues sur des nattes de palmier, les figues sèchent lentement dans l'air frais des montagnes du Rif.",
  },
];
