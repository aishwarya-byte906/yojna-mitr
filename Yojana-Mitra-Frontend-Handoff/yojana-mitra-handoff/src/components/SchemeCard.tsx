import { Link } from "@tanstack/react-router";
import { Bookmark, BookmarkCheck, Trash2 } from "lucide-react";
import type { Scheme } from "@/data/schemes";
import { useAuth } from "@/lib/auth";
import { useI18n } from "@/lib/i18n";
import { btn } from "./Btn";

export function CategoryBadge({ category }: { category: string }) {
  return (
    <span className="inline-block rounded-full bg-accent px-2.5 py-1 text-xs font-semibold text-accent-foreground">
      {category}
    </span>
  );
}

export function SchemeCard({ scheme, removable }: { scheme: Scheme; removable?: boolean }) {
  const { saved, toggleSave } = useAuth();
  const { t } = useI18n();
  const isSaved = saved.includes(scheme.id);
  return (
    <article className="card-surface flex flex-col p-5">
      <div className="flex items-start justify-between gap-2">
        <CategoryBadge category={scheme.category} />
        <span className="text-xs text-muted-foreground">{scheme.state}</span>
      </div>
      <h3 className="mt-3 text-lg font-bold leading-snug">{scheme.name}</h3>
      <p className="mt-1.5 text-sm text-muted-foreground">{scheme.description}</p>
      <dl className="mt-4 space-y-2 text-sm">
        <div><dt className="font-semibold">Main benefit</dt><dd className="text-muted-foreground">{scheme.benefits[0]}</dd></div>
        {!removable && (
          <div><dt className="font-semibold">Eligibility</dt><dd className="text-muted-foreground">{scheme.eligibility[0]}</dd></div>
        )}
      </dl>
      <div className="mt-auto flex gap-2">
        <Link to="/schemes/$id" params={{ id: scheme.id }} className={btn({ size: "sm" }) + " flex-1 mt-5"}>
          {t("viewDetails")}
        </Link>
        <button onClick={() => toggleSave(scheme.id)} className={btn({ variant: "outline", size: "sm" }) + " mt-5"} aria-label="Save">
          {removable ? <><Trash2 className="h-4 w-4" />Remove</> : isSaved ? <><BookmarkCheck className="h-4 w-4 text-primary" />{t("saved")}</> : <><Bookmark className="h-4 w-4" />{t("saveScheme")}</>}
        </button>
      </div>
    </article>
  );
}
