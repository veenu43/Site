# Building a Professional Next.js Portfolio with an AI "Digital Twin" Chat

This tutorial explains, from beginner level, how this website was built and how the AI chat feature works.

You will learn:
- What technologies are being used and why
- How the website is structured
- How the OpenRouter-powered Digital Twin chat works
- A detailed review of the important code with examples
- Practical ideas to improve the project further

---

## 1) Technology Summary (What We Used)

### Core stack
- **Next.js (App Router)**: React framework for frontend + backend API routes in one project
- **React**: UI library used by Next.js
- **TypeScript**: Safer JavaScript with type checking
- **CSS (custom, no UI framework)**: Custom styling for a premium visual design

### AI and content formatting
- **OpenRouter API**: Unified API for LLM providers
- **Model**: `openai/gpt-oss-120b:free`
- **react-markdown + remark-gfm**: Renders Markdown responses nicely (including tables)

### Tooling
- **ESLint**: Linting and code-quality checks
- **Next build**: Production build validation

---

## 2) High-Level Project Walkthrough

At a high level, this app has **3 layers**:

1. **Website UI layer**
   - Hero section, about, career timeline, certifications, portfolio placeholder
   - A polished "Digital Twin Chat" section

2. **Client-side chat logic**
   - Collects user input
   - Sends messages to the server endpoint (`/api/digital-twin`)
   - Renders model replies with Markdown formatting

3. **Server-side AI route**
   - Reads `OPENROUTER_API_KEY` from `.env`
   - Adds system instructions (the "digital twin identity")
   - Calls OpenRouter with model `openai/gpt-oss-120b:free`
   - Returns cleaned AI response back to the browser

### Data flow in one sentence
**User types question -> client posts messages -> Next.js API route calls OpenRouter -> response comes back -> UI renders formatted answer.**

---

## 3) Folder Structure (Important Files)

```text
src/
  app/
    api/
      digital-twin/
        route.ts          # Server API route for AI chat
    globals.css           # All styling
    layout.tsx            # App shell + metadata
    page.tsx              # Main landing page sections
  components/
    DigitalTwinChat.tsx   # Chat UI and client logic

.env                      # OPENROUTER_API_KEY
tutorial.md               # This guide
```

---

## 4) Step-by-Step: What Was Built

## Step A: Website foundation with Next.js

The app uses Next.js with App Router. The page content was added in `src/app/page.tsx`:
- Hero with intro and CTA buttons
- About section
- Career journey timeline
- Certifications and education
- Portfolio placeholder for future expansion

The site was styled in `src/app/globals.css` with:
- Dark premium theme
- Gradient/glass effects
- Responsive layout and spacing

---

## Step B: Add Digital Twin backend route

A server route was created at:

`src/app/api/digital-twin/route.ts`

Responsibilities of this file:
1. Read `OPENROUTER_API_KEY`
2. Validate request body
3. Add system prompt context for Vinit's profile
4. Call OpenRouter
5. Return a clean `reply` string

### Backend code sample (simplified)

```ts
const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
  method: "POST",
  headers: {
    Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}`,
    "Content-Type": "application/json",
    "HTTP-Referer": "http://localhost:3000",
    "X-Title": "Vinit Kumar Digital Twin",
  },
  body: JSON.stringify({
    model: "openai/gpt-oss-120b:free",
    messages: [
      { role: "system", content: DIGITAL_TWIN_CONTEXT },
      ...messagesFromClient,
    ],
  }),
});
```

Why this is good for beginners:
- Keeps API key on server (safe)
- Prevents exposing secrets in browser code
- Central place for prompt and model configuration

---

## Step C: Add chat component on frontend

A client component was added:

`src/components/DigitalTwinChat.tsx`

This component handles:
- chat messages state
- input state
- loading/error state
- sending messages to `/api/digital-twin`
- rendering conversation bubbles

### Frontend send logic (simplified)

```tsx
const response = await fetch("/api/digital-twin", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ messages: nextMessages }),
});
```

---

## Step D: Professional answer formatting (Markdown + tables)

Initially, plain text was rendered. That can look messy for long answers and tables.

So Markdown rendering was added:
- `react-markdown`
- `remark-gfm` (GitHub Flavored Markdown)

### Rendering code sample

```tsx
<ReactMarkdown remarkPlugins={[remarkGfm]}>
  {message.content}
</ReactMarkdown>
```

This enables:
- headings
- bullet/numbered lists
- bold/code blocks
- **tables** (critical fix requested)

---

## Step E: Enter key behavior for better UX

The input now supports:
- `Enter` -> send message
- `Shift+Enter` -> new line

### Keyboard handler sample

```tsx
const onInputKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
  if (event.key === "Enter" && !event.shiftKey) {
    event.preventDefault();
    if (canSend) void sendMessage();
  }
};
```

---

## 5) Detailed Code Review (Beginner-Friendly)

## A) `src/app/api/digital-twin/route.ts`

This is the most important "backend" file in the app.

### What it does well
- Checks if API key exists
- Validates input JSON
- Limits how many messages are sent (`slice(-12)`) to control payload size
- Handles OpenRouter errors and returns readable messages
- Uses strong system prompt to keep AI answers accurate and professional

### Why the system prompt matters
Without a clear system prompt, model answers may:
- invent details
- answer with inconsistent tone
- ignore requested formatting

This project solved that by encoding:
- career facts
- behavior rules
- formatting expectations (including Markdown table requests)

---

## B) `src/components/DigitalTwinChat.tsx`

This is the main interactive frontend component.

### Key concepts for beginners
- `useState` for data that changes over time:
  - `messages`
  - `input`
  - `loading`
  - `error`
- `sendMessage()` performs async fetch call
- `onSubmit` and `onKeyDown` improve input UX

### Why state updates are done this way
- A copy of current messages is created and appended with the user message
- UI updates immediately (feels responsive)
- Server response is then appended as assistant reply

This is a standard chat UI pattern.

---

## C) `src/app/page.tsx`

This file is the main website content. It uses arrays for timeline/highlights/certifications and maps through them to render reusable blocks.

Why this is good:
- easier to maintain than hardcoding repeated HTML blocks
- easy to extend later (portfolio projects can follow same pattern)

---

## D) `src/app/globals.css`

Custom CSS delivers the "enterprise meets edgy" style.

It includes:
- design tokens via CSS variables (`--bg`, `--text`, `--primary`)
- card and panel styling
- timeline visuals
- chat bubble and markdown table styling

For beginners: this file is your visual control center.

---

## 6) How to Run the Project Locally

From project root (`d:\Workspace\Site`):

```bash
npm run dev
```

Then open:

- [http://localhost:3000](http://localhost:3000)

Validation commands:

```bash
npm run lint
npm run build
```

---

## 7) Common Beginner Questions

### Q1: Why not call OpenRouter directly from browser?
Because your API key would be exposed to users. Using a Next.js route keeps the key server-side.

### Q2: Why use Markdown rendering?
AI replies often contain structure (headings, bullets, tables). Markdown rendering preserves readability.

### Q3: Why TypeScript?
It catches bugs early (wrong types, missing fields, invalid assumptions).

### Q4: Why keep chat and page in separate files?
It improves maintainability and keeps components focused.

---

## 8) Self-Review: 5 Improvements to Make Next

1. **Add streaming responses**
   - Show token-by-token output for a more live chat feel.

2. **Persist chat history**
   - Save conversation in local storage or a database so refresh does not clear chat.

3. **Add stronger safety and guardrails**
   - Add input length limits, rate limiting, and basic abuse filtering on `/api/digital-twin`.

4. **Improve mobile table experience**
   - Add horizontal scroll container + sticky headers for very wide Markdown tables.

5. **Extract content to config/JSON**
   - Move profile/timeline/certification data into a structured content file or CMS for easier updates without touching code.

---

## 9) Final Takeaway

You now have a modern Next.js portfolio site with a polished AI Digital Twin chat that:
- uses secure server-side AI calls
- renders professional Markdown answers (including tables)
- supports strong UX patterns like Enter-to-send
- is structured so future portfolio expansion is straightforward

If you want, the next tutorial can cover **adding streaming AI responses + persistent chat memory** step-by-step.
