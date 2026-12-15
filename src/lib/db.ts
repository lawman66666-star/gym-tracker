// الاتصال بسوبابيس. يعمل على الخادم فقط
import "server-only";
import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { cache } from "react";
import { settings } from "./settings";
import type { Lang } from "./text";

export async function db() {
  const jar = await cookies();
  const { url, key } = settings();
  return createServerClient(url, key, {
    cookies: {
      getAll: () => jar.getAll(),
      setAll(list) {
        // الصفحات لا تستطيع كتابة الكوكيز، وملف proxy.ts يتولى ذلك عنها
        try { list.forEach(({ name, value, options }) => jar.set(name, value, options)); } catch {}
      },
    },
  });
}

/** هل الزائر داخل التطبيق؟ نتحقق من توقيع جلسته */
export const claims = cache(async () => (await (await db()).auth.getClaims()).data?.claims);
export const signedIn = async () => !!(await claims());

/** يعيد من ليس لديه دفتر إلى صفحة الفتح التلقائي */
export async function requireUser(lang: Lang) {
  if (!(await signedIn())) redirect(`/${lang}/enter`);
}

/** يوقف الصفحة برسالة واضحة إذا فشلت القراءة */
export function rows<T>({ data, error }: { data: unknown; error: { message: string } | null }) {
  if (error) throw new Error(`Supabase: ${error.message}`);
  return (data ?? []) as T[];
}
