import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, Bookmark, BookmarkCheck, CheckCircle2, ExternalLink } from "lucide-react";
import { useEffect, useState } from "react";
import { getSchemeById } from "@/services/api";
import { CategoryBadge } from "@/components/SchemeCard";
import { Button, btn } from "@/components/Btn";
import { useAuth } from "@/lib/auth";

export const Route = createFileRoute("/schemes/$id")({
 loader: async ({ params }) => {
  const scheme = await getSchemeById(params.id);
  if (!scheme) throw notFound();
  return { scheme };
},
  head: ({ loaderData }) => {
    if (!loaderData) return { meta: [{ title: "Scheme not found — SchemeSaathi" }, { name: "robots", content: "noindex" }] };
    const { name, description } = loaderData.scheme;
    return {
      meta: [
        { title: `${name} — SchemeSaathi` },
        { name: "description", content: description },
        { property: "og:title", content: name },
        { property: "og:description", content: description },
      ],
    };
  },
  notFoundComponent: () => (
    <div className="mx-auto max-w-xl px-4 py-20 text-center">
      <h1 className="text-2xl font-bold">Scheme not found</h1>
      <Link to="/schemes" className={btn() + " mt-6"}>Back to schemes</Link>
    </div>
  ),
  component: Details,
});

function DocumentChecklist({ docs }: { docs: string[] }) {
  const [checked, setChecked] = useState<string[]>([]);
  return (
    <ul className="space-y-2">
      {docs.map((d) => (
        <li key={d}>
          <label className="flex cursor-pointer items-center gap-3 rounded-lg border bg-card px-4 py-3 text-sm">
            <input type="checkbox" className="h-4 w-4 accent-primary" checked={checked.includes(d)}
              onChange={() => setChecked(checked.includes(d) ? checked.filter((c) => c !== d) : [...checked, d])} />
            <span className={checked.includes(d) ? "line-through text-muted-foreground" : ""}>{d}</span>
          </label>
        </li>
      ))}
    </ul>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="card-surface p-6">
      <h2 className="mb-4 text-xl font-bold">{title}</h2>
      {children}
    </section>
  );
}

function Details() {
  const { scheme } = Route.useLoaderData();
  const { saved, toggleSave, markViewed } = useAuth();
  const isSaved = saved.includes(scheme.id);
  useEffect(() => { markViewed(scheme.id); }, [scheme.id]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <Link to="/schemes" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-primary"><ArrowLeft className="h-4 w-4" />Back</Link>
      <div className="mt-4"><CategoryBadge category={scheme.category} /></div>
      <h1 className="mt-3 text-3xl font-extrabold md:text-4xl">{scheme.name}</h1>
      <p className="mt-2 max-w-2xl text-muted-foreground">{scheme.description}</p>

      <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_340px]">
        <div className="space-y-6">
          <Section title="About the Scheme"><p className="text-muted-foreground">{scheme.description} Available in: {scheme.state}.</p></Section>
          <Section title="Main Benefits">
            <ul className="list-disc space-y-1.5 pl-5">{scheme.benefits.map((b) => <li key={b}>{b}</li>)}</ul>
          </Section>
          <Section title="Who Can Apply?">
            <ul className="space-y-2">{scheme.eligibility.map((e) => <li key={e} className="flex gap-2"><CheckCircle2 className="h-5 w-5 shrink-0 text-success" />{e}</li>)}</ul>
          </Section>
          <Section title="Required Documents"><DocumentChecklist docs={scheme.documents} /></Section>
          <Section title="How to Apply">
            <ol className="space-y-3">
              {scheme.applicationSteps.map((s, i) => (
                <li key={s} className="flex items-center gap-3">
                  <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-slate text-xs font-bold text-slate-foreground">{i + 1}</span>{s}
                </li>
              ))}
            </ol>
          </Section>
        </div>
        <aside className="lg:sticky lg:top-24 self-start rounded-xl bg-slate p-6 text-slate-foreground">
          <h2 className="text-lg font-bold">Official Application</h2>
          <p className="mt-2 text-sm text-slate-foreground/70">You will be redirected to an external government website to apply.</p>
          <a href={scheme.officialLink} target="_blank" rel="noopener noreferrer" className={btn({ size: "lg" }) + " mt-5 w-full"}>
            Apply on Official Website <ExternalLink className="h-4 w-4" />
          </a>
          <p className="mt-2 text-xs text-slate-foreground/50">Demo: placeholder link until the official URL is added.</p>
          <Button variant="outline" className="mt-4 w-full" onClick={() => toggleSave(scheme.id)}>
            {isSaved ? <><BookmarkCheck className="h-4 w-4 text-primary" />Saved</> : <><Bookmark className="h-4 w-4" />Save Scheme</>}
          </Button>
        </aside>
      </div>
    </div>
  );
}
