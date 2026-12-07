# Blank website

A clean HTML, CSS and JavaScript starting point with Vite's live reload.
No framework, accounts, database or external services are needed.

## Run locally

```sh
bun install
bun run dev
```

Open the URL printed by Vite. The server binds to `0.0.0.0` so it also works
in a Freebuff Cloud preview.

## Make it yours

- `index.html` — page content, title and description.
- `src/style.css` — styles, colors and typography.
- `src/main.js` — browser behavior and the stylesheet import.
- `public/` — create this folder for images and other static files.

Replace the greeting with your website. Add a framework only if your project
needs one.

## How the assistant knows the site

`npm run build` reads the HTML pages and regenerates `public/knowledge.json`.
Scratch retrieves the relevant service, project and post sections for each
question, and the build includes the current page in its context. Edit the pages
and rebuild; there is no prompt to update by hand.

## Free model (Groq)

The assistant defaults to Groq's free API: no card, 1,000 requests/day and
200K tokens/day per model. Create a free key at
[console.groq.com/keys](https://console.groq.com/keys) and add it in
Sites → Secrets as `GROQ_API_KEY`. The default model is
`openai/gpt-oss-120b`; set `CHAT_MODEL` to use another Groq model.

Provider selection is automatic:

- `GROQ_API_KEY` set → Groq (free)
- only `OPENAI_API_KEY` set → Freebuff (paid)
- `CHAT_PROVIDER=groq` or `CHAT_PROVIDER=freebuff` forces one

Groq enforces the free-tier limits. When they are reached the widget shows a
friendly retry message. Check Groq's current rate-limit and data-use terms
before sending visitor conversations through it.

## Owner inbox

The owner-only inbox lives at `/inbox`. It uses Sign in with Freebuff and only
the owner can read the D1 conversations and messages.

Before the first sign-in, add `OWNER_EMAILS` in Sites → Secrets (comma-separated
verified Freebuff account emails). The first matching account to sign in claims
the inbox; after that it is locked to that account's stable Freebuff `sub`. To
lock it explicitly instead, set `OWNER_SUBS` to the owner's Freebuff `sub`.

The inbox is not linked from the public navigation. `/api/inbox` returns 401
when signed out and 403 for any other account.

## Check the assistant

After the Sites secrets exist, copy them into `.env` and run:

```sh
npm run check:chat
```

It reports whether a failure is the API key, the base URL or the model id, then
checks the live site's Origin lockdown, D1 and one real chat message. Secret
values are never printed. Use `-- --url <preview-url>` to check another deploy.

## Build and publish

```sh
bun run build
bun run preview
```

The build produces `dist/`. When the user asks to publish on Freebuff Sites,
use `sites_deploy` with `deploy.json`. Its tiny `worker/index.js` serves the
built assets through the platform's `ASSETS` binding. The static pages need no
secrets; the assistant needs a model key. Other static hosts can serve `dist/`
directly, but `/api/chat` needs a Worker runtime.
