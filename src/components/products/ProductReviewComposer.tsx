"use client";

import { useMemo, useState } from "react";
import { useTranslations } from "next-intl";
import { Star } from "lucide-react";
import { useRouter } from "next/navigation";
import { createProductReview } from "@/lib/api";
import { resendVerificationEmail } from "@/lib/auth";
import { ApiRequestError } from "@/lib/api-client";
import { useApiErrorMessage } from "@/lib/i18n/api-error";
import { useAuth } from "@/contexts/auth-context";
import { useTopNotification } from "@/components/ui/top-notification";
import { cn } from "@/lib/utils";

export function ProductReviewComposer({ produitId }: { produitId: string }) {
  const router = useRouter();
  const { user, role, ready } = useAuth();
  const top = useTopNotification();
  const t = useTranslations("products.composer");
  const tToast = useTranslations("products.composer.toast");
  const tAuthToast = useTranslations("auth.toast");
  const getApiError = useApiErrorMessage();

  const [note, setNote] = useState(0);
  const [hover, setHover] = useState<number | null>(null);
  const [commentaire, setCommentaire] = useState("");
  const [busy, setBusy] = useState(false);

  const displayed = hover ?? note;

  const nextUrl = useMemo(() => `/produits/${produitId}#avis-composer`, [produitId]);

  const canReview = !!user && user.isVerified && role === "CLIENT";
  const gateMessage = useMemo(() => {
    if (!ready) return t("gateLoading");
    if (!user) return t("gateLogin");
    if (role !== "CLIENT") return t("gateRole");
    if (!user.isVerified) return t("gateVerify");
    return "";
  }, [ready, user, role, t]);

  async function handleSubmit() {
    if (busy) return;

    if (!user) {
      top.show({
        variant: "warning",
        title: tToast("loginRequired"),
        description: tToast("loginDesc"),
        actionLabel: tToast("loginAction"),
        onAction: () => router.push(`/login?next=${encodeURIComponent(nextUrl)}`),
      });
      return;
    }

    if (role !== "CLIENT") {
      top.show({
        variant: "warning",
        title: tToast("clientsOnly"),
        description: tToast("clientsOnlyDesc"),
        durationMs: 6500,
      });
      return;
    }

    if (!user.isVerified) {
      top.show({
        variant: "warning",
        title: tToast("unverified"),
        description: tToast("unverifiedDesc"),
        actionLabel: tToast("resendAction"),
        onAction: async () => {
          await resendVerificationEmail(user.email);
          top.show({
            variant: "success",
            title: tAuthToast("emailSentTitle"),
            description: tAuthToast("emailSentDesc"),
          });
        },
      });
      return;
    }

    if (note < 1 || note > 5) {
      top.show({
        variant: "warning",
        title: tToast("missingRating"),
        description: tToast("missingRatingDesc"),
        durationMs: 4500,
      });
      return;
    }

    try {
      setBusy(true);
      await createProductReview({
        produitId,
        note,
        commentaire: commentaire.trim() ? commentaire.trim() : undefined,
      });
      setNote(0);
      setHover(null);
      setCommentaire("");
      top.show({
        variant: "success",
        title: tToast("thanks"),
        description: tToast("published"),
        durationMs: 5000,
      });
      router.refresh();
    } catch (e) {
      if (e instanceof ApiRequestError) {
        if (e.status === 401) {
          top.show({
            variant: "warning",
            title: tToast("session"),
            description: tToast("sessionDesc"),
            actionLabel: tToast("loginAction"),
            onAction: () => router.push(`/login?next=${encodeURIComponent(nextUrl)}`),
          });
          return;
        }
        if (e.status === 403) {
          top.show({
            variant: "warning",
            title: tToast("forbidden"),
            description: tToast("forbiddenDesc"),
            actionLabel: tToast("resendAction"),
            onAction: async () => {
              await resendVerificationEmail(user.email);
              top.show({
                variant: "success",
                title: tAuthToast("emailSentTitle"),
                description: tAuthToast("emailSentDesc"),
              });
            },
          });
          return;
        }
        top.show({
          variant: "error",
          title: tToast("fail"),
          description: getApiError(e),
        });
        return;
      }
      top.show({
        variant: "error",
        title: tToast("unexpected"),
        description: tToast("retry"),
      });
    } finally {
      setBusy(false);
    }
  }

  return (
    <section className="rounded-2xl border border-charcoal/10 bg-white p-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="font-serif text-xl font-semibold text-charcoal">{t("title")}</h2>
          <p className="mt-1 text-sm text-charcoal/60">{t("subtitle")}</p>
        </div>
        {!canReview ? (
          <div className="rounded-full border border-charcoal/15 bg-cream px-3 py-1 text-xs font-semibold uppercase tracking-wider text-charcoal/70">
            {gateMessage}
          </div>
        ) : null}
      </div>

      <div className="mt-4 flex items-center gap-2">
        <div className="flex items-center gap-1">
          {Array.from({ length: 5 }).map((_, i) => {
            const value = i + 1;
            const active = value <= displayed;
            return (
              <button
                key={value}
                type="button"
                disabled={busy || !canReview}
                className="rounded-md p-1 disabled:opacity-40"
                onMouseEnter={() => setHover(value)}
                onMouseLeave={() => setHover(null)}
                onClick={() => setNote(value)}
                aria-label={t("starAria", { n: value })}
              >
                <Star
                  className={cn(
                    "h-6 w-6 transition-colors",
                    active ? "fill-gold text-gold" : "text-charcoal/20"
                  )}
                />
              </button>
            );
          })}
        </div>
        <span className="text-sm font-semibold text-charcoal/70">
          {note ? `${note}/5` : "—"}
        </span>
      </div>

      <div className="mt-4">
        <label className="text-sm font-semibold text-charcoal" htmlFor="avis-commentaire">
          {t("commentLabel")}
        </label>
        <textarea
          id="avis-commentaire"
          className="mt-2 w-full resize-none rounded-xl border border-charcoal/15 bg-white px-3 py-2 text-sm text-charcoal outline-none ring-0 placeholder:text-charcoal/40 focus:border-charcoal/30"
          rows={4}
          value={commentaire}
          onChange={(e) => setCommentaire(e.target.value)}
          placeholder={t("placeholder")}
          disabled={busy || !canReview}
        />
      </div>

      <div className="mt-4 flex items-center justify-between gap-3">
        <div className="text-xs text-charcoal/55">
          {user && !user.isVerified ? (
            <button
              type="button"
              className="font-semibold text-burgundy hover:underline disabled:opacity-60"
              disabled={busy}
              onClick={async () => {
                try {
                  setBusy(true);
                  await resendVerificationEmail(user.email);
                  top.show({
                    variant: "success",
                    title: tAuthToast("emailSentTitle"),
                    description: tAuthToast("emailSentDesc"),
                  });
                } catch {
                  top.show({
                    variant: "error",
                    title: tAuthToast("sendFailedTitle"),
                    description: tAuthToast("sendFailedDesc"),
                  });
                } finally {
                  setBusy(false);
                }
              }}
            >
              {t("resend")}
            </button>
          ) : (
            <span>{t("footerVerify")}</span>
          )}
        </div>
        <button
          type="button"
          disabled={busy || !ready}
          onClick={handleSubmit}
          className="rounded-xl bg-burgundy px-4 py-2 text-sm font-semibold text-white hover:bg-burgundy/90 disabled:opacity-60"
        >
          {busy ? t("publishing") : t("publish")}
        </button>
      </div>
    </section>
  );
}
