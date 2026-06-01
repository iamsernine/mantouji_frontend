"use client";

import type { MoroccoMapCode } from "@/data/morocco-admin-regions";
import { buildRegionProfile, type RegionProfile } from "@/data/region-profiles";
import { useTranslations } from "next-intl";

export function useRegionProfile(mapCode: MoroccoMapCode): RegionProfile {
  const t = useTranslations("regions");
  return buildRegionProfile(mapCode, t);
}
