// ملف التقويم (iCalendar): موعد يتكرر كل أسبوع لكل يوم في الخطة
import { db, rows, signedIn } from "@/lib/db";
import { isLang, text } from "@/lib/text";
import type { PlanDay } from "@/lib/types";

const codes = ["SU", "MO", "TU", "WE", "TH", "FR", "SA"];
const two = (n: number) => String(n).padStart(2, "0");

export async function GET(_: Request, { params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLang(lang) || !(await signedIn())) return new Response(null, { status: 404 });
  const plan = rows<PlanDay>(await (await db()).from("weekly_plan").select("weekday,leave_at,return_at").order("weekday"));
  const t = text[lang], now = new Date();

  const events = plan.flatMap((p) => {
    // أول يوم قادم يوافق يوم الخطة
    const start = new Date(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate() + ((p.weekday - now.getDay() + 7) % 7)));
    const end = new Date(start);
    if (p.return_at < p.leave_at) end.setUTCDate(end.getUTCDate() + 1);
    // بلا منطقة زمنية: التقويم يستخدم توقيت هاتفك
    const at = (d: Date, time: string) => `${d.getUTCFullYear()}${two(d.getUTCMonth() + 1)}${two(d.getUTCDate())}T${time.slice(0, 5).replace(":", "")}00`;
    return [
      "BEGIN:VEVENT", `UID:day${p.weekday}@gym-tracker`, `DTSTAMP:${now.toISOString().replace(/[-:]|\.\d+/g, "")}`,
      `DTSTART:${at(start, p.leave_at)}`, `DTEND:${at(end, p.return_at)}`, `RRULE:FREQ=WEEKLY;BYDAY=${codes[p.weekday]}`, `SUMMARY:${t.brand}`,
      "BEGIN:VALARM", "ACTION:DISPLAY", `DESCRIPTION:${t.brand}`, "TRIGGER:-PT30M", "END:VALARM", "END:VEVENT",
    ];
  });
  const body = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Gym Tracker//EN", ...events, "END:VCALENDAR", ""].join("\r\n");
  return new Response(body, { headers: { "Content-Type": "text/calendar; charset=utf-8", "Content-Disposition": 'attachment; filename="gym.ics"' } });
}
