# Build Plan — Version 1

Based on [PRD.md](PRD.md)

The database comes first, because the owner wants to learn it step by step. The app is built on top of it.
Each part must work and be committed before the next one starts.

## 1. How the pieces fit
| Part | Tool | What it does |
|---|---|---|
| Pages | Next.js (App Router, TypeScript) | Shows the app |
| Runtime | Node.js | Runs Next.js on this computer, port 3001 |
| Style | Plain CSS with design tokens | Same colours and font as Sport to me |
| Database | Supabase (its own new project, free plan) | Keeps all data |
| Accounts | Supabase Auth, `@supabase/ssr` | Email and password, safe cookies |

```
src/app/[lang]/       pages
src/components/       shared parts
src/lib/              database, text, exercises, calendar
supabase/migrations/  SQL for tables
DATABASE.md           the tables in simple words
```

### Rules for the whole build
- All text exists in Arabic and English.
- Only grey, white, black and red, through tokens in `globals.css`. Logical CSS only.
- Weight is in kg, in a number column. Dates are in date columns.
- Every table has row level security (RLS) from the moment it is created.
- Database calls run on the server only. Keys stay in `.env.local`.
- Real visit times are saved with their time zone and shown in the device's local time.

## 2. Milestones

### Phase A — Learn the database
- [x] **M1. Core: main table**
  - Create the Supabase project and the `workouts` table, locked with RLS.
  - Add 3 real rows. Answer two questions: "Which exercise has the heaviest weight?" and "How many kg did I lift in each exercise (sets × reps × weight)?"
  - Write `DATABASE.md`.
  - **Try it:** open Table Editor. See 3 rows and compare the answers.
  - **Commits:** `Create workouts table`, `Add three workouts`, `Answer two questions`
- [x] **M2. Level 2: records and feeling**
  - Create `personal_records` and explain how it connects.
  - Change one row only. Add `feeling` and fill it in every row.
  - **Try it:** Table Editor shows one changed row, and no empty feeling.
  - **Commits:** one for each step
- [x] **M3. Level 3: link, refill and security**
  - Add `record_id` to `workouts`, then ask a question that needs both tables.
  - Show the owner the SQL that empties `workouts`. Run it only after the owner says yes. Add 10 real rows.
  - Run the Supabase security advice and write each warning in simple words.
  - Add the empty `photo_path` column.
  - **Try it:** 10 rows, each linked to its record.
  - **Commits:** one for each step

### Phase B — Build the app
- [ ] **M4. Setup, language and accounts**
  - Tables change: each row gets an owner (`user_id`) and RLS rules.
  - **Try it:** choose a language, sign up, confirm the email, sign in. Signed-out visitors are sent to sign in.
  - **Commit:** `Add language choice and email accounts`
  - **Still open:** the owner signs in on the live site.
- [x] **M5. Exercises and records**
  - Records update by themselves in the database. The 10 rows go to the owner's account when real accounts return.
  - **Try it:** add, edit and delete an exercise and watch its record. A second user cannot read the rows.
  - **Commit:** `Add exercise diary and records`
- [x] **M6. Schedule**
  - Tables: `weekly_plan`, `visits`
  - **Try it:** set a plan, press leave and return, forget one return and fix it, open the calendar file.
  - **Commit:** `Add weekly plan and visits`
- [x] **M7. Final check**
  - Both languages, phone size, security advice again, data still there after a new session.
  - **Commit:** `Finish version 1`
- [x] **M8. Training program and new design**
  - Table: `program`. The owner asked for a researched 4-day program, a more professional look, and more colours.
  - **Try it:** choose a day on the home page, log an exercise from it, then add and delete one in Schedule.
  - **Commit:** `Add training program and redesign the app`
- [ ] **M9. Online**
  - Real accounts again, account deletion, privacy page, ready program for new members, weekly AI summary (table: `summaries`).
  - Public GitHub repo, Vercel hosting: https://gym-tracker-gamma-sage.vercel.app (live). Anyone may sign up, so Supabase needs an outside email sender.
  - **Try it:** sign in on the live site from a phone, sign up with a second email, write a summary.
  - **Commit:** `Bring back real accounts and prepare for going online`

- [ ] **M10. No sign-in screen**
  - The app opens at once. Each device gets its own private diary (Supabase anonymous sign-in). New email accounts are closed in the app, so no outside email sender is needed.
  - **Try it:** open the site in a new browser, log an exercise, close and reopen it.
  - **Commit:** `Open the app without a sign-in screen`

- [ ] **M11. Photos and an AI note for each exercise** (CODED task: Files and Server Logic)
  - Public bucket `progress-photos` (for now) and the optional `photo_url` column. Photos only, 5 MB at most, stored as WebP. Preview before saving, placeholder when there is none.
  - Edge function `workout-note` writes a short note after each new exercise. The OpenRouter key lives in Supabase Secrets only. The member can change the note before it is saved.
  - **Try it:** on a phone, log an exercise with a camera photo, change the note, save it.
  - **Commit:** `Add progress photos`, then `Add an AI note after each exercise`

- [ ] **M12. Keep a diary with an email**
  - The app still opens without a sign-in screen. On "My account", a member can link the device's diary to an email: confirmation link, then a password. The account keeps the same id, so every row stays. No table change.
  - Email confirmation was turned off later by the owner, so linking is immediate and an email is not proof of identity.
  - Supabase's own email sender writes only to the owner's Supabase team, about two messages an hour. Other people need an outside sender (Resend needs a domain).
  - **Try it:** on the live site, link a diary to an email, open the link in the same browser, choose a password, then sign in on a second device and see the same exercises.
  - **Commit:** `Let members keep their diary with an email`

- [ ] **M13. Roles (super admin and two coaches)**
  - Table: `staff`. One super admin, two coaches at most. Everyone else is a member.
  - Coach: sees members' exercises, records and program, and changes their program. Never sees emails, photos, notes or gym times, nor the super admin's diary.
  - Super admin: the same, plus emails, and the only one who adds or removes coaches (by diary code, not by email, because email confirmation is off).
  - The members' tables stay closed (RLS unchanged). Staff go through database functions that check the role on every call.
  - **Try it:** sign in as the super admin, add a coach by code, sign in as the coach and change a member's program, remove the coach and see the page close.
  - **Commit:** `Add roles for a super admin and two coaches`

## 3. Tables
All tables have `id` and `created_at`. From M4, all have `user_id`.

| Table | What it stores |
|---|---|
| `workouts` | One exercise entry: sets, reps, weight, date |
| `personal_records` | The best entry for each exercise |
| `weekly_plan` | Leaving and return time for each gym day |
| `visits` | Real leaving and return times |
| `summaries` | Weekly AI summaries, three tries a day at most |
| `staff` | Who is the super admin or a coach |
| `program` | The exercises planned for each weekday, with sets and reps |

## 4. Decisions needed before certain steps
| Before | Decision |
|---|---|
| Any push | The owner chose to stay local for now. Push only if they ask |
| M3 refill | The owner reads the delete SQL and says yes |
| M4 | The owner allows this project to use its own Supabase key |
| Other people sign up | Email service, privacy notice, account deletion, publishing |
