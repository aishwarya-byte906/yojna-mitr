
import type { Scheme } from "@/data/schemes";
import type { Profile, User } from "@/lib/auth";

const API_URL = "http://localhost:5000/api";

const wait = (ms = 300) =>
  new Promise((resolve) => setTimeout(resolve, ms));

type BackendScheme = {
  _id: string;
  name: string;
  hindiName?: string;
  coverage?: string;
  category: string;
  hindiCategory?: string;
  eligibility?: string;
  eligibilityHindi?: string;
  ageRequirement?: string;
  incomeRequirement?: string;
  categoryRequirement?: string;
  benefits?: string;
  benefitsHindi?: string;
  documents?: string[];
  documentsHindi?: string[];
  applicationProcess?: string;
  applicationProcessHindi?: string;
  officialLink?: string;
  state?: string;
};

function toArray(value?: string | string[]): string[] {
  if (!value) return [];
  if (Array.isArray(value)) return value;

  return value
    .split(/\n|;|(?<=\.)\s+/)
    .map((item) => item.trim())
    .filter(Boolean);
}

function mapScheme(item: BackendScheme): Scheme {
  return {
    id: item._id,
    name: item.name,
    description: item.coverage || item.benefits || item.eligibility || "",
    category: item.category,
    state: item.state || "All India",
    benefits: toArray(item.benefits),
    eligibility: toArray(item.eligibility),
    documents: toArray(item.documents),
    applicationSteps: toArray(item.applicationProcess),
    officialLink: item.officialLink || "",
  };
}

async function request<T>(endpoint: string, options?: RequestInit): Promise<T> {
  const response = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...options?.headers,
    },
  });

  const result = await response.json();

  if (!response.ok || result.success === false) {
    throw new Error(result.message || "Something went wrong");
  }

  return result as T;
}

export async function loginUser(
  email: string,
  _password: string
): Promise<User> {
  await wait();
  return {
    name: email.split("@")[0] ?? email,
    email,
    profile: {},
  };
}

export async function registerUser(
  name: string,
  email: string,
  _password: string,
  language: string
): Promise<User> {
  await wait();
  return {
    name,
    email,
    profile: { language },
  };
}

export async function getSchemes(): Promise<Scheme[]> {
  const result = await request<{ data: BackendScheme[] }>(
    "/schemes?limit=100"
  );
  return result.data.map(mapScheme);
}

export async function getSchemeById(
  id: string
): Promise<Scheme | undefined> {
  try {
    const result = await request<{ data: BackendScheme }>(
      `/schemes/${id}`
    );
    return mapScheme(result.data);
  } catch {
    return undefined;
  }
}

export async function checkEligibility(
  profile: Profile
): Promise<Scheme[]> {
  const details = profile as {
  state?: string;
  category?: string;
  age?: string;
};

  const result = await request<{ data: BackendScheme[] }>(
    "/schemes/recommend",
    {
      method: "POST",
      body: JSON.stringify({
        state: details.state,
        category: details.category,
        age: details.age,
      }),
    }
  );

  return result.data.map(mapScheme);
}

export async function saveScheme(_id: string): Promise<void> {
  // Saved-scheme backend endpoint is not implemented yet.
  return;
}

export async function getSavedSchemes(ids: string[]): Promise<Scheme[]> {
  const allSchemes = await getSchemes();
  return allSchemes.filter((scheme) => ids.includes(scheme.id));
}
