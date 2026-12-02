import { createFileRoute } from "@tanstack/react-router";
import { CheckCircle2, Info } from "lucide-react";
import { PageHeader } from "@/components/ProtectedRoute";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — SchemeSaathi" },
      { name: "description", content: "SchemeSaathi makes government schemes easier to discover and understand." },
      { property: "og:title", content: "About SchemeSaathi" },
      { property: "og:description", content: "An AI-powered multilingual platform for government scheme discovery." },
    ],
  }),
  component: About,
});

const GOALS = ["Improve awareness", "Reduce information barriers", "Simplify scheme discovery", "Support multilingual interaction", "Connect citizens with official government portals"];

function About() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-14">
      <PageHeader title="About SchemeSaathi" subtitle="SchemeSaathi is an AI-powered multilingual platform designed to make government schemes easier to discover and understand." />
      <div className="card-surface p-6">
        <h2 className="text-xl font-bold">Our goals</h2>
        <ul className="mt-4 space-y-3">
          {GOALS.map((g) => (
            <li key={g} className="flex items-center gap-3"><CheckCircle2 className="h-5 w-5 text-primary" />{g}</li>
          ))}
        </ul>
      </div>
      <div className="mt-6 flex gap-3 rounded-xl border border-warning/40 bg-warning/10 p-5 text-sm">
        <Info className="h-5 w-5 shrink-0 text-warning" />
        <p><strong>Important:</strong> SchemeSaathi provides informational assistance. Users should verify eligibility and application details on the official government portal.</p>
      </div>
    </div>
  );
}
