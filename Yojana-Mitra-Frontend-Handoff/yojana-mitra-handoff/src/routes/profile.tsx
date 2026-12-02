import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { PageHeader, ProtectedRoute } from "@/components/ProtectedRoute";
import { Button } from "@/components/Btn";
import { useAuth, type Profile } from "@/lib/auth";
import { STATES } from "@/data/schemes";

export const Route = createFileRoute("/profile")({
  head: () => ({
    meta: [
      { title: "Profile — SchemeSaathi" },
      { name: "description", content: "View and edit your SchemeSaathi profile." },
      { property: "og:title", content: "Profile — SchemeSaathi" },
      { property: "og:description", content: "Manage the details used to find schemes for you." },
    ],
  }),
  component: () => <ProtectedRoute><ProfilePage /></ProtectedRoute>,
});

const FIELDS: { key: keyof Profile; label: string; options?: string[] }[] = [
  { key: "age", label: "Age" },
  { key: "state", label: "State", options: STATES },
  { key: "occupation", label: "Occupation", options: ["Student", "Farmer", "Salaried", "Self-employed", "Unemployed", "Homemaker", "Retired"] },
  { key: "student", label: "Student status", options: ["Yes", "No"] },
  { key: "income", label: "Income range" },
  { key: "language", label: "Preferred language", options: ["English", "Hindi"] },
];

function ProfilePage() {
  const { user, updateProfile, logout } = useAuth();
  const nav = useNavigate();
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState<Profile>(user!.profile);

  return (
    <div className="mx-auto max-w-3xl px-4 py-14">
      <PageHeader title="Profile" />
      <div className="card-surface p-6">
        <div className="flex items-center gap-4 border-b pb-5">
          <span className="grid h-14 w-14 place-items-center rounded-full bg-slate text-xl font-bold text-primary">{user!.name[0]?.toUpperCase()}</span>
          <div><p className="text-lg font-bold">{user!.name}</p><p className="text-sm text-muted-foreground">{user!.email}</p></div>
        </div>
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          {FIELDS.map((f) => (
            <label key={f.key} className="text-sm">
              <span className="text-muted-foreground">{f.label}</span>
              {!editing ? (
                <p className="mt-1 font-semibold">{user!.profile[f.key] || <span className="italic font-normal text-muted-foreground">Not provided</span>}</p>
              ) : f.options ? (
                <select className="field mt-1" value={form[f.key] ?? ""} onChange={(e) => setForm({ ...form, [f.key]: e.target.value })}>
                  <option value="">Select</option>{f.options.map((o) => <option key={o}>{o}</option>)}
                </select>
              ) : (
                <input className="field mt-1" value={form[f.key] ?? ""} onChange={(e) => setForm({ ...form, [f.key]: e.target.value })} />
              )}
            </label>
          ))}
        </div>
        <div className="mt-6 flex flex-wrap gap-3">
          {editing ? (
            <>
              <Button onClick={() => { updateProfile(form); setEditing(false); }}>Save Changes</Button>
              <Button variant="outline" onClick={() => { setForm(user!.profile); setEditing(false); }}>Cancel</Button>
            </>
          ) : (
            <Button onClick={() => setEditing(true)}>Edit Profile</Button>
          )}
          <Button variant="ghost" className="text-destructive" onClick={() => { logout(); nav({ to: "/" }); }}>Logout</Button>
        </div>
      </div>
    </div>
  );
}
