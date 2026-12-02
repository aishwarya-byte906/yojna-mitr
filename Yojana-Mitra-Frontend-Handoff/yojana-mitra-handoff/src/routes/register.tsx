import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { Logo } from "@/components/Navbar";
import { Button } from "@/components/Btn";
import { useAuth } from "@/lib/auth";
import { useI18n } from "@/lib/i18n";
import { registerUser } from "@/services/api";

export const Route = createFileRoute("/register")({
  head: () => ({
    meta: [
      { title: "Create Account — SchemeSaathi" },
      { name: "description", content: "Register on SchemeSaathi to get personalised government scheme recommendations." },
      { property: "og:title", content: "Create Account — SchemeSaathi" },
      { property: "og:description", content: "Join SchemeSaathi in English or Hindi." },
    ],
  }),
  component: Register,
});

function Register() {
  const { t } = useI18n();
  const { login } = useAuth();
  const nav = useNavigate();
  const [f, setF] = useState({ name: "", email: "", password: "", confirm: "", language: "English", agree: false });
  const [error, setError] = useState("");
  const set = (k: keyof typeof f, v: string | boolean) => setF({ ...f, [k]: v });

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!f.name.trim()) return setError("Please enter your full name.");
    if (!f.email.includes("@")) return setError("Please enter a valid email.");
    if (f.password.length < 6) return setError("Password must be at least 6 characters.");
    if (f.password !== f.confirm) return setError("Passwords do not match.");
    if (!f.agree) return setError("Please accept the Terms & Privacy Policy.");
    login(await registerUser(f.name, f.email, f.password, f.language));
    nav({ to: "/dashboard" });
  };

  return (
    <div className="mx-auto max-w-md px-4 py-14">
      <div className="card-surface p-8">
        <Logo />
        <h1 className="mt-8 text-2xl font-extrabold">Create your account</h1>
        <form onSubmit={submit} className="mt-6 space-y-4">
          <label className="block text-sm font-medium">Full Name<input className="field mt-1.5" value={f.name} onChange={(e) => set("name", e.target.value)} /></label>
          <label className="block text-sm font-medium">Email<input type="email" className="field mt-1.5" value={f.email} onChange={(e) => set("email", e.target.value)} /></label>
          <label className="block text-sm font-medium">Password<input type="password" className="field mt-1.5" value={f.password} onChange={(e) => set("password", e.target.value)} /></label>
          <label className="block text-sm font-medium">Confirm Password<input type="password" className="field mt-1.5" value={f.confirm} onChange={(e) => set("confirm", e.target.value)} /></label>
          <label className="block text-sm font-medium">Preferred Language
            <select className="field mt-1.5" value={f.language} onChange={(e) => set("language", e.target.value)}>
              <option>English</option><option>Hindi</option>
            </select>
          </label>
          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" className="h-4 w-4 accent-primary" checked={f.agree} onChange={(e) => set("agree", e.target.checked)} />
            I agree to the Terms & Privacy Policy
          </label>
          {error && <p className="text-sm text-destructive">{error}</p>}
          <Button type="submit" className="w-full">Create Account</Button>
        </form>
        <p className="mt-6 text-center text-sm text-muted-foreground">
          Already have an account? <Link to="/login" className="font-semibold text-primary">{t("login")}</Link>
        </p>
      </div>
    </div>
  );
}
