import { ArrowRight, BookOpenText, Bot, ClipboardCheck, ExternalLink, Languages, ListChecks, Search, Sparkles, UserRound, Send, FileCheck2 } from "lucide-react";

export const STEPS = [
  { icon: UserRound, title: "Tell Us About Yourself", text: "Provide basic information such as age, state, occupation and income." },
  { icon: Bot, title: "Chat With AI", text: "Our AI assistant asks relevant questions and understands your requirements." },
  { icon: Search, title: "Find Matching Schemes", text: "The system checks your information against scheme eligibility criteria." },
  { icon: Send, title: "Apply", text: "Understand benefits and documents, then visit the official application portal." },
];

export function HowItWorksSteps() {
  return (
    <ol className="grid gap-4 md:grid-cols-4">
      {STEPS.map((s, i) => (
        <li key={s.title} className="relative card-surface p-5">
          <div className="flex items-center justify-between">
            <span className="grid h-11 w-11 place-items-center rounded-lg bg-slate text-primary"><s.icon className="h-5 w-5" /></span>
            <span className="text-3xl font-extrabold text-border">0{i + 1}</span>
          </div>
          <h3 className="mt-4 font-bold">{s.title}</h3>
          <p className="mt-1.5 text-sm text-muted-foreground">{s.text}</p>
          {i < STEPS.length - 1 && (
            <ArrowRight className="hidden md:block absolute -right-4 top-1/2 z-10 h-6 w-6 -translate-y-1/2 rounded-full bg-background p-1 text-primary" />
          )}
        </li>
      ))}
    </ol>
  );
}

export const TRUST = [
  { icon: Sparkles, title: "Simple", text: "Understand schemes in easy language." },
  { icon: UserRound, title: "Personalized", text: "Get recommendations based on your information." },
  { icon: Languages, title: "Multilingual", text: "Interact in English or Hindi." },
  { icon: ExternalLink, title: "Official Links", text: "Access official government application portals." },
];

export const FEATURES = [
  { icon: Bot, title: "AI Assistant", text: "Ask questions naturally instead of searching complicated government websites." },
  { icon: ListChecks, title: "Scheme Recommendations", text: "See schemes relevant to your profile." },
  { icon: BookOpenText, title: "Simple Explanations", text: "Understand benefits and eligibility in easy language." },
  { icon: ClipboardCheck, title: "Document Checklist", text: "Know which documents you may need." },
  { icon: Languages, title: "Multilingual", text: "English and Hindi support." },
  { icon: FileCheck2, title: "Official Application Links", text: "Go straight to official government portals." },
];
