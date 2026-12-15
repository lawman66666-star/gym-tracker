# Gym Tracker (متتبّع الصالة)

A private gym diary and weekly schedule, in Arabic and English.

## Read first
- [docs/PRD.md](docs/PRD.md): what we are building and why.
- [docs/PLAN.md](docs/PLAN.md): milestones, tables and stack.

## Stack
- Next.js + TypeScript, plain CSS, port 3001.
- Supabase: its own project, never the shop's. SQL is in `supabase/migrations`. Keys are in `.env.local`.

## How to work
1. One milestone at a time, in the order of PLAN.md.
2. Plan before you build, and get the owner's OK.
3. After each part: do its "Try it" step, explain it in simple Arabic, commit, tick PLAN.md.
4. Never change docs/PRD.md without asking.

## Owner's rules (full text in the global CLAUDE.md, which wins on any conflict)
- The owner is not technical. Explain every SQL command in simple Arabic, English terms in brackets.
- Commit to local Git without asking. Ask before every push to GitHub.
- A push to `main` publishes the live site on Vercel at once.
- Ask before using any key, and before any step that deletes data.

## Rules from the plan
- Every text needs Arabic and English.
- Use colour tokens only (grey, white, black, red, plus the weight-plate colours blue, yellow, green, orange) and logical CSS, never `left`/`right`.
- Every table has RLS. A member reaches only their own rows.
- Database calls run on the server only.
- No sign-in screen (owner's choice): each device gets its own private diary through Supabase anonymous sign-in (`enter` in `src/lib/auth-actions.ts`). Email sign-in stays for existing accounts. Never make one diary open to everyone.
- The weekly summary uses OpenRouter (`OPENROUTER_API_KEY`, server only). Without the key the feature hides. If what we keep or send changes, update `src/lib/privacy.ts`.
- Any table change also updates `DATABASE.md`.
- The Sport to me shop is a read-only reference. Never edit it from here.
