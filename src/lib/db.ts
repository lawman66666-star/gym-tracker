// الاتصال بسوبابيس. يعمل على الخادم فقط
import "server-only";
import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { cache } from "react";
import { demoCookie, demoKey, settings } from "./settings";
import type { Lang } from "./text";

export async function db() {
  const jar = await cookies();
  const { url, key } = settings();
  const demo = demoKey();
  if (demo) {
    // الدخول التجريبي: بلا حساب، ويصل إلى الصفوف التي بلا صاحب بالرمز السري
    return createServerClient(url, key, {
      cookies: { getAll: () => [], setAll() {} },
      global: { headers: jar.has(demoCookie) ? { "x-demo-key": demo } : {} },
    });
  }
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

/** هل الزائر داخل التطبيق؟ نتحقق من توقيع جلسته، أو من الدخول التجريبي */
export const signedIn = cache(async () => {
  if (demoKey()) return (await cookies()).has(demoCookie);
  return !!(await (await db()).auth.getClaims()).data;
});

/** يمنع غير المسجّلين، ويعيدهم إلى صفحة الدخول */
export async function requireUser(lang: Lang) {
  if (!(await signedIn())) redirect(`/${lang}/login`);
}

/** يوقف الصفحة برسالة واضحة إذا فشلت القراءة */
export function rows<T>({ data, error }: { data: unknown; error: { message: string } | null }) {
  if (error) throw new Error(`Supabase: ${error.message}`);
  return (data ?? []) as T[];
}
