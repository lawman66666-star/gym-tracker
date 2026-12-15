import type { Metadata } from "next";
import Link from "next/link";
import { DeleteAccount } from "@/components/DeleteAccount";
import { claims, requireUser } from "@/lib/db";
import { pageText, type PageProps } from "@/lib/page";

export const generateMetadata = async (p: PageProps): Promise<Metadata> => ({ title: (await pageText(p)).t.account });

export default async function Page(p: PageProps) {
  const { lang, t } = await pageText(p);
  await requireUser(lang);
  const me = await claims();
  return (
    <div className="narrow account">
      <h1>{t.account}</h1>
      <section className="panel stack">
        {me?.is_anonymous ? <>
          <p>{t.diaryCode}<br /><strong dir="ltr">{me.sub.slice(0, 8)}</strong></p>
          <p>{t.deviceOnly}</p>
          <Link className="btn btn-dark" href={`/${lang}/login`}>{t.emailLogin}</Link>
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
