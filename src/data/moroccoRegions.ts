import { mockRegions } from "@/data/mock-regions";
import type { MoroccoMapCode } from "@/data/morocco-admin-regions";
import {
  getRegionSlug,
  MOROCCO_ADMIN_REGIONS,
} from "@/data/morocco-admin-regions";
import type { Cooperative } from "@/types/cooperative";

export type RegionData = {
  /** URL slug from region name */
  id: string;
  mapCode: MoroccoMapCode;
  name: string;
  cooperativesCount: number;
  productsCount: number;
  color?: string;
  mockRegionId?: string;
};

export const MOROCCO_GEOJSON_URL = "/maps/morocco-regions.geojson";

/** Mercator framing for Morocco (WGS84) */
export const MOROCCO_PROJECTION_CONFIG = {
  center: [-6.8, 28.8] as [number, number],
  scale: 2350,
};

const REGION_ACCENTS: Partial<Record<MoroccoMapCode, string>> = {
  MA02: "#50652a",
  MA03: "#5d2a26",
  MA07: "#cc7a60",
  MA08: "#cfaa71",
  MA09: "#3d4f20",
};

export function buildMoroccoRegionsData(
  cooperatives: Cooperative[]
): Record<string, RegionData> {
  const coopByMock = new Map<string, number>();
  for (const c of cooperatives) {
    coopByMock.set(c.region.id, (coopByMock.get(c.region.id) ?? 0) + 1);
  }

  const productByMock = new Map(
    mockRegions.map((r) => [r.id, r.productCount] as const)
  );

  const lookup: Record<string, RegionData> = {};
  for (const admin of MOROCCO_ADMIN_REGIONS) {
    const mockId = admin.mockRegionId;
    lookup[admin.mapCode] = {
      id: getRegionSlug(admin),
      mapCode: admin.mapCode,
      name: admin.nom,
      cooperativesCount: mockId ? (coopByMock.get(mockId) ?? 0) : 0,
      productsCount: mockId ? (productByMock.get(mockId) ?? 0) : 0,
      color: REGION_ACCENTS[admin.mapCode],
      mockRegionId: mockId,
    };
  }
  return lookup;
}

export function getRegionFromGeoProperties(
  properties: Record<string, unknown> | null | undefined,
  lookup: Record<string, RegionData>
): RegionData | undefined {
  if (!properties) return undefined;
  const code =
    (properties.mapCode as string) ||
    (properties.id as string) ||
    (properties.id_ as string);
  if (code && lookup[code]) return lookup[code];
  const name = properties.name as string | undefined;
  if (name) {
    return Object.values(lookup).find(
      (r) => r.name.toLowerCase() === name.toLowerCase()
    );
  }
  return undefined;
}
