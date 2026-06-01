"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { ArrowLeft } from "lucide-react";
import { DashboardSection } from "@/components/dashboard/DashboardSection";
import { deleteMyReview, getMyReviews, updateMyReview, type MyReview } from "@/lib/api";
import { useApiErrorMessage } from "@/lib/i18n/api-error";
import { Button } from "@/components/ui/button";
import { useTopNotification } from "@/components/ui/top-notification";
import { cn } from "@/lib/utils";

export function ClientReviewsPage() {
  const t = useTranslations("account.reviews");
  const tAccount = useTranslations("account");
  const tCommon = useTranslations("common");
  const getApiError = useApiErrorMessage();
  const top = useTopNotification();
  const [reviews, setReviews] = useState<MyReview[]>([]);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [editing, setEditing] = useState<MyReview | null>(null);
  const [editNote, setEditNote] = useState(5);
  const [editComment, setEditComment] = useState("");

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const { data } = await getMyReviews();
      setReviews(data);
    } catch {
      setReviews([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  const handleDelete = async (id: string) => {
    if (!window.confirm(t("confirmDelete"))) return;
    setBusy(true);
    try {
      await deleteMyReview(id);
      setReviews((prev) => prev.filter((r) => r.id !== id));
      if (editing?.id === id) setEditing(null);
      top.show({ variant: "success", title: t("toastDeleted") });
    } catch (err) {
      top.show({ variant: "error", title: t("toastError"), description: getApiError(err) });
    } finally {
      setBusy(false);
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    setBusy(true);
    try {
      await updateMyReview(editing.id, {
        note: editNote,
        commentaire: editComment.trim() || null,
      });
      await load();
      setEditing(null);
      top.show({ variant: "success", title: t("toastUpdated") });
    } catch (err) {
      top.show({ variant: "error", title: t("toastError"), description: getApiError(err) });
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="mx-auto max-w-lg space-y-6">
      <Link
        href="/compte"
        className="inline-flex items-center gap-2 text-sm font-medium text-burgundy"
      >
        <ArrowLeft className="h-4 w-4" />
        {tAccount("title")}
      </Link>

      <DashboardSection title={t("title")} description={t("desc")}>
        {loading ? (
          <p className="text-sm text-charcoal/55">{tCommon("loading")}</p>
        ) : reviews.length === 0 ? (
          <p className="text-sm text-charcoal/55">
            {t("empty")}{" "}
            <Link href="/produits" className="text-burgundy hover:underline">
              {t("browse")}
            </Link>
          </p>
        ) : editing ? (
          <form onSubmit={(e) => void handleSave(e)} className="space-y-4">
            <p className="font-medium text-charcoal">{editing.produitNom}</p>
            <div className="flex flex-wrap gap-2">
              {[1, 2, 3, 4, 5].map((n) => (
                <button
                  key={n}
                  type="button"
                  onClick={() => setEditNote(n)}
                  className={cn(
                    "rounded-lg border px-3 py-1.5 text-sm",
                    editNote === n
                      ? "border-burgundy bg-burgundy/10 text-burgundy"
                      : "border-charcoal/15"
                  )}
                >
                  {n} ★
                </button>
              ))}
            </div>
            <textarea
              value={editComment}
              onChange={(e) => setEditComment(e.target.value)}
              rows={4}
              className="w-full rounded-xl border border-charcoal/15 px-4 py-3 text-sm"
            />
            <div className="flex gap-2">
              <Button type="submit" disabled={busy}>
                {tCommon("save")}
              </Button>
              <Button type="button" variant="ghost" onClick={() => setEditing(null)}>
                {tCommon("cancel")}
              </Button>
            </div>
          </form>
        ) : (
          <ul className="space-y-3">
            {reviews.map((r) => (
              <li key={r.id} className="rounded-2xl border border-charcoal/10 bg-cream/30 p-4">
                <Link href={`/produits/${r.produitId}`} className="text-sm font-medium text-burgundy">
                  {r.produitNom}
                </Link>
                <p className="mt-1 text-xs text-charcoal/55">
                  {"★".repeat(r.note)}
                  {!r.isApproved ? ` · ${t("pending")}` : ""}
                </p>
                {r.commentaire ? (
                  <p className="mt-2 text-sm text-charcoal/75">{r.commentaire}</p>
                ) : null}
                <div className="mt-3 flex gap-2">
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    disabled={busy}
                    onClick={() => {
                      setEditing(r);
                      setEditNote(r.note);
                      setEditComment(r.commentaire ?? "");
                    }}
                  >
                    {tAccount("edit")}
                  </Button>
                  <Button
                    type="button"
                    size="sm"
                    variant="ghost"
                    className="text-burgundy"
                    disabled={busy}
                    onClick={() => void handleDelete(r.id)}
                  >
                    {tCommon("delete")}
                  </Button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </DashboardSection>
    </div>
  );
}
