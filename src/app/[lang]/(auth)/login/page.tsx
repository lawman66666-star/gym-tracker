import type { Metadata } from "next";
import Link from "next/link";
import { AuthForm } from "@/components/AuthForm";
import { pageText, type PageProps } from "@/lib/page";
import { demoKey } from "@/lib/settings";

export const generateMetadata = async (p: PageProps): Promise<Metadata> => ({ title: (await pageText(p)).t.login });

export default async function Page({ params, searchParams }: PageProps & { searchParams: Promise<{ link?: string }> }) {
  const { lang, t } = await pageText({ params });
  if (demoKey()) return <><h1>{t.login}</h1><AuthForm mode="demo" lang={lang} /><p className="notice">{t.demoHelp}</p></>;
  const failed = (await searchParams).link === "failed";
  return (
    <>
      <h1>{t.login}</h1>
      <AuthForm mode="login" lang={lang} start={failed ? { error: "eLink" } : {}} />
      <p><Link className="link" href={`/${lang}/forgot`}>{t.forgot}</Link></p>
      <p className="auth-foot">{t.noAccount} <Link className="link" href={`/${lang}/signup`}>{t.signup}</Link></p>
    </>
  );
}
