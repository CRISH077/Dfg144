# KISU Frontend — Milestone 1

Vite + React + TypeScript + Tailwind PWA implementing the full KISU UI from the mockups: splash, auth, chat (streaming), tools, memory, settings, plugins, voice assistant, and agent picker — all wrapped in the dark, dotted "Nothing"-inspired visual language.

## What's real vs. what's UI-only

**Fully wired to the backend:**
- Register / Login (JWT stored locally)
- Chat with streaming responses (SSE) through OpenRouter's free models
- Model picker in Settings (pulled live from `GET /chat/models`)
- Plugin list in Tools/Plugins pages (pulled from `GET /plugins`)
- Agent picker — each agent sends a different system prompt to the same backend

**UI-only for now (backend doesn't support these yet):**
- Voice output / TTS
- Image generation, code runner, file analyzer, web search (shown as "Coming soon" until their backend plugins exist)
- Memory categories other than chat history count (Personal Info, Preferences, Notes are placeholders — 0 items — until a memory feature is built)

Voice **input** actually works via the browser's Web Speech API where supported (Chrome/Android); it gracefully shows a fallback message where it isn't.

## Getting started

```bash
cd kisu-frontend
npm install
npm run dev
```

Opens at `http://localhost:5173`. On first launch, register an account, then go to **Settings → Backend URL** and point it at your Render backend (e.g. `https://your-app.onrender.com`) — it defaults to `http://localhost:4000` for local testing against the backend running on your machine.

## Connecting to your deployed backend

1. Open the app → Sidebar → Settings
2. Tap **Backend URL**, paste your Render URL, tap Save
3. The model list in Settings should populate — if it doesn't, check that your backend's `CORS_ORIGIN` env var includes this frontend's URL (Vercel will give you one after deploying, e.g. `https://kisu.vercel.app`)

## Deploying to Vercel

1. Push this project to GitHub (same as the backend — root of the repo should contain `package.json`)
2. vercel.com → New Project → import the repo
3. Framework preset: **Vite** (auto-detected)
4. Build command: `npm run build`, Output directory: `dist` (defaults, shouldn't need changing)
5. Deploy

After deploying, go back to your **Render backend's** environment variables and update `CORS_ORIGIN` to your new Vercel URL, so the backend accepts requests from it.

## Architecture

```
src/
  components/
    layout/     AppShell, BottomNav, Sidebar, TopBar
    chat/       ChatMessageBubble, ChatInput, PlanningSteps
    ui/         KisuMark, KisuWordmark, IconButton, ListRow, Toggle
  pages/        One file per screen (Splash, Login, Chat, Tools, Memory, Settings, Plugins, Voice, NewChat)
  store/        Zustand stores — auth, chat, settings, ui (all persisted to localStorage except ui)
  lib/          api.ts (backend client + SSE streaming), agents.ts (agent system prompts), utils.ts
  types/        Shared TypeScript types
```

## Design notes

- **Local-first storage**: conversations, settings, and auth token persist to localStorage via Zustand's persist middleware — matches the spec's "data stays on the user's device" requirement. IndexedDB migration for larger histories is a natural next step, not done in this milestone.
- **Agents are a frontend concept for now**: picking "Research Agent" vs "Code Agent" changes the system prompt sent with each message, but there's no backend-side agent orchestration (tool selection, multi-step planning) yet — the PlanningSteps UI during chat is a visual affordance, not a real multi-step agent loop. That's the natural next backend milestone.
- **PWA**: installable via vite-plugin-pwa, using a generated SVG icon (favicon.svg) rather than pre-rendered PNGs — swap in real app icons before a real store/public release.

## Next milestone (needs your approval)

Suggest: wire up a real backend-side agent loop (the PlanningSteps states currently shown are simulated) and add the Web Search plugin so Tools stops saying "Coming soon" for at least one more item.
