import type { MoroccoMapCode } from "@/data/morocco-admin-regions";

export type RegionProfile = {
  mapCode: MoroccoMapCode;
  intro: string;
};

type RegionIntroTranslator = (key: `regionIntros.${MoroccoMapCode}`) => string;

export function getRegionIntro(
  mapCode: MoroccoMapCode,
  t: RegionIntroTranslator
): string {
  return t(`regionIntros.${mapCode}`);
}

export function buildRegionProfile(
  mapCode: MoroccoMapCode,
  t: RegionIntroTranslator
): RegionProfile {
  return {
    mapCode,
    intro: getRegionIntro(mapCode, t),
  };
}
