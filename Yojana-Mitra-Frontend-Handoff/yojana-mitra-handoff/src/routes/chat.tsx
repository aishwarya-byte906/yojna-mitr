
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/chat")({
  component: Chat,
});

function Chat() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <h1 className="text-3xl font-extrabold">
        Yojna Mitr Assistant
      </h1>
      <p className="mt-2 text-muted-foreground">
        Find government schemes based on your eligibility.
      </p>

      <iframe
        src="http://localhost:3000/"
        title="Yojna Mitr Scheme Assistant"
        className="mt-6 w-full rounded-xl border"
        style={{ height: "850px" }}
      />
    </div>
  );
}
