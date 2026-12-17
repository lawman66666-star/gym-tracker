import type { Metadata } from "next";
import Link from "next/link";
import { AuthForm } from "@/components/AuthForm";
import { DeleteAccount } from "@/components/DeleteAccount";
import { db, requireUser } from "@/lib/db";
import { pageText, type PageProps } from "@/lib/page";
import { myRole } from "@/lib/staff";

export const generateMetadata = async (p: PageProps): Promise<Metadata> => ({ title: (await pageText(p)).t.account });

export default async function Page(p: PageProps) {
  const { lang, t } = await pageText(p);
  await requireUser(lang);
  // نسأل سوبابيس مباشرة، فقد يكون البريد تأكد قبل قليل من جهاز آخر
  const me = (await (await db()).auth.getUser()).data.user;
  const role = await myRole();
  return (
    <div className="narrow account">
      <h1>{t.account}</h1>
      <section className="panel stack">
        <p>{t.diaryCode}<br /><strong dir="ltr">{me?.id.slice(0, 8)}</strong></p>
        {role && <><p>{t.yourRole} <strong>{t[role]}</strong></p><Link className="btn btn-red" href={`/${lang}/manage`}>{t.manage}</Link></>}
        {me?.is_anonymous ? <>
          <p>{t.deviceOnly}</p>
          <h2>{t.linkTitle}</h2>
          <p>{t.linkHelp}</p>
          <AuthForm mode="link" lang={lang} />
          <p>{t.haveAccount} <Link className="link" href={`/${lang}/login`}>{t.login}</Link></p>
        </> : <>
          <p>{t.email}<br /><strong dir="ltr">{me?.email}</strong></p>
          <Link className="btn btn-dark" href={`/${lang}/new-password`}>{t.changePassword}</Link>
        </>}
        <Link className="link" href={`/${lang}/privacy`}>{t.privacy}</Link>
      </section>
      <section className="panel stack">
        <h2>{t.deleteAccount}</h2>
        <p>{t.deleteHelp}</p>
        <DeleteAccount lang={lang} />
      </section>
    </div>
  );
}
