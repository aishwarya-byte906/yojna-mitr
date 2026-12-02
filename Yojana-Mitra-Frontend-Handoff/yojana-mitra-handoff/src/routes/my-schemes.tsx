import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { BookmarkX } from "lucide-react";
import { PageHeader, ProtectedRoute } from "@/components/ProtectedRoute";
import { SchemeCard } from "@/components/SchemeCard";
import { btn } from "@/components/Btn";
import { schemes } from "@/data/schemes";
import { useAuth } from "@/lib/auth";
import { useI18n } from "@/lib/i18n";

export const Route = createFileRoute("/my-schemes")({
  head: () => ({
    meta: [
      { title: "My Schemes — SchemeSaathi" },
      { name: "description", content: "Government schemes you saved or viewed on SchemeSaathi." },
      { property: "og:title", content: "My Schemes — SchemeSaathi" },
      { property: "og:description", content: "Your saved and recently viewed schemes." },
    ],
  }),
  component: () => <ProtectedRoute><MySchemes /></ProtectedRoute>,
});

function MySchemes() {
  const { saved, viewed } = useAuth();
  const { t } = useI18n();
  const [tab, setTab] = useState<"saved" | "viewed">("saved");
  const ids = tab === "saved" ? saved : viewed;
  const list = ids.map((id) => schemes.find((s) => s.id === id)).filter(Boolean) as typeof schemes;

  return (
    <div className="mx-auto max-w-6xl px-4 py-14">
      <PageHeader title={t("mySchemes")} />
      <div className="mb-6 inline-flex rounded-lg bg-secondary p-1">
        {(["saved", "viewed"] as const).map((k) => (
          <button key={k} onClick={() => setTab(k)} className={"rounded-md px-4 py-2 text-sm font-semibold " + (tab === k ? "bg-card shadow-card" : "text-muted-foreground")}>
            {k === "saved" ? "Saved" : "Viewed"}
          </button>
        ))}
      </div>
      {list.length === 0 ? (
        <div className="card-surface p-10 text-center">
          <BookmarkX className="mx-auto h-10 w-10 text-muted-foreground" />
          <p className="mt-4 font-semibold">{tab === "saved" ? "You haven't saved any schemes yet." : "You haven't viewed any schemes yet."}</p>
          <Link to="/find-schemes" className={btn() + " mt-6"}>{t("findSchemes")}</Link>
        </div>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((s) => <SchemeCard key={s.id} scheme={s} removable={tab === "saved"} />)}
        </div>
      )}
    </div>
  );
}
