import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { ClipboardList, MessageCircle } from "lucide-react";
import { useState } from "react";
import { PageHeader } from "@/components/ProtectedRoute";
import { Button, btn } from "@/components/Btn";

export const Route = createFileRoute("/find-schemes")({
  head: () => ({
    meta: [
      { title: "Find Government Schemes — SchemeSaathi" },
      { name: "description", content: "Chat with AI or fill a short form to find government schemes for you." },
      { property: "og:title", content: "Find Government Schemes — SchemeSaathi" },
      { property: "og:description", content: "Two easy ways to discover schemes you may be eligible for." },
    ],
  }),
  component: FindSchemes,
});

import { STATES } from "@/data/schemes";

function FindSchemes() {
  const nav = useNavigate();
  const [f, setF] = useState({ age: "", state: "", occupation: "", student: "", income: "", category: "" });
  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => setF({ ...f, [k]: e.target.value });

  return (
    <div className="mx-auto max-w-6xl px-4 py-14">
      <PageHeader title="Find Government Schemes" subtitle="Choose the way that's easiest for you." />
      <div className="grid gap-6 lg:grid-cols-[1fr_1.4fr]">
        <div className="rounded-xl bg-slate p-7 text-slate-foreground self-start">
          <MessageCircle className="h-7 w-7 text-primary" />
          <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-primary">Option 1</p>
          <h2 className="mt-1 text-2xl font-bold">Chat with AI</h2>
          <p className="mt-2 text-slate-foreground/70">Answer a few questions through a simple conversation.</p>
          <Link to="/chat" className={btn({ size: "lg" }) + " mt-6"}>Start AI Chat</Link>
        </div>
        <form
          className="card-surface p-7"
          onSubmit={(e) => { e.preventDefault(); nav({ to: "/schemes", search: f }); }}
        >
          <ClipboardList className="h-7 w-7 text-primary" />
          <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-primary">Option 2</p>
          <h2 className="mt-1 text-2xl font-bold">Fill a Short Form</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <label className="text-sm font-medium">Age<input type="number" min={0} max={120} required className="field mt-1.5" value={f.age} onChange={set("age")} /></label>
            <label className="text-sm font-medium">State
              <select required className="field mt-1.5" value={f.state} onChange={set("state")}>
                <option value="">Select state</option>{STATES.map((s) => <option key={s}>{s}</option>)}
              </select>
            </label>
            <label className="text-sm font-medium">Occupation
              <select required className="field mt-1.5" value={f.occupation} onChange={set("occupation")}>
                <option value="">Select</option>{["Student", "Farmer", "Salaried", "Self-employed", "Unemployed", "Homemaker", "Retired"].map((s) => <option key={s}>{s}</option>)}
              </select>
            </label>
            <label className="text-sm font-medium">Student status
              <select required className="field mt-1.5" value={f.student} onChange={set("student")}>
                <option value="">Select</option><option>Yes</option><option>No</option>
              </select>
            </label>
            <label className="text-sm font-medium">Annual family income
              <select required className="field mt-1.5" value={f.income} onChange={set("income")}>
                <option value="">Select</option>{["Below ₹1,00,000", "₹1–2.5 lakh", "₹2.5–5 lakh", "Above ₹5 lakh"].map((s) => <option key={s}>{s}</option>)}
              </select>
            </label>
            <label className="text-sm font-medium">Category (optional)
              <select className="field mt-1.5" value={f.category} onChange={set("category")}>
                <option value="">Prefer not to say</option>{["General", "OBC", "SC", "ST", "EWS"].map((s) => <option key={s}>{s}</option>)}
              </select>
            </label>
          </div>
          <Button type="submit" size="lg" className="mt-6 w-full sm:w-auto">Find Schemes</Button>
        </form>
      </div>
    </div>
  );
}
