"use client";
import Link from "next/link";
import { startTransition, useActionState } from "react";
import { localDay, showDay, showTime, weekdayName } from "@/lib/dates";
import { backFromGym, goToGym } from "@/lib/gym-actions";
import { text, type Lang } from "@/lib/text";
import type { PlanDay, Visit } from "@/lib/types";
import { Moment, useNow } from "./clock";
import { Message } from "./Message";
import { Submit } from "./Submit";

const longVisit = 5 * 3600e3; // بعد 5 ساعات نسأل: هل نسيت؟
const forInput = (ms: number) => { const d = new Date(ms); return `${localDay(d)}T${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`; };

/** أول موعد في الخطة لم يأت بعد، خلال 7 أيام */
function nextTime(plan: PlanDay[], now: number) {
  for (let i = 0; i <= 7; i++) {
    const d = new Date(now); d.setDate(d.getDate() + i);
    const day = plan.find((p) => p.weekday === d.getDay());
    if (!day) continue;
    const [h, m] = day.leave_at.split(":").map(Number);
    d.setHours(h, m, 0, 0);
    if (d.getTime() > now) return { ...day, in: i };
  }
}

type Kind = "upper" | "lower" | "full" | "rest";

/** kind: نوع تمرين اليوم في البرنامج */
export function GymNow({ lang, plan, visits, kind }: { lang: Lang; plan: PlanDay[]; visits: Visit[]; kind: Kind }) {
  const t = text[lang], now = useNow();
  const [went, go, going] = useActionState(goToGym, {});
  const [came, back, coming] = useActionState(backFromGym, {});
  const open = visits.find((v) => !v.returned_at);
  if (now === null) return <section className="now" aria-busy="true" />;

  const hidden = <input type="hidden" name="lang" value={lang} />;
  if (open) {
    const left = Date.parse(open.left_at), forgot = now - left > longVisit;
    return (
      <section className="now">
        <p>{forgot ? t.forgotBack : t.atGym}</p>
        <p className="now-big"><Moment iso={open.left_at} lang={lang} what={forgot ? "both" : "time"} /></p>
        {!forgot && <form action={back}>{hidden}<input type="hidden" name="id" value={open.id} /><Submit wait={t.wait}>{t.backNow}</Submit></form>}
        <details open={forgot}>
          <summary>{t.backOther}</summary>
          <form className="back-form" noValidate onSubmit={(e) => {
            e.preventDefault();
            const f = new FormData(e.currentTarget), d = new Date(String(f.get("at")));
            // وقت الجهاز يتحول إلى لحظة عالمية قبل الإرسال
            f.set("at", Number.isNaN(d.getTime()) ? "" : d.toISOString());
            startTransition(() => back(f));
          }}>
            {hidden}<input type="hidden" name="id" value={open.id} />
            <div className="field"><label htmlFor="at">{t.backWhen}</label><input id="at" name="at" type="datetime-local" min={forInput(left)} max={forInput(Math.min(now, left + 864e5))} /></div>
            <button className="btn btn-white" disabled={coming}>{coming ? t.wait : t.save}</button>
          </form>
        </details>
        <Message state={came} lang={lang} />
      </section>
    );
  }

  const next = nextTime(plan, now);
  const sunday = new Date(now); sunday.setDate(sunday.getDate() - sunday.getDay()); sunday.setHours(0, 0, 0, 0);
  const days = new Set(visits.filter((v) => Date.parse(v.left_at) >= sunday.getTime()).map((v) => localDay(new Date(v.left_at)))).size;
  return (
    <section className="now">
      <p>{showDay(localDay(new Date(now)), lang)}</p>
      <p className="now-big">{t[kind]}</p>
      {next ? (
        <p>{t.next}: <strong>{next.in === 0 ? t.today : next.in === 1 ? t.tomorrow : weekdayName(next.weekday, lang)} {showTime(next.leave_at, lang)}</strong> · {t.returnAt} {showTime(next.return_at, lang)}</p>
      ) : <p>{t.noPlan}. <Link className="link" href={`/${lang}/schedule#times`}>{t.makePlan}</Link></p>}
      <form action={go}>{hidden}<button className="btn btn-red" disabled={going}>{going ? t.wait : t.goNow}</button></form>
      {plan.length > 0 && <p className="now-week">{t.thisWeek}: <strong>{days} {t.of} {plan.length}</strong></p>}
      <Message state={went.error ? went : came} lang={lang} />
    </section>
  );
}
