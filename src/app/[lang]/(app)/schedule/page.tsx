import type { Metadata } from "next";
import { Moment } from "@/components/clock";
import { DeleteButton } from "@/components/DeleteButton";
import { PlanForm } from "@/components/PlanForm";
import { db, requireUser, rows } from "@/lib/db";
import { deleteVisit } from "@/lib/gym-actions";
import { pageText, type PageProps } from "@/lib/page";
import type { PlanDay, Visit } from "@/lib/types";

export const generateMetadata = async (p: PageProps): Promise<Metadata> => ({ title: (await pageText(p)).t.schedule });

export default async function Page(p: PageProps) {
  const { lang, t } = await pageText(p);
  await requireUser(lang);
  const supabase = await db();
  const [a, b] = await Promise.all([
    supabase.from("weekly_plan").select("weekday,leave_at,return_at").order("weekday"),
    supabase.from("visits").select("id,left_at,returned_at").order("left_at", { ascending: false }).limit(30),
  ]);
  const plan = rows<PlanDay>(a), visits = rows<Visit>(b);
  const took = (v: Visit) => {
    const m = Math.round((Date.parse(v.returned_at!) - Date.parse(v.left_at)) / 60e3), h = Math.floor(m / 60);
    return h ? `${h} ${t.hour} ${m % 60} ${t.minute}` : `${m} ${t.minute}`;
  };
  return (
    <>
      <h1>{t.schedule}</h1>
      <div className="two">
        <div className="stack">
          <PlanForm lang={lang} plan={plan} />
          {plan.length > 0 && <><a className="btn btn-dark" href={`/${lang}/calendar`} download="gym.ics">{t.calendar}</a><p className="quiet">{t.calendarHelp}</p></>}
        </div>
        <section>
          <h2>{t.visits}</h2>
          {!visits.length && <p className="empty">{t.noVisits}</p>}
          <ul>
            {visits.map((v) => (
              <li key={v.id} className="line">
                <div>
                  <h3><Moment iso={v.left_at} lang={lang} /></h3>
                  <p>{v.returned_at ? <>{t.returnedAt} <Moment iso={v.returned_at} lang={lang} what="time" /></> : <strong>{t.still}</strong>}</p>
                </div>
                <strong>{v.returned_at && <bdi>{took(v)}</bdi>}</strong>
                <div className="line-tools"><DeleteButton action={deleteVisit} id={v.id} lang={lang} what={t.visits} /></div>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </>
  );
}
