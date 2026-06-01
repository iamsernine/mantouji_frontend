import { getTranslations } from "next-intl/server";
import { OnssaBureauMobileChrome } from "@/components/dashboard/onssa/OnssaBureauMobileChrome";

export default async function OnssaBureauLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const tPanel = await getTranslations("onssa.panel");
  const tBureau = await getTranslations("onssa.bureau");

  return (
    <div className="min-h-[100dvh] bg-cream">
      <OnssaBureauMobileChrome />
      <div className="hidden border-b border-olive/20 bg-olive/10 px-4 py-4 sm:block sm:px-8">
        <p className="text-xs font-medium uppercase tracking-widest text-olive">
          {tPanel("eyebrow")}
        </p>
        <p className="font-serif text-lg text-charcoal">{tBureau("mobileTitle")}</p>
      </div>
      <div className="mx-auto max-w-5xl px-4 py-6 sm:px-8 sm:py-8">{children}</div>
    </div>
  );
}
