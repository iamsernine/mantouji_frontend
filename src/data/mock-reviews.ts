import type { Avis } from "@/types/product";

export const mockReviewsByProduct: Record<string, Avis[]> = {
  p1: [
    {
      id: "a1",
      auteur: "Fatima B.",
      note: 5,
      commentaire:
        "Dattes fondantes, goût authentique de Figuig. On sent le terroir dans chaque bouchée.",
      date: "2026-03-12",
    },
    {
      id: "a2",
      auteur: "Karim E.",
      note: 4,
      commentaire: "Excellent rapport qualité-prix, livraison locale rapide.",
      date: "2026-02-28",
    },
  ],
  p2: [
    {
      id: "a3",
      auteur: "Sanaa M.",
      note: 5,
      commentaire:
        "Huile d'argan pure, parfum délicat. Parfaite pour la cuisine et les soins.",
      date: "2026-04-01",
    },
  ],
  p3: [
    {
      id: "a4",
      auteur: "Youssef A.",
      note: 5,
      commentaire: "Miel de montagne intense, couleur ambrée magnifique.",
      date: "2026-01-15",
    },
    {
      id: "a5",
      auteur: "Laila H.",
      note: 4,
      commentaire: "Texture crémeuse, idéal au petit-déjeuner.",
      date: "2025-12-20",
    },
  ],
  p4: [
    {
      id: "a6",
      auteur: "Nadia R.",
      note: 5,
      commentaire: "Couscous artisanal qui se détache parfaitement à la cuisson.",
      date: "2026-03-05",
    },
  ],
  p5: [
    {
      id: "a7",
      auteur: "Omar T.",
      note: 4,
      commentaire: "Cumin parfumé, indispensable pour les tajines.",
      date: "2026-02-10",
    },
  ],
  p6: [
    {
      id: "a8",
      auteur: "Imane Z.",
      note: 5,
      commentaire: "Eau de rose authentique, parfum floral durable.",
      date: "2026-04-08",
    },
  ],
  p7: [
    {
      id: "a9",
      auteur: "Hassan K.",
      note: 5,
      commentaire: "Huile d'olive fruitée, pressée à froid, goût équilibré.",
      date: "2026-03-22",
    },
  ],
  p8: [
    {
      id: "a10",
      auteur: "Amina S.",
      note: 5,
      commentaire: "Safran intense, quelques pistils suffisent pour parfumer tout le plat.",
      date: "2026-04-02",
    },
  ],
  p9: [
    {
      id: "a11",
      auteur: "Rachid M.",
      note: 4,
      commentaire: "Amandes croquantes, parfaites pour le petit-déjeuner berbère.",
      date: "2026-02-18",
    },
  ],
  p10: [
    {
      id: "a12",
      auteur: "Salma D.",
      note: 5,
      commentaire: "Figues moelleuses, goût soleil et montagne réunis.",
      date: "2026-03-30",
    },
  ],
};
