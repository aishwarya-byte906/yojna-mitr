import { Link } from "@tanstack/react-router";
import { useI18n } from "@/lib/i18n";

export function Footer() {
  const { t } = useI18n();
  const cls = "text-sm text-slate-foreground/70 hover:text-primary";
  return (
    <footer className="bg-slate text-slate-foreground mt-20">
      <div className="mx-auto max-w-6xl px-4 py-12 grid gap-8 md:grid-cols-2">
        <div>
          <p className="text-lg font-bold">Yojana <span className="text-primary">Mitra</span></p>
          <p className="mt-2 text-sm text-slate-foreground/70">Making government schemes easier to discover.</p>
        </div>
        <nav className="flex flex-wrap gap-x-6 gap-y-2 md:justify-end">
          <Link to="/" className={cls}>{t("home")}</Link>
          <Link to="/find-schemes" className={cls}>{t("findSchemes")}</Link>
          <Link to="/how-it-works" className={cls}>{t("howItWorks")}</Link>
          <Link to="/about" className={cls}>{t("about")}</Link>
          <span className={cls}>Privacy</span>
          <span className={cls}>Terms</span>
        </nav>
      </div>
      <div className="border-t border-slate-foreground/10">
        <p className="mx-auto max-w-6xl px-4 py-4 text-xs text-slate-foreground/60">
          Government scheme information should always be verified through official sources.
        </p>
      </div>
    </footer>
  );
}
