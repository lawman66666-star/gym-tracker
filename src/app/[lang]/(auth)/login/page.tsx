import type { Metadata } from "next";
import Link from "next/link";
import { AuthForm } from "@/components/AuthForm";
import { pageText, type PageProps } from "@/lib/page";

export const generateMetadata = async (p: PageProps): Promise<Metadata> => ({ title: (await pageText(p)).t.login });

export default async function Page({ params, searchParams }: PageProps & { searchParams: Promise<{ link?: string; deleted?: string }> }) {
  const { lang, t } = await pageText({ params });
  const q = await searchParams;
  return (
    <>
      <h1>{t.login}</h1>
      <p className="quiet">{t.loginHelp}</p>
      <AuthForm mode="login" lang={lang} start={q.link === "failed" ? { error: "eLink" } : q.deleted ? { ok: "accountDeleted" } : {}} />
      <p><Link className="link" href={`/${lang}/forgot`}>{t.forgot}</Link></p>
      <p className="auth-foot">{t.noAccount} <Link className="link" href={`/${lang}/enter`}>{t.noLogin}</Link></p>
    </>
  );
}
