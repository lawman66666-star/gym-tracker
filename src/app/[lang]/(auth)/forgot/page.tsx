import type { Metadata } from "next";
import Link from "next/link";
import { AuthForm } from "@/components/AuthForm";
import { pageText, type PageProps } from "@/lib/page";

export const generateMetadata = async (p: PageProps): Promise<Metadata> => ({ title: (await pageText(p)).t.forgotTitle });

export default async function Page(p: PageProps) {
  const { lang, t } = await pageText(p);
  return (
    <>
      <h1>{t.forgotTitle}</h1>
      <p>{t.forgotHelp}</p>
      <AuthForm mode="forgot" lang={lang} />
      <p className="auth-foot"><Link className="link" href={`/${lang}/login`}>{t.login}</Link></p>
    </>
  );
}
