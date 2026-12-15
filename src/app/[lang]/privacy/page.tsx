import type { Metadata } from "next";
import Link from "next/link";
import { LangSwitch } from "@/components/LangSwitch";
import { Logo } from "@/components/Logo";
import { pageText, type PageProps } from "@/lib/page";
import { privacy } from "@/lib/privacy";

export const generateMetadata = async (p: PageProps): Promise<Metadata> => ({ title: (await pageText(p)).t.privacy });

export default async function Page(p: PageProps) {
  const { lang, t } = await pageText(p);
  return (
    <>
      <header className="top"><div className="wrap topbar"><Link href={`/${lang}`} className="logo"><Logo />{t.brand}</Link><div className="tools"><LangSwitch lang={lang} /></div></div></header>
      <main id="main" className="wrap">
        <article className="panel privacy">
          <h1>{t.privacy}</h1>
          {privacy[lang].map(([title, body]) => <section key={title}><h2>{title}</h2><p>{body}</p></section>)}
        </article>
      </main>
    </>
  );
}
