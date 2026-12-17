import Link from "next/link";
import { logout } from "@/lib/auth-actions";
import { claims } from "@/lib/db";
import { myRole } from "@/lib/staff";
import { text, type Lang } from "@/lib/text";
import { LangSwitch } from "./LangSwitch";
import { Logo } from "./Logo";
import { Nav } from "./Nav";

export async function Header({ lang }: { lang: Lang }) {
  const t = text[lang];
  // الخروج من دفتر تلقائي يفقده إلى الأبد، فلا نعرض الزر
  const device = (await claims())?.is_anonymous;
  return (
    <header className="top">
      <div className="wrap topbar">
        <Link href={`/${lang}`} className="logo"><Logo />{t.brand}</Link>
        <Nav lang={lang} />
        <div className="tools">
          {(await myRole()) && <Link className="tool desk" href={`/${lang}/manage`}>{t.manage}</Link>}
          <Link className="tool" href={`/${lang}/account`}>{t.account}</Link>
          <LangSwitch lang={lang} />
          {!device && <form action={logout}><input type="hidden" name="lang" value={lang} /><button className="tool">{t.signOut}</button></form>}
        </div>
      </div>
    </header>
  );
}
