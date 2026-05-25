import { images } from "@/lib/images";
import type { MoroccoMapCode } from "@/data/morocco-admin-regions";
import type { Region } from "@/types/product";

export type RegionWithMeta = Region & {
  mapCode: MoroccoMapCode;
  imageUrl: string;
  productCount: number;
};

export const mockRegions: RegionWithMeta[] = [
  {
    id: "r1",
    mapCode: "MA02",
    nom: "Oriental",
    description: "Terres arides et oasis, berceau du cumin et des dattes de qualité.",
    imageUrl: images.regions.r1,
    productCount: 2,
  },
  {
    id: "r2",
    mapCode: "MA09",
    nom: "Souss-Massa",
    description: "Côte atlantique et arganiers, patrimoine de l'huile d'argan.",
    imageUrl: images.regions.r2,
    productCount: 1,
  },
  {
    id: "r3",
    mapCode: "MA08",
    nom: "Drâa-Tafilalet",
    description: "Palmeraies et ksour, terroir des dattes et du miel de montagne.",
    imageUrl: images.regions.r3,
    productCount: 2,
  },
  {
    id: "r4",
    mapCode: "MA03",
    nom: "Fès-Meknès",
    description: "Plaines fertiles et montagnes de l'Atlas, huiles et épices.",
    imageUrl: images.regions.r4,
    productCount: 1,
  },
  {
    id: "r5",
    mapCode: "MA07",
    nom: "Marrakech-Safi",
    description: "Vallées et cultures florales, eau de rose et artisanat.",
    imageUrl: images.regions.r5,
    productCount: 1,
  },
];
