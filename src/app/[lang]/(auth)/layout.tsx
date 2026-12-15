import type { ReactNode } from "react";
import { LangSwitch } from "@/components/LangSwitch";
import { Logo } from "@/components/Logo";
import { BarArt } from "@/components/Plates";
import { pageText, type PageProps } from "@/lib/page";

export default async function Layout({ params, children }: PageProps & { children: ReactNode }) {
  const { lang, t } = await pageText({ params });
  return (
    <div className="auth">
      <header className="auth-side">
        <span className="logo"><Logo />{t.brand}</span>
        <p>{t.about}</p>
        <BarArt />
      </header>
      <div className="auth-main">
        <LangSwitch lang={lang} />
        <main id="main" className="auth-box">{children}</main>
      </div>
    </div>
  );
}
