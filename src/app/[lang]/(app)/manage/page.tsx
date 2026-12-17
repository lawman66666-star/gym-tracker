import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Coaches } from "@/components/Coaches";
import { showDay } from "@/lib/dates";
import { db, requireUser, rows } from "@/lib/db";
import { pageText, type PageProps } from "@/lib/page";
import { myRole, type Member } from "@/lib/staff";

export const generateMetadata = async (p: PageProps): Promise<Metadata> => ({ title: (await pageText(p)).t.manage });

export default async function Page(p: PageProps) {
  const { lang, t } = await pageText(p);
  await requireUser(lang);
  const role = await myRole();
  if (!role) notFound();
  const members = rows<Member>(await (await db()).rpc("staff_members"));
  const list = (
    <section className="panel">
      <h2>{t.members}</h2>
      <p className="quiet">{t.membersHelp}</p>
      {!members.length && <p className="empty">{t.noMembers}</p>}
      <ul>
        {members.map((m) => (
          <li key={m.id} className="line">
            <div>
              <h3><bdi dir="ltr">{m.id.slice(0, 8)}</bdi> {m.role && <span className="tag">{t[m.role]}</span>}</h3>
              {m.email && <p className="email"><bdi dir="ltr">{m.email}</bdi></p>}
              <p>{t.workouts}: <bdi>{m.workouts}</bdi>{m.last_day && <> · {t.lastDay}: {showDay(m.last_day, lang)}</>}</p>
            </div>
            <Link className="btn btn-small" href={`/${lang}/manage/${m.id}`}>{t.open}<span className="sr"> {m.id.slice(0, 8)}</span></Link>
          </li>
        ))}
      </ul>
    </section>
  );
  return (
    <>
      <h1>{t.manage}</h1>
      <p className="lead">{t.yourRole} <strong>{t[role]}</strong></p>
      <div className={role === "super_admin" ? "two after" : "after"}>
        {role === "super_admin" && <Coaches lang={lang} coaches={members.filter((m) => m.role === "coach")} />}
        {list}
      </div>
    </>
  );
}
