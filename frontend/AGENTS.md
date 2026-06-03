<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.

# This Project is Using Mantine v9
Always use the Docs: https://mantine.dev/llms.txt

# This Project is Using Tailwind
Always use Tailwind for all css actions
<!-- END:nextjs-agent-rules -->

# Project: IWA frontend

A Next.js frontend for a simple AI chat UI. The chat talks to a **LangGraph
server** via the `useStream` hook; the rest is Mantine + Tailwind.

## Stack (verified against `package.json` / installed `node_modules`)

| Thing      | Version / detail |
|------------|------------------|
| Next.js    | `16.2.7`, **Turbopack** (App Router) |
| React      | `19.2.x` |
| Mantine    | `^9.3.0` — **v9, not v8** (the rule block above is auto-generated; trust this table) |
| Tailwind   | **v4** (`@tailwindcss/postcss`), CSS-first config — no `tailwind.config.js` |
| LangChain  | `@langchain/react` (`useStream`) + `@langchain/core` |
| TypeScript | `5.x`, strict; path alias `@/*` → `./*` (so `@/app/lib/...`) |

## Commands

- `npm run dev` — dev server on **http://localhost:3000**
- `npm run build` — production build (also runs full TS typecheck)
- `npm run lint` — ESLint (`eslint-config-next`)
- `npx tsc --noEmit` — typecheck only (lint does NOT catch all type errors; run this too)

## The AI chat

- Entry: `app/page.tsx` → `app/components/chat/Chat.tsx` (`"use client"`).
- Data layer: `useStream({ assistantId: "agent", apiUrl: "http://localhost:2024" })`
  from `@langchain/react`. A LangGraph server must be running on `:2024`.
- `useStream` exposes `messages: BaseMessage[]` (token-streamed), `toolCalls`,
  `submit`, `stop`, `isLoading`, `error`. Submit only the **new** human message —
  `submit({ messages: [{ type: "human", content }] })` — the server thread
  accumulates state.
- **Markdown**: assistant (`ai`) turns render via `react-markdown` + `remark-gfm`
  in `Markdown.tsx` (GFM tables/lists/code, links open in a new tab). It produces
  React elements — no `dangerouslySetInnerHTML`, so no sanitizer needed. Styling
  uses `@tailwindcss/typography`'s `prose` classes (enabled with
  `@plugin "@tailwindcss/typography";` in `globals.css`). User (`human`) turns
  stay plain `whitespace-pre-wrap` text.
- **Tool calls** (incl. nested / tool-is-an-agent): shown as a **Mantine `Tree`
  of tool names** in `ToolCallTree.tsx` — names only, no args/output cards; a
  child tool is a leaf of its parent. `stream.toolCalls` is the flat
  `AssembledToolCall[]`; for a plain `@tool` that wraps a `create_agent` (our
  backend) `stream.subagents` / `stream.subgraphs` stay **empty** and the inner
  calls instead arrive in `stream.toolCalls` tagged with a `namespace` (root
  `[]`, inner `["tools:<uuid>"]`). `buildToolCallIndex` walks that
  execution-ordered list and links a call in namespace `[...p, x]` to the
  most-recent call in `[...p]` to build the parent→child tree (no scoped hooks).
  The `Tree` is rendered fully expanded (`getTreeExpandedState(data, "*")`),
  `withLines`, and keyed by structure so it stays expanded as calls stream in.
  `renderNode` shows a `ThemeIcon` per node — agent icon (`RobotIcon`) for root
  tools (`level === 1`), wrench (`WrenchIcon`) for nested ones, from
  `@phosphor-icons/react`.
- `BaseMessage.content` is a **string OR an array of content blocks**; use
  `msg.text` (the accessor on `BaseMessage`) rather than `String(content)`.
- Roles come from `msg.getType()` (`"human" | "ai" | "tool" | ...`). `getType()`
  returns a branded `string`, so `!==` does NOT narrow it — map to a literal.

## Project structure

```
app/
  layout.tsx                 # imports ./globals.css, MantineProvider, ColorSchemeScript
  globals.css                # CSS @layer order + Tailwind + Mantine imports (see below)
  page.tsx                   # renders <Chat />
  components/chat/           # Chat, MessageList, ChatMessage, ChatInput, ToolCallTree, Markdown
postcss.config.mjs           # SINGLE postcss config (Mantine preset + Tailwind)
```

## ⚠️ CSS pipeline — the easy way to break this project

This setup was broken once and fixed deliberately. Do not regress it:

1. **One PostCSS config only** (`postcss.config.mjs`). It runs BOTH
   `postcss-preset-mantine` (+ `postcss-simple-vars`) AND `@tailwindcss/postcss`.
   Never add a second `postcss.config.cjs` — PostCSS loads only one file and the
   `.cjs` would silently win, disabling Tailwind.
2. **`globals.css` is the single style entry** and MUST be imported (it is, in
   `layout.tsx`). It declares the cascade order and imports both:
   ```css
   @layer theme, base, mantine, components, utilities;
   @import "tailwindcss";
   @import "@mantine/core/styles.layer.css";   /* layered, NOT styles.css */
   ```
   This order puts Mantine **above** Tailwind preflight (so the reset can't
   clobber Mantine) and **below** Tailwind utilities (so utility classes win).
3. **Verify a CSS change actually applied**: `npm run build`, then grep the
   emitted `.next/static/**/*.css` for a utility you used (e.g. `max-w-2xl`) and
   for `@layer mantine`. An empty/tiny CSS bundle means the pipeline is broken.

## Hydration

`Chat` is a `useStream` client component fed by external, browser-only data, so
**props derived from runtime state must not differ between the server render and
the first client render** or React throws a hydration mismatch. Pattern in
`ChatInput.tsx`: a `useHydrated()` helper (built on `useSyncExternalStore`,
returns `false` on server + during hydration, `true` after) gates the derived
`disabled` prop so both first renders agree, then it upgrades post-hydration.
Reach for this (not `useEffect(() => setState(true))`, which trips the
`react-hooks/set-state-in-effect` lint) for any render-time value that depends on
client-only state.

## Styling conventions

- **Mantine components** for behavior/accessibility (`Paper`, `Textarea`,
  `ActionIcon`, `ScrollArea`, `Loader`, `Alert`, …).
- **Tailwind utilities** for layout/spacing (`flex`, `gap-*`, `max-w-*`, `h-dvh`).
- **Do NOT use Tailwind's `dark:` variant** — it keys off `prefers-color-scheme`
  / a `.dark` class and does **not** sync with Mantine's
  `[data-mantine-color-scheme]`. For theme-adaptive surfaces use Mantine CSS
  vars: `var(--mantine-color-body)`, `var(--mantine-color-default-border)`,
  `var(--mantine-color-default-hover)`. There is no `dark-600` Tailwind color.
- Mobile-first: `h-dvh` roots, input pinned bottom, bubbles `max-w-[85%]`,
  widen the conversation column on larger screens with `sm:`/`md:` + `max-w-2xl`.

## Before finishing any change

Run `npm run lint` **and** `npx tsc --noEmit` **and** `npm run build`. All three
must pass. For visual/CSS work, also confirm the emitted CSS contains your
classes (see CSS pipeline §3).
