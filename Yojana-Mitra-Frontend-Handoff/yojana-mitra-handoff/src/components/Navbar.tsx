import { Link, useNavigate } from "@tanstack/react-router";
import { Landmark, Menu, X } from "lucide-react";
import { useState } from "react";
import { useI18n } from "@/lib/i18n";
import { useAuth } from "@/lib/auth";
import { LanguageSelector } from "./LanguageSelector";
import { btn } from "./Btn";

const linkCls = "px-3 py-2 rounded-md text-sm font-medium text-muted-foreground hover:text-foreground";
const activeCls = { className: "text-foreground bg-secondary" };

export function Logo() {
  return (
    <Link to="/" className="flex items-center gap-2 font-bold text-lg">
      <span className="grid h-9 w-9 place-items-center rounded-lg bg-slate text-primary">
        <Landmark className="h-5 w-5" />
      </span>
      <span>Yojana <span className="text-primary">Mitra</span></span>
    </Link>
  );
}

export function Navbar() {
  const { t } = useI18n();
  const { user, logout } = useAuth();
  const nav = useNavigate();
  const [open, setOpen] = useState(false);

  const links = user
    ? [
        { to: "/dashboard", label: t("dashboard") },
        { to: "/find-schemes", label: t("findSchemes") },
        { to: "/my-schemes", label: t("mySchemes") },
        { to: "/chat", label: t("chat") },
        { to: "/profile", label: t("profile") },
      ]
    : [
        { to: "/", label: t("home") },
        { to: "/find-schemes", label: t("findSchemes") },
        { to: "/how-it-works", label: t("howItWorks") },
        { to: "/about", label: t("about") },
      ];

  const doLogout = () => {
    logout();
    setOpen(false);
    nav({ to: "/" });
  };

  return (
    <header className="sticky top-0 z-40 border-b bg-background/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
        <Logo />
        <nav className="hidden lg:flex items-center gap-1">
          {links.map((l) => (
            <Link key={l.to} to={l.to} className={linkCls} activeProps={activeCls} activeOptions={{ exact: true }}>
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="hidden lg:flex items-center gap-2">
          <LanguageSelector />
          {user ? (
            <button onClick={doLogout} className={btn({ variant: "outline", size: "sm" })}>{t("logout")}</button>
          ) : (
            <>
              <Link to="/login" className={btn({ variant: "ghost", size: "sm" })}>{t("login")}</Link>
              <Link to="/register" className={btn({ variant: "primary", size: "sm" })}>{t("register")}</Link>
            </>
          )}
        </div>
        <button className="lg:hidden p-2" onClick={() => setOpen(!open)} aria-label="Menu">
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && (
        <div className="lg:hidden border-t bg-background px-4 py-3 space-y-1">
          {links.map((l) => (
            <Link key={l.to} to={l.to} onClick={() => setOpen(false)} className={`block ${linkCls}`} activeProps={activeCls} activeOptions={{ exact: true }}>
              {l.label}
            </Link>
          ))}
          <div className="flex flex-wrap items-center gap-2 pt-3">
            <LanguageSelector />
            {user ? (
              <button onClick={doLogout} className={btn({ variant: "outline", size: "sm" })}>{t("logout")}</button>
            ) : (
              <>
                <Link to="/login" onClick={() => setOpen(false)} className={btn({ variant: "outline", size: "sm" })}>{t("login")}</Link>
                <Link to="/register" onClick={() => setOpen(false)} className={btn({ size: "sm" })}>{t("register")}</Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
