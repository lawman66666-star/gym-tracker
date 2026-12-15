import type { ReactNode } from "react";
import { Header } from "@/components/Header";
import { requireUser } from "@/lib/db";
import { pageText, type PageProps } from "@/lib/page";

export default async function Layout({ params, children }: PageProps & { children: ReactNode }) {
  const { lang } = await pageText({ params });
  await requireUser(lang);
  return <><Header lang={lang} /><main id="main" className="wrap">{children}</main></>;
}
