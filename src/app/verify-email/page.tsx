"use client";

import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useTranslations } from "next-intl";
import { Suspense, useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { useApiErrorMessage } from "@/lib/i18n/api-error";
import { verifyEmail } from "@/lib/auth";
import { logos } from "@/lib/brand";
import { LoadingFallback } from "@/components/i18n/LoadingFallback";

type Status = "loading" | "success" | "error";

function VerifyEmailContent() {
  const searchParams = useSearchParams();
  const token = searchParams.get("token") ?? "";
  const t = useTranslations("auth.verify");
  const tCommon = useTranslations("common");
  const getApiError = useApiErrorMessage();
  const [status, setStatus] = useState<Status>("loading");
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (!token) {
      setStatus("error");
      setMessage(t("invalidToken"));
      return;
    }

    let cancelled = false;
    (async () => {
      try {
        await verifyEmail(token);
        if (!cancelled) {
          setStatus("success");
          setMessage(t("successBody"));
        }
      } catch (err) {
        if (cancelled) return;
        setStatus("error");
        setMessage(getApiError(err));
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [token, t, getApiError]);

  return (
    <div className="mx-auto flex max-w-md flex-col px-4 py-12 pb-24">
      <Image
        src={logos.fullcolor}
        alt={tCommon("brandAlt")}
        width={180}
        height={64}
        className="mb-8 h-14 w-auto"
      />
      <div className="rounded-2xl border border-charcoal/10 bg-white p-6">
        <h1 className="font-serif text-2xl text-burgundy">
          {status === "loading"
            ? t("loadingTitle")
            : status === "success"
              ? t("successTitle")
              : t("errorTitle")}
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-charcoal/70">
          {status === "loading" ? t("loadingBody") : message}
        </p>
        <div className="mt-6 flex flex-col gap-3">
          {status === "success" ? (
            <Button asChild className="w-full">
              <Link href="/login">{t("signIn")}</Link>
            </Button>
          ) : null}
          {status === "error" ? (
            <>
              <Button asChild className="w-full">
                <Link href="/login?registered=1">{t("resendFromLogin")}</Link>
              </Button>
              <Button asChild variant="outline" className="w-full">
                <Link href="/register">{t("createAccount")}</Link>
              </Button>
            </>
          ) : null}
        </div>
      </div>
    </div>
  );
}

export default function VerifyEmailPage() {
  return (
    <Suspense fallback={<LoadingFallback messageKey="loadingConfirm" />}>
      <VerifyEmailContent />
    </Suspense>
  );
}
