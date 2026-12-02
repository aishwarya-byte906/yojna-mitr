// AI chat service — UI-only placeholder.
// The chatbot is NOT implemented here. Connect this to your backend endpoint
// (e.g. POST /api/chat) which will call the AI API and return:
//   { reply: string, collected: Profile, schemeIds?: string[] }

import type { Profile } from "@/lib/auth";

export type ChatMessage = { id: string; role: "user" | "assistant"; text: string };
export type ChatResponse = { reply: string; collected: Profile };

export async function sendChatMessage(_history: ChatMessage[], _message: string): Promise<ChatResponse> {
  // Replace with:
  // const res = await fetch(`${API_URL}/chat`, { method: "POST", body: JSON.stringify({ history, message }) });
  // return res.json();
  await new Promise((r) => setTimeout(r, 700));
  return {
    reply:
      "The AI assistant is not connected yet. Once the backend is ready, I'll reply here and ask follow-up questions to find schemes for you.",
    collected: {},
  };
}
