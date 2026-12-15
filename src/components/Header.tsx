import Link from "next/link";
import { logout } from "@/lib/auth-actions";
import { text, type Lang } from "@/lib/text";
import { LangSwitch } from "./LangSwitch";
import { Logo } from "./Logo";
import { Nav } from "./Nav";

export function Header({ lang }: { lang: Lang }) {
  const t = text[lang];
  return (
    <header>
      <div className="wrap topbar">
        <Link href={`/${lang}`} className="logo"><Logo />{t.brand}</Link>
        <div className="tools">
          <LangSwitch lang={lang} />
          <form action={logout}><input type="hidden" name="lang" value={lang} /><button className="tool">{t.signOut}</button></form>
        </div>
      </div>
      <Nav lang={lang} />
    </header>
  );
}
