import Image from "next/image";
import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { CoopRegistrationForm } from "@/components/auth/CoopRegistrationForm";
import { logos } from "@/lib/brand";

export default async function CoopRegisterPage() {
  const t = await getTranslations("auth.registerCoop");
  const tCommon = await getTranslations("common");

  return (
    <div className="mx-auto max-w-lg px-4 py-8 pb-24">
      <Link href="/">
        <Image
          src={logos.fullcolor}
          alt={tCommon("brandAlt")}
          width={160}
          height={56}
          className="mb-8 h-12 w-auto"
        />
      </Link>
      <h1 className="font-serif text-3xl text-burgundy">{t("title")}</h1>
      <p className="mt-2 font-light text-charcoal/70">{t("subtitle")}</p>
      <div className="mt-8">
        <CoopRegistrationForm />
      </div>
      <p className="mt-8 text-center text-sm text-charcoal/60">
        {t("clientLink")}{" "}
        <Link href="/register" className="font-medium text-burgundy">
          {t("clientCta")}
        </Link>
      </p>
    </div>
  );
}
