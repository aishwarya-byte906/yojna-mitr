import { createFileRoute, Link } from "@tanstack/react-router";
import { HowItWorksSteps } from "@/components/HomeSections";
import { PageHeader } from "@/components/ProtectedRoute";
import { btn } from "@/components/Btn";

export const Route = createFileRoute("/how-it-works")({
  head: () => ({
    meta: [
      { title: "How It Works — SchemeSaathi" },
      { name: "description", content: "Four simple steps to discover government schemes with SchemeSaathi." },
      { property: "og:title", content: "How It Works — SchemeSaathi" },
      { property: "og:description", content: "Tell us about yourself, chat with AI, find schemes and apply." },
    ],
  }),
  component: () => (
    <div className="mx-auto max-w-6xl px-4 py-14">
      <PageHeader title="How It Works" subtitle="From a simple conversation to the official application portal." />
      <HowItWorksSteps />
      <Link to="/find-schemes" className={btn({ size: "lg" }) + " mt-10"}>Get Started</Link>
    </div>
  ),
});
