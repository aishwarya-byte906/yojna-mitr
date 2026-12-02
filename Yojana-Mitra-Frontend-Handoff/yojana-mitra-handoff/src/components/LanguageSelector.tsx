import { Languages } from "lucide-react";
import { LANGUAGES, useI18n, type Lang } from "@/lib/i18n";

export function LanguageSelector() {
  const { lang, setLang } = useI18n();
  return (
    <label className="inline-flex items-center gap-1.5 rounded-lg border border-input bg-card px-2 h-9 text-sm">
      <Languages className="h-4 w-4 text-primary" aria-hidden />
      <span className="sr-only">Language</span>
      <select
        value={lang}
        onChange={(e) => setLang(e.target.value as Lang)}
        className="bg-transparent outline-none cursor-pointer"
      >
        {LANGUAGES.map((l) => (
          <option key={l.code} value={l.code}>{l.label}</option>
        ))}
      </select>
    </label>
  );
}
