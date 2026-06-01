import { Suspense } from "react";
import { LoadingFallback } from "@/components/i18n/LoadingFallback";

export default function RechercheLayout({ children }: { children: React.ReactNode }) {
  return (
    <Suspense fallback={<LoadingFallback messageKey="loadingSearch" />}>{children}</Suspense>
  );
}
