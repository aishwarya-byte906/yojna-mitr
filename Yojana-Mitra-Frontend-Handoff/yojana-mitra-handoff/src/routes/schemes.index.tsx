import { createFileRoute, Link } from "@tanstack/react-router";
import { Info, SearchX } from "lucide-react";
import { useEffect, useState } from "react";
import { PageHeader, LoadingSpinner } from "@/components/ProtectedRoute";
import { SchemeCard } from "@/components/SchemeCard";
import { btn } from "@/components/Btn";
import { checkEligibility } from "@/services/api";
import type { Scheme } from "@/data/schemes";
import type { Profile } from "@/lib/auth";

export const Route = createFileRoute("/schemes/")({
  validateSearch: (s: Record<string, unknown>): Profile => {
    const out: Profile = {};
    for (const k of ["age", "state", "occupation", "student", "income", "category"] as const) {
      if (typeof s[k] === "string" || typeof s[k] === "number") out[k] = String(s[k]);
    }
    return out;
  },
  head: () => ({
    meta: [
      { title: "Recommended Schemes — SchemeSaathi" },
      { name: "description", content: "Government schemes you may be eligible for, based on your information." },
      { property: "og:title", content: "Recommended Schemes — SchemeSaathi" },
      { property: "og:description", content: "Your personalised list of government schemes." },
    ],
  }),
  component: Recommended,
});

function Recommended() {
  const profile = Route.useSearch();
  const [list, setList] = useState<Scheme[] | null>(null);
  useEffect(() => { checkEligibility(profile).then(setList); }, [JSON.stringify(profile)]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-14">
      <PageHeader title="Schemes You May Be Eligible For" />
      <div className="mb-8 flex gap-3 rounded-xl bg-accent p-4 text-sm text-accent-foreground">
        <Info className="h-5 w-5 shrink-0" />
        Based on the information you provided, these schemes may be relevant to you. Please verify eligibility on the official government portal before applying.
      </div>
      {!list ? <LoadingSpinner /> : list.length === 0 ? (
        <div className="card-surface p-10 text-center">
          <SearchX className="mx-auto h-10 w-10 text-muted-foreground" />
          <p className="mt-4 font-semibold">We couldn't find a matching scheme based on the information provided.</p>
          <p className="text-sm text-muted-foreground">Try updating your information or chatting with the AI assistant.</p>
          <Link to="/find-schemes" className={btn() + " mt-6"}>Update Information</Link>
        </div>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((s) => <SchemeCard key={s.id} scheme={s} />)}
        </div>
      )}
    </div>
  );
}
