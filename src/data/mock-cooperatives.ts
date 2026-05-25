import { images } from "@/lib/images";
import { mockRegions } from "./mock-regions";
import type { Cooperative } from "@/types/cooperative";

const region = (id: string) => mockRegions.find((r) => r.id === id)!;
const logo = (id: keyof typeof images.cooperatives) => images.cooperatives[id];

export const mockCooperatives: Cooperative[] = [
  {
    id: "coop1",
    nomCooperative: "Coopérative Aziza de Figuig",
    description:
      "Productrice de dattes et couscous artisanal dans la palmeraie historique de Figuig.",
    histoire:
      "Fondée en 2008 par des femmes de la palmeraie, la coopérative Aziza valorise le savoir-faire transmis de génération en génération. Chaque récolte est triée à la main pour préserver la qualité des dattes Aziza.",
    telephone: "+212612345678",
    whatsapp: "212612345678",
    siteWeb: "https://aziza-figuig.ma",
    logoUrl: logo("coop1"),
    region: region("r3"),
  },
  {
    id: "coop2",
    nomCooperative: "Targantine du Souss",
    description:
      "Coopérative féminine d'huile d'argan pressée à froid dans la région d'Agadir.",
    histoire:
      "Les femmes de Targantine perpétuent l'art ancestral de l'argan depuis plus de trois siècles. Leur huile est extraite selon des méthodes traditionnelles respectueuses de l'écosystème.",
    telephone: "+212698765432",
    whatsapp: "212698765432",
    logoUrl: logo("coop2"),
    region: region("r2"),
  },
  {
    id: "coop3",
    nomCooperative: "Ruchers de Talsint",
    description: "Apiculteurs de montagne produisant un miel rare aux notes florales.",
    histoire:
      "Nichée dans les contreforts de l'Atlas oriental, cette coopérative transhumante suit les floraisons saisonnières pour offrir un miel pur et non pasteurisé.",
    telephone: "+212655443322",
    whatsapp: "212655443322",
    logoUrl: logo("coop3"),
    region: region("r1"),
  },
  {
    id: "coop4",
    nomCooperative: "Épices de l'Oriental",
    description: "Cultivateurs de cumin et épices du terroir oriental.",
    histoire:
      "Depuis les oasis de Jerada, nos membres cultivent le cumin dans le respect des sols et des cycles naturels, sans engrais chimiques.",
    telephone: "+212677889900",
    whatsapp: "212677889900",
    logoUrl: logo("coop4"),
    region: region("r1"),
  },
  {
    id: "coop5",
    nomCooperative: "Roses de Kelaat M'Gouna",
    description: "Distillation traditionnelle d'eau de rose de la vallée des roses.",
    histoire:
      "Chaque printemps, la vallée s'emplit du parfum des roses de Damas. Notre coopérative distille l'eau florale dans des alambics en cuivre selon un rituel séculaire.",
    telephone: "+212644556677",
    whatsapp: "212644556677",
    logoUrl: logo("coop5"),
    region: region("r5"),
  },
  {
    id: "coop6",
    nomCooperative: "Oléa Beni Tadjit",
    description: "Producteurs d'huile d'olive extra vierge de la plaine de Tadla.",
    histoire:
      "Beni Tadjit réunit des petits producteurs autour d'une huilerie commune pour garantir une extraction à froid et une traçabilité totale.",
    telephone: "+212633221100",
    whatsapp: "212633221100",
    logoUrl: logo("coop6"),
    region: region("r4"),
  },
];
