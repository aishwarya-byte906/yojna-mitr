# Yojana Mitra — Frontend Handoff

A responsive SchemeSaathi/Yojana Mitra frontend for discovering Indian government schemes. This package contains the frontend only; no production backend, AI assistant, or voice input is connected.

## Run locally

Requirements: a recent Node.js version and npm.

```sh
npm install
npm run dev
```

Open the local address printed by the dev server. To run the existing checks, use `npm test` and `npm run lint`.

## Current app behavior

- Scheme catalogue and eligibility results use sample data in `src/data/schemes.ts` and `src/services/api.ts`.
- Login, registration, saved schemes, and profile state are frontend-only demo behavior in `src/lib/auth.tsx`; they are not secure accounts or persistent server storage.
- The chat screen is UI-only. `src/services/aiService.ts` returns a placeholder reply.
- Microphone controls are visual placeholders and do not record audio.
- English and Hindi interface copy is in `src/lib/i18n.tsx`.

## Integration handoff

- Replace the mock functions in `src/services/api.ts` with calls to the planned Node.js/Express API for authentication, schemes, eligibility, and saved items.
- Connect `sendChatMessage` in `src/services/aiService.ts` to a server endpoint; keep AI provider credentials on the server, not in browser code.
- Add voice interaction through a clearly defined audio/transcription endpoint and connect the microphone controls in `src/components/HomeChatBar.tsx` and `src/routes/chat.tsx`. Request microphone permission only when the user activates voice input, and provide a typed-input fallback.
- The UI is built with React, TypeScript, TanStack Start/Router, Tailwind CSS, and Lucide icons. Preserve the existing route structure under `src/routes/`.

## Project scripts

- `npm run dev` — local development
- `npm run build` — production build
- `npm test` — test suite
- `npm run lint` — lint source
