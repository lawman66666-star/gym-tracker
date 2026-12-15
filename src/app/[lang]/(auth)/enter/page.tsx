import type { Metadata } from "next";
import Link from "next/link";
import { Enter } from "@/components/Enter";
import { pageText, type PageProps } from "@/lib/page";

export const generateMetadata = async (p: PageProps): Promise<Metadata> => ({ title: (await pageText(p)).t.yourDiary });

export default async function Page(p: PageProps) {
  const { lang, t } = await pageText(p);
  return (
    <>
      <h1>{t.yourDiary}</h1>
      <Enter lang={lang} />
      <p className="quiet">{t.deviceOnly} <Link className="link" href={`/${lang}/privacy`}>{t.privacy}</Link></p>
    </>
  );
}
