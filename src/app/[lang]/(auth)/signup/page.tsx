import type { Metadata } from "next";
import Link from "next/link";
import { AuthForm } from "@/components/AuthForm";
import { pageText, type PageProps } from "@/lib/page";

export const generateMetadata = async (p: PageProps): Promise<Metadata> => ({ title: (await pageText(p)).t.signup });

export default async function Page(p: PageProps) {
  const { lang, t } = await pageText(p);
  return (
    <>
      <h1>{t.signup}</h1>
      <AuthForm mode="signup" lang={lang} />
      <p className="quiet">{t.agree} <Link className="link" href={`/${lang}/privacy`}>{t.privacy}</Link>.</p>
      <p className="auth-foot">{t.haveAccount} <Link className="link" href={`/${lang}/login`}>{t.login}</Link></p>
    </>
  );
}
