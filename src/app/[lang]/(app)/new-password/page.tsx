import type { Metadata } from "next";
import { AuthForm } from "@/components/AuthForm";
import { requireUser } from "@/lib/db";
import { pageText, type PageProps } from "@/lib/page";

export const generateMetadata = async (p: PageProps): Promise<Metadata> => ({ title: (await pageText(p)).t.newPassword });

export default async function Page(p: PageProps) {
  const { lang, t } = await pageText(p);
  await requireUser(lang);
  return <div className="narrow"><h1>{t.newPassword}</h1><AuthForm mode="reset" lang={lang} /></div>;
}
