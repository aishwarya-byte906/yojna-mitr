import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

// Frontend-only session. Replace with tokens from the Express backend later.
export type Profile = {
  age?: string;
  state?: string;
  occupation?: string;
  student?: string;
  income?: string;
  category?: string;
  language?: string;
};
export type User = { name: string; email: string; profile: Profile };

type Ctx = {
  user: User | null;
  ready: boolean;
  login: (u: User) => void;
  logout: () => void;
  updateProfile: (p: Profile) => void;
  saved: string[];
  viewed: string[];
  toggleSave: (id: string) => void;
  markViewed: (id: string) => void;
};
const AuthContext = createContext<Ctx | null>(null);

function read<T>(key: string, fallback: T): T {
  try {
    const v = localStorage.getItem(key);
    return v ? (JSON.parse(v) as T) : fallback;
  } catch {
    return fallback;
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [saved, setSaved] = useState<string[]>([]);
  const [viewed, setViewed] = useState<string[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setUser(read("ss_user", null));
    setSaved(read("ss_saved", []));
    setViewed(read("ss_viewed", []));
    setReady(true);
  }, []);

  const persistUser = (u: User | null) => {
    setUser(u);
    if (u) localStorage.setItem("ss_user", JSON.stringify(u));
    else localStorage.removeItem("ss_user");
  };

  const value: Ctx = {
    user,
    ready,
    login: persistUser,
    logout: () => persistUser(null),
    updateProfile: (p) => user && persistUser({ ...user, profile: { ...user.profile, ...p } }),
    saved,
    viewed,
    toggleSave: (id) => {
      const next = saved.includes(id) ? saved.filter((s) => s !== id) : [...saved, id];
      setSaved(next);
      localStorage.setItem("ss_saved", JSON.stringify(next));
    },
    markViewed: (id) => {
      setViewed((prev) => {
        const next = [id, ...prev.filter((v) => v !== id)].slice(0, 20);
        localStorage.setItem("ss_viewed", JSON.stringify(next));
        return next;
      });
    },
  };
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
  return ctx;
}

export const DEMO_USER: User = {
  name: "Priya Sharma",
  email: "demo@schemesaathi.in",
  profile: {
    age: "19",
    state: "Madhya Pradesh",
    occupation: "Student",
    student: "Yes",
    income: "₹1,50,000",
    category: "OBC",
    language: "Hindi",
  },
};
