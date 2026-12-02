import { createFileRoute, Link } from "@tanstack/react-router";
import { Bookmark, MessageCircle, Search } from "lucide-react";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import { UserInfoCard } from "@/components/UserInfoCard";
import { btn } from "@/components/Btn";
import { useAuth } from "@/lib/auth";
import { useI18n } from "@/lib/i18n";

export const Route = createFileRoute("/dashboard")({
  head: () => ({
    meta: [
      { title: "Dashboard — SchemeSaathi" },
      { name: "description", content: "Your SchemeSaathi citizen dashboard." },
      { property: "og:title", content: "Dashboard — SchemeSaathi" },
      { property: "og:description", content: "Find, save and explore government schemes." },
    ],
  }),
  component: () => <ProtectedRoute><Dashboard /></ProtectedRoute>,
});

function Dashboard() {
  const { user } = useAuth();
  const { t } = useI18n();
  const cards = [
    { icon: Search, title: t("findSchemes"), text: "Start the AI-assisted scheme discovery process.", cta: t("startNow"), to: "/find-schemes" as const },
    { icon: Bookmark, title: t("mySchemes"), text: "View schemes you have saved.", cta: t("viewSchemes"), to: "/my-schemes" as const },
    { icon: MessageCircle, title: "AI Assistant", text: "Ask questions about government schemes.", cta: t("startChat"), to: "/chat" as const },
  ];
  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <h1 className="text-3xl font-extrabold md:text-4xl">{t("hello")}, {user!.name}! 👋</h1>
      <p className="mt-2 text-muted-foreground">{t("dashSub")}</p>
      <div className="mt-8 grid gap-6 lg:grid-cols-3">
        <div className="grid gap-4 sm:grid-cols-2 lg:col-span-2">
          {cards.map((c, i) => (
            <div key={c.to} className={(i === 0 ? "bg-slate text-slate-foreground sm:col-span-2 rounded-xl p-6" : "card-surface p-6") + " flex flex-col"}>
              <c.icon className="h-6 w-6 text-primary" />
              <h2 className="mt-4 text-xl font-bold">{c.title}</h2>
              <p className={"mt-1 text-sm " + (i === 0 ? "text-slate-foreground/70" : "text-muted-foreground")}>{c.text}</p>
              <Link to={c.to} className={btn({ variant: i === 0 ? "primary" : "outline", size: "sm" }) + " mt-5 self-start"}>{c.cta}</Link>
            </div>
          ))}
        </div>
        <UserInfoCard profile={user!.profile} title="Profile Summary" />
      </div>
    </div>
  );
}
