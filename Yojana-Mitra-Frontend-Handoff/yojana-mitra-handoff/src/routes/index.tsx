import { createFileRoute } from "@tanstack/react-router";
import { Bot, CheckCircle2, Landmark } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { HomeChatBar } from "@/components/HomeChatBar";
import { FEATURES, HowItWorksSteps, TRUST } from "@/components/HomeSections";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "SchemeSaathi — Find Government Schemes Made for You" },
      { name: "description", content: "Chat with an AI assistant in English or Hindi to discover Indian government schemes you may be eligible for." },
      { property: "og:title", content: "SchemeSaathi — Find Government Schemes Made for You" },
      { property: "og:description", content: "AI-assisted, multilingual government scheme discovery for Indian citizens." },
    ],
  }),
  component: Home,
});

function HeroVisual() {
  return (
    <div className="relative mx-auto w-full max-w-md">
      <div className="rounded-3xl bg-slate p-6 text-slate-foreground shadow-card">
        <div className="flex items-center gap-3">
          <span className="grid h-10 w-10 place-items-center rounded-full bg-primary text-primary-foreground"><Bot className="h-5 w-5" /></span>
          <div>
            <p className="font-semibold">Yojana Mitra</p>
            <p className="text-xs text-slate-foreground/60">AI Assistant</p>
          </div>
        </div>
        <div className="mt-5 space-y-3 text-sm">
          <p className="max-w-[85%] rounded-2xl rounded-tl-sm bg-slate-foreground/10 px-4 py-3">Namaste! Tell me a little about yourself.</p>
          <p className="ml-auto max-w-[85%] rounded-2xl rounded-tr-sm bg-primary px-4 py-3 text-primary-foreground">I'm a 19-year-old student from Madhya Pradesh.</p>
          <p className="max-w-[85%] rounded-2xl rounded-tl-sm bg-slate-foreground/10 px-4 py-3">I found 3 schemes you may be eligible for.</p>
        </div>
      </div>
      <div className="absolute -bottom-6 -left-4 card-surface flex items-center gap-3 p-3 pr-5">
        <span className="grid h-9 w-9 place-items-center rounded-lg bg-accent text-accent-foreground"><Landmark className="h-4 w-4" /></span>
        <div className="text-sm">
          <p className="font-semibold">Post-Matric Scholarship</p>
          <p className="text-xs text-muted-foreground flex items-center gap-1"><CheckCircle2 className="h-3 w-3 text-success" />Likely eligible</p>
        </div>
      </div>
    </div>
  );
}

function Home() {
  const { t } = useI18n();
  return (
    <>
      <div className="pt-8">
        <HomeChatBar />
      </div>
      <section className="mx-auto grid max-w-6xl items-center gap-12 px-4 pb-16 md:grid-cols-2 md:pb-24">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full bg-accent px-3 py-1 text-xs font-semibold text-accent-foreground">
            🇮🇳 For every Indian citizen
          </span>
          <h1 className="mt-5 text-4xl font-extrabold leading-tight md:text-5xl">{t("heroTitle")}</h1>
          <p className="mt-5 text-lg text-muted-foreground">{t("heroSub")}</p>
        </div>
        <HeroVisual />
      </section>



      <section className="mx-auto max-w-6xl px-4">
        <h2 className="text-3xl font-extrabold">Why choose Yojana Mitra</h2>
        <p className="mt-2 mb-8 text-muted-foreground">Built for every Indian citizen, in your language.</p>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {TRUST.map((c) => (
            <div key={c.title} className="card-surface p-5">
              <c.icon className="h-5 w-5 text-primary" />
              <h3 className="mt-3 font-bold">{c.title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{c.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pt-20">
        <h2 className="text-3xl font-extrabold">{t("howItWorks")}</h2>
        <p className="mt-2 mb-8 text-muted-foreground">Four simple steps from question to application.</p>
        <HowItWorksSteps />
      </section>

      <section className="mx-auto max-w-6xl px-4 pt-20">
        <h2 className="text-3xl font-extrabold">Everything you need, in one place</h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f) => (
            <div key={f.title} className="rounded-xl border bg-secondary/50 p-6">
              <span className="grid h-10 w-10 place-items-center rounded-lg bg-card text-primary shadow-card"><f.icon className="h-5 w-5" /></span>
              <h3 className="mt-4 font-bold">{f.title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{f.text}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
