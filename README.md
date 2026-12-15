# متتبّع الصالة | Gym Tracker

دفتر لتمارين النادي، وبرنامج أسبوعي، ومواعيد الذهاب والعودة، بالعربية والإنجليزية.

A gym diary, weekly program and schedule, in Arabic and English. Built with Next.js and Supabase.

## Run it
1. `npm install`
2. Create a Supabase project and run the files in `supabase/migrations` in order. Files 002, 004, 007 and 014 add sample rows. File 015 moves them to the only account, so create one account before running it.
3. Create `.env.local`:
   ```
   SUPABASE_URL=
   SUPABASE_PUBLISHABLE_KEY=
   SITE_URL=http://localhost:3001
   OPENROUTER_API_KEY=   # optional, for the weekly summary
   ```
4. `npm run dev`, then open http://localhost:3001

Live site: https://gym-tracker-gamma-sage.vercel.app

The database is explained in Arabic in [DATABASE.md](DATABASE.md).
