import Link from "next/link";
import { requireUser } from "@/lib/db";
import { pageText, type PageProps } from "@/lib/page";

export default async function Home(p: PageProps) {
  const { lang, t } = await pageText(p);
  const user = await requireUser(lang);
  return (
    <div className="stack">
      <h1>{t.ready}</h1>
      <p>{t.signedInAs} <bdi>{user.email}</bdi></p>
      <p>{t.readyHelp}</p>
      <p><Link className="link" href={`/${lang}/new-password`}>{t.changePassword}</Link></p>
    </div>
  );
}
