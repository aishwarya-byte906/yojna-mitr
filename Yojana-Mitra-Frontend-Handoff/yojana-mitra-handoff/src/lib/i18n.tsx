import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

// To add a language: add its code to LANGUAGES and a matching dictionary below.
export const LANGUAGES = [
  { code: "en", label: "English" },
  { code: "hi", label: "हिंदी" },
] as const;
export type Lang = (typeof LANGUAGES)[number]["code"];

const en = {
  home: "Home",
  findSchemes: "Find Schemes",
  howItWorks: "How It Works",
  about: "About",
  login: "Login",
  register: "Register",
  logout: "Logout",
  dashboard: "Dashboard",
  mySchemes: "My Schemes",
  chat: "Chat",
  chatWithAI: "Chat with AI",
  profile: "Profile",
  heroTitle: "Find Government Schemes Made for You",
  heroSub:
    "Tell us a little about yourself and let our AI assistant help you discover government schemes you may be eligible for.",
  findMySchemes: "Find My Schemes",
  startNow: "Start Now",
  viewSchemes: "View Schemes",
  startChat: "Start Chat",
  editProfile: "Edit Profile",
  hello: "Hello",
  dashSub: "Let's find government schemes that may be useful for you.",
  viewDetails: "View Details",
  saveScheme: "Save Scheme",
  saved: "Saved",
  typeMessage: "Type your message...",
  send: "Send",
  yourInfo: "Your Information",
  notProvided: "Not provided",
  editInfo: "Edit Information",
};
type Dict = typeof en;

const hi: Dict = {
  home: "होम",
  findSchemes: "योजनाएँ खोजें",
  howItWorks: "यह कैसे काम करता है",
  about: "हमारे बारे में",
  login: "लॉगिन",
  register: "रजिस्टर",
  logout: "लॉगआउट",
  dashboard: "डैशबोर्ड",
  mySchemes: "मेरी योजनाएँ",
  chat: "चैट",
  chatWithAI: "AI से बात करें",
  profile: "प्रोफ़ाइल",
  heroTitle: "आपके लिए बनी सरकारी योजनाएँ खोजें",
  heroSub:
    "अपने बारे में थोड़ा बताइए और हमारा AI सहायक आपको उन सरकारी योजनाओं को खोजने में मदद करेगा जिनके लिए आप पात्र हो सकते हैं।",
  findMySchemes: "मेरी योजनाएँ खोजें",
  startNow: "अभी शुरू करें",
  viewSchemes: "योजनाएँ देखें",
  startChat: "चैट शुरू करें",
  editProfile: "प्रोफ़ाइल बदलें",
  hello: "नमस्ते",
  dashSub: "आइए आपके लिए उपयोगी सरकारी योजनाएँ खोजें।",
  viewDetails: "विवरण देखें",
  saveScheme: "योजना सहेजें",
  saved: "सहेजी गई",
  typeMessage: "अपना संदेश लिखें...",
  send: "भेजें",
  yourInfo: "आपकी जानकारी",
  notProvided: "नहीं दी गई",
  editInfo: "जानकारी बदलें",
};

const dictionaries: Record<Lang, Dict> = { en, hi };

type Ctx = { lang: Lang; setLang: (l: Lang) => void; t: (k: keyof Dict) => string };
const I18nContext = createContext<Ctx | null>(null);

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");
  useEffect(() => {
    const saved = localStorage.getItem("ss_lang") as Lang | null;
    if (saved && saved in dictionaries) setLangState(saved);
  }, []);
  const setLang = (l: Lang) => {
    setLangState(l);
    localStorage.setItem("ss_lang", l);
  };
  const t = (k: keyof Dict) => dictionaries[lang][k] ?? en[k];
  return <I18nContext.Provider value={{ lang, setLang, t }}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error("useI18n must be used inside I18nProvider");
  return ctx;
}
