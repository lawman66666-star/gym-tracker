import { notFound } from "next/navigation";
import { isLang, text } from "./text";

export type PageProps = { params: Promise<{ lang: string }> };

/** لغة الصفحة ونصوصها */
export async function pageText({ params }: PageProps) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  return { lang, t: text[lang] };
}
