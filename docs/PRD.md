# Product Requirements: Gym Tracker (متتبّع الصالة)

A private gym diary and weekly schedule, in Arabic and English.

## 1. Problem
- People forget the weight and reps they used last time, so they cannot see progress.
- Gym time has no fixed place in the week. People leave late, come back late, or skip the day.
- Notes on paper or in a phone cannot answer questions such as "What is my best squat?"

## 2. Users
| User | Who they are | Main need |
|---|---|---|
| Member | Anyone who signs up with email and password | Log training, keep a weekly routine |

- Every member sees only their own data.
- There is no coach, no admin screen and no sharing between members.
- The owner is the first member. The owner can also see the tables in the Supabase dashboard.

## 3. What a member can do
- Choose Arabic or English on the first screen, and change it later.
- Create an account, confirm the email, sign in, sign out, and reset a forgotten password.
- Log an exercise, then edit or delete it.
- See personal records.
- Set a weekly plan: which days, when to leave, when to come back.
- Press "I left" and "I am back" to save the real times.
- Download the weekly plan for a phone calendar.

## 4. Features

### First version
**Language**
- The first screen asks for the language. Arabic is right to left, English is left to right.
- The choice is remembered on the device.

**Account**
- Email and password. Password: at least 8 characters.
- A confirmation email is sent before the first sign-in.
- Supabase's free email service is used now. It is limited and normally reaches only the owner's team.

**Exercises**
- Fields: exercise, sets, reps, weight (kg), date, all reps done (yes or no), how I felt.
- A ready list in both languages, plus "other" to type a new name.
- Spaces at the ends of a typed name are removed, and repeated spaces become one.
- Limits: sets 1–20, reps 1–100, weight 0–500 kg (0 means body weight).
- Filter the diary by exercise.

**Personal records**
- A record is the best **estimated strength**: `weight × (1 + reps ÷ 30)`. For 1 rep it is the weight itself.
- The screen says "estimated", and also shows the real weight and reps.
- Only an entry with "all reps done" can be a record.
- Editing or deleting an entry updates the record.

**Schedule**
- The week starts on Sunday. Each day has one gym time at most.
- If the return time is earlier than the leaving time, it means the next day.
- Only one visit can be open at a time.
- If the member forgets "I am back", the app asks later and the member types the time. It never guesses.
- The home screen shows the next gym time, or the open visit.
- The calendar file repeats every week. After a change, it must be downloaded again.

### Later versions
- Upload progress photos (the empty column is ready).
- An outside email service, so other people can sign up.
- Publishing on the internet.
- Delete my account and download my data from inside the app.
- Progress charts, rest timer, pounds.

## 5. Screens
1. Choose language
2. Sign in / create account / forgotten password / new password
3. Home: next gym time, leave and return buttons, latest exercises
4. Exercises: form, list, filter
5. Records
6. Schedule: weekly plan, past visits, calendar download

## 6. Data
| Item | Key fields |
|---|---|
| Workout | exercise, sets, reps, weight, date, all reps done, feeling, photo path (empty), link to its record |
| Personal record | exercise, best weight, best reps, estimated strength, date |
| Weekly plan | day, leaving time, return time |
| Visit | real leaving time, real return time |

Training, times away from home and photos are personal data. Every table is locked so that a member reaches only their own rows.

## 7. Out of scope
- Payments, adverts, AI, medical or training advice.
- Phone app stores, push notifications, work without internet.

## 8. Success (proposed)
| Goal | Measure | Target |
|---|---|---|
| Logging is easy | Time to log one exercise | Under 30 seconds |
| The routine holds | Planned days with a real visit | 3 of 4 in a month |
| Data is safe | Another member's rows that can be read | 0 |

## 9. Open questions
- **Launch:** where to publish, and when?
- **Email:** which outside email service, before other people sign up?
- **Safety:** minimum age, privacy notice and account deletion are needed before other people join.
