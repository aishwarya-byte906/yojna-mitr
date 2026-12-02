import { Link, useNavigate } from "@tanstack/react-router";
import { Bot, MessageCircle, Mic, SendHorizonal } from "lucide-react";
import { useState } from "react";
import { useI18n } from "@/lib/i18n";
import { btn } from "@/components/Btn";

// Thin search bar on the home page. Sends the question to the chat page.
export function HomeChatBar() {
  const nav = useNavigate();
  const { t } = useI18n();
  const [text, setText] = useState("");
  const go = (q: string) => q.trim() && nav({ to: "/chat", search: { q: q.trim() } });

  return (
    <section className="mx-auto max-w-3xl px-4 pb-8">
      <form onSubmit={(e) => { e.preventDefault(); go(text); }} className="flex items-center gap-2 rounded-full border bg-card p-1 pl-4 shadow-card">
        <Bot className="h-5 w-5 shrink-0 text-primary" />
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Ask Yojana Mitra about government schemes..."
          aria-label="Ask about government schemes"
          className="h-10 min-w-0 flex-1 bg-transparent text-sm text-foreground outline-none md:text-base"
        />
        <button type="button" className="grid h-10 w-10 shrink-0 place-items-center rounded-full text-muted-foreground hover:text-primary" aria-label="Voice input (coming soon)" title="Voice input (coming soon)">
          <Mic className="h-5 w-5" />
        </button>
        <button type="submit" className="inline-flex h-10 shrink-0 items-center gap-2 rounded-full bg-primary px-4 text-sm font-semibold text-primary-foreground hover:bg-primary/90">
          <SendHorizonal className="h-4 w-4" /><span className="hidden sm:inline">{t("send")}</span>
        </button>
      </form>
      <div className="mt-4 flex flex-wrap justify-center gap-3">
        <Link to="/find-schemes" className={btn({ size: "lg" })}>{t("findMySchemes")}</Link>
        <Link to="/chat" className={btn({ variant: "dark", size: "lg" })}><MessageCircle className="h-4 w-4" />{t("chatWithAI")}</Link>
      </div>
    </section>
  );
}
