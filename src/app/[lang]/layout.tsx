import type { Metadata } from "next";
import type { ReactNode } from "react";
import "@fontsource-variable/alexandria";
import "../globals.css";
import { pageText, type PageProps } from "@/lib/page";

export async function generateMetadata(p: PageProps): Promise<Metadata> {
  const { t } = await pageText(p);
  return { title: { default: t.brand, template: `%s | ${t.brand}` }, description: t.about, robots: "noindex" };
}

export default async function Layout({ params, children }: PageProps & { children: ReactNode }) {
  const { lang, t } = await pageText({ params });
  return (
    <html lang={lang} dir={lang === "ar" ? "rtl" : "ltr"}>
      <body>
        <a className="skip" href="#main">{t.skip}</a>
        {children}
      </body>
    </html>
  );
}
