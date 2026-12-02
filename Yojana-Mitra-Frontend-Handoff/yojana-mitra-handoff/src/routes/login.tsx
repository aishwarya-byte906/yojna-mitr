import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { Logo } from "@/components/Navbar";
import { LanguageSelector } from "@/components/LanguageSelector";
import { Button } from "@/components/Btn";
import { DEMO_USER, useAuth } from "@/lib/auth";
import { useI18n } from "@/lib/i18n";
import { loginUser } from "@/services/api";

export const Route = createFileRoute("/login")({
  head: () => ({
    meta: [
      { title: "Login — SchemeSaathi" },
      { name: "description", content: "Log in to SchemeSaathi to find and save government schemes." },
      { property: "og:title", content: "Login — SchemeSaathi" },
      { property: "og:description", content: "Access your SchemeSaathi dashboard." },
    ],
  }),
  component: Login,
});

function Login() {
  const { t } = useI18n();
  const { login } = useAuth();
  const nav = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.includes("@") || password.length < 6) return setError("Enter a valid email and a password of at least 6 characters.");
    setLoading(true);
    login(await loginUser(email, password));
    nav({ to: "/dashboard" });
  };

  return (
    <div className="mx-auto max-w-md px-4 py-14">
      <div className="card-surface p-8">
        <div className="flex items-center justify-between"><Logo /><LanguageSelector /></div>
        <h1 className="mt-8 text-2xl font-extrabold">Welcome back</h1>
        <form onSubmit={submit} className="mt-6 space-y-4">
          <label className="block text-sm font-medium">Email<input type="email" className="field mt-1.5" value={email} onChange={(e) => setEmail(e.target.value)} /></label>
          <label className="block text-sm font-medium">Password<input type="password" className="field mt-1.5" value={password} onChange={(e) => setPassword(e.target.value)} /></label>
          <div className="text-right"><span className="text-sm text-primary cursor-pointer">Forgot password?</span></div>
          {error && <p className="text-sm text-destructive">{error}</p>}
          <Button type="submit" className="w-full" disabled={loading}>{t("login")}</Button>
          <Button type="button" variant="soft" className="w-full" onClick={() => { login(DEMO_USER); nav({ to: "/dashboard" }); }}>
            Continue as Demo User
          </Button>
        </form>
        <p className="mt-6 text-center text-sm text-muted-foreground">
          Don't have an account? <Link to="/register" className="font-semibold text-primary">{t("register")}</Link>
        </p>
      </div>
    </div>
  );
}
