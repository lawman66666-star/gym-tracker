"use client";
import "./globals.css";

export default function GlobalError({ retry }: { error: unknown; retry: () => void }) {
  return (
    <html lang="ar" dir="rtl">
      <body>
        <title>متتبّع الصالة | Gym Tracker</title>
        <main className="wrap blank">
          <h1>تعذّر الاتصال بقاعدة البيانات</h1>
          <p>تأكد من اتصال الإنترنت، ومن أن مشروع سوبابيس (Supabase) يعمل وغير متوقف.</p>
          <p lang="en" dir="ltr">Could not reach the database. Check your connection and try again.</p>
          <button className="btn btn-red" onClick={() => retry()}>إعادة المحاولة / Try again</button>
        </main>
      </body>
    </html>
  );
}
