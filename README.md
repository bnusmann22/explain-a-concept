# Explain a Concept

A daily practice tool for improving the skill of explaining ideas clearly. Pick a
concept, write your own explanation, and get structured AI feedback on accuracy,
clarity, and simplicity — inspired by the protégé effect.

Ported from a single-file HTML prototype to **Next.js (App Router) + TypeScript +
Tailwind CSS**.

## Features

- 20 built-in concepts, with a shuffle button to jump to a random one
- Ink-and-paper visual identity (dark shell, paper-colored writing surface)
- Live word count while you write
- Server-side grading via the Anthropic API (`/api/grade` route — your API key
  never reaches the browser)
- Structured feedback across three dimensions (accuracy, clarity, simplicity),
  each with a 1–5 score and a one-line note
- Missing/underdeveloped points and a "try instead" alternative phrasing
- Per-concept attempt history, persisted in `localStorage` across sessions

## Getting started

### 1. Install dependencies

```bash
npm install
```

### 2. Add your Anthropic API key

Copy the example env file and fill in your key:

```bash
cp .env.example .env.local
```

```
ANTHROPIC_API_KEY=sk-ant-...
```

Get a key from [console.anthropic.com](https://console.anthropic.com/).

### 3. Run the dev server

```bash
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000).

### 4. Build for production

```bash
npm run build
npm start
```

## Project structure

```
app/
  api/grade/route.ts   # Server route that calls the Anthropic API
  layout.tsx            # Root layout, fonts, metadata
  page.tsx               # Main page: state, submit flow, layout
  globals.css             # Font imports + Tailwind directives
components/
  ConceptSelector.tsx    # Dropdown + shuffle button
  ExplanationPaper.tsx    # The paper-styled textarea
  FeedbackCard.tsx         # Scored feedback display
  HistoryList.tsx           # Past attempts for the current concept
lib/
  concepts.ts               # The concept list
  types.ts                   # Shared TypeScript types
```

## Notes

- Grading model: `claude-sonnet-4-6`. Change it in `app/api/grade/route.ts` if
  you'd like to use a different model.
- History is stored per-browser in `localStorage`, keyed by concept name. There's
  no backend database in this version — swap in one (e.g. Postgres, Supabase) if
  you want history to sync across devices.
- The API route strips markdown code fences before parsing the model's JSON
  response, matching the behavior of the original prototype.
