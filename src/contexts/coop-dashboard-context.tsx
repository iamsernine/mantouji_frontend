"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import {
  createCoopProductRecord,
  loadCoopProducts,
  resetCoopProducts,
  saveCoopProducts,
  updateCoopProductRecord,
} from "@/lib/coop-product-storage";
import { getCooperative } from "@/lib/api-mock";
import type { CoopProductInput, CoopProductRecord } from "@/types/coop-dashboard";
import type { Cooperative } from "@/types/cooperative";

export const COOP_DASHBOARD_ID = "coop1";

type CoopDashboardContextValue = {
  coopId: string;
  cooperative: Cooperative | undefined;
  products: CoopProductRecord[];
  ready: boolean;
  createProduct: (input: CoopProductInput) => CoopProductRecord;
  updateProduct: (id: string, input: CoopProductInput) => void;
  deleteProduct: (id: string) => void;
  resetProducts: () => void;
};

const CoopDashboardContext = createContext<CoopDashboardContextValue | null>(null);

export function CoopDashboardProvider({
  children,
  coopId = COOP_DASHBOARD_ID,
}: {
  children: React.ReactNode;
  coopId?: string;
}) {
  const [products, setProducts] = useState<CoopProductRecord[]>([]);
  const [ready, setReady] = useState(false);
  const cooperative = getCooperative(coopId);

  useEffect(() => {
    setProducts(loadCoopProducts(coopId));
    setReady(true);
  }, [coopId]);

  const persist = useCallback(
    (next: CoopProductRecord[]) => {
      setProducts(next);
      saveCoopProducts(coopId, next);
    },
    [coopId]
  );

  const createProduct = useCallback(
    (input: CoopProductInput) => {
      const created = createCoopProductRecord(coopId, input);
      persist([created, ...products]);
      return created;
    },
    [coopId, persist, products]
  );

  const updateProduct = useCallback(
    (id: string, input: CoopProductInput) => {
      const existing = products.find((p) => p.id === id);
      if (!existing) return;
      const updated = updateCoopProductRecord(coopId, id, input, existing);
      persist(products.map((p) => (p.id === id ? updated : p)));
    },
    [coopId, persist, products]
  );

  const deleteProduct = useCallback(
    (id: string) => {
      persist(products.filter((p) => p.id !== id));
    },
    [persist, products]
  );

  const resetProducts = useCallback(() => {
    resetCoopProducts(coopId);
    const seeded = loadCoopProducts(coopId);
    setProducts(seeded);
  }, [coopId]);

  const value = useMemo(
    () => ({
      coopId,
      cooperative,
      products,
      ready,
      createProduct,
      updateProduct,
      deleteProduct,
      resetProducts,
    }),
    [
      coopId,
      cooperative,
      products,
      ready,
      createProduct,
      updateProduct,
      deleteProduct,
      resetProducts,
    ]
  );

  return (
    <CoopDashboardContext.Provider value={value}>
      {children}
    </CoopDashboardContext.Provider>
  );
}

export function useCoopDashboard() {
  const ctx = useContext(CoopDashboardContext);
  if (!ctx) {
    throw new Error("useCoopDashboard must be used within CoopDashboardProvider");
  }
  return ctx;
}
