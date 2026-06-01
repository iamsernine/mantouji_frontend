"use client";

import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { logos } from "@/lib/brand";

function MerciContent() {
  const searchParams = useSearchParams();
  const ref = searchParams.get("id");
  const t = useTranslations("auth.merci");
  const tCommon = useTranslations("common");

  return (
    <div className="mx-auto max-w-lg px-4 py-12 text-center">
      <Image
        src={logos.fullcolor}
        alt={tCommon("brandAlt")}
        width={160}
        height={56}
        className="mx-auto mb-8 h-12 w-auto"
      />
      <h1 className="font-serif text-3xl text-burgundy">{t("title")}</h1>
      <p className="mt-4 font-light text-charcoal/70">{t("body")}</p>
      <p className="mt-3 text-sm text-charcoal/60">{t("emailNoteSim")}</p>
      {ref && (
        <p className="mt-4 text-xs uppercase tracking-widest text-sage">
          {t("reference")} {ref}
        </p>
      )}
      <div className="mt-10 flex flex-col gap-3">
        <Button asChild variant="outline">
          <Link href="/">{t("home")}</Link>
        </Button>
        <Button asChild variant="ghost">
          <Link href="/login">{t("signIn")}</Link>
        </Button>
      </div>
    </div>
  );
}

export default function CoopRegisterMerciPage() {
  const tCommon = useTranslations("common");
  return (
    <Suspense fallback={<p className="p-8 text-center text-charcoal/50">{tCommon("loading")}</p>}>
      <MerciContent />
    </Suspense>
  );
}
