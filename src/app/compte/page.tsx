"use client";

import Link from "next/link";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { ClientAccountHome } from "@/components/account/ClientAccountHome";
import { useAuth } from "@/contexts/auth-context";
import { roleFromStored } from "@/lib/auth";

export default function ComptePage() {
  const router = useRouter();
  const { user, ready } = useAuth();
  const t = useTranslations("account");
  const tCommon = useTranslations("common");

  useEffect(() => {
    if (!ready || !user) return;
    const role = roleFromStored(user.role);
    if (role === "COOPERATIVE") {
      router.replace("/dashboard/cooperative/profil");
    } else if (role === "ADMIN") {
      router.replace("/dashboard/admin");
    }
  }, [ready, user, router]);

  if (!ready) {
    return <p className="py-12 text-center text-charcoal/60">{tCommon("loading")}</p>;
  }

  if (user && roleFromStored(user.role) !== "CLIENT") {
    return <p className="py-12 text-center text-charcoal/60">{tCommon("redirecting")}</p>;
  }

  if (!user) {
    return (
      <div className="mx-auto max-w-md space-y-6 py-12 text-center">
        <h1 className="font-serif text-3xl text-burgundy">{t("title")}</h1>
        <p className="text-charcoal/70">{t("guestPrompt")}</p>
        <Button asChild>
          <Link href="/login">{t("guestCta")}</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="py-8 md:py-12">
      <ClientAccountHome />
    </div>
  );
}
