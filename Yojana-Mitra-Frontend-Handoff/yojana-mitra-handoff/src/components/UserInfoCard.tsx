import { Link } from "@tanstack/react-router";
import type { Profile } from "@/lib/auth";
import { useI18n } from "@/lib/i18n";
import { btn } from "./Btn";

const FIELDS: { key: keyof Profile; label: string }[] = [
  { key: "age", label: "Age" },
  { key: "state", label: "State" },
  { key: "occupation", label: "Occupation" },
  { key: "student", label: "Student" },
  { key: "income", label: "Annual Income" },
  { key: "language", label: "Language" },
];

export function UserInfoCard({ profile, title }: { profile: Profile; title?: string }) {
  const { t } = useI18n();
  return (
    <div className="card-surface p-5">
      <h3 className="font-bold">{title ?? t("yourInfo")}</h3>
      <dl className="mt-4 divide-y text-sm">
        {FIELDS.map((f) => (
          <div key={f.key} className="flex justify-between gap-3 py-2.5">
            <dt className="text-muted-foreground">{f.label}</dt>
            <dd className={profile[f.key] ? "font-semibold text-right" : "text-muted-foreground/70 italic"}>
              {profile[f.key] || t("notProvided")}
            </dd>
          </div>
        ))}
      </dl>
      <Link to="/profile" className={btn({ variant: "outline", size: "sm" }) + " mt-4 w-full"}>{t("editInfo")}</Link>
    </div>
  );
}
