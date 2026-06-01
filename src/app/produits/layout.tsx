import { Suspense } from "react";
import { LoadingFallback } from "@/components/i18n/LoadingFallback";

export default function ProduitsLayout({ children }: { children: React.ReactNode }) {
  return (
    <Suspense fallback={<LoadingFallback messageKey="loadingCatalog" />}>{children}</Suspense>
  );
}
