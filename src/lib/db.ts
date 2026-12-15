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

/** العضو الحالي بعد التحقق من توقيع جلسته، أو null */
export const currentUser = cache(async () => {
  const { data } = await (await db()).auth.getClaims();
  return data ? { id: data.claims.sub, email: data.claims.email ?? "" } : null;
});

/** يمنع غير المسجّلين، ويعيدهم إلى صفحة الدخول */
export async function requireUser(lang: Lang) {
  return (await currentUser()) ?? redirect(`/${lang}/login`);
}
