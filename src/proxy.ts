// يعمل قبل كل صفحة: يجدد الجلسة، ويتذكر اللغة، ويوجّه الزائر
import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import { settings } from "./lib/settings";
import { isLang } from "./lib/text";

const guestPages = ["enter", "login", "forgot"];

export async function proxy(request: NextRequest) {
  const { url, key } = settings();
  const [, lang, page = ""] = request.nextUrl.pathname.split("/");
  let response = NextResponse.next({ request });

  const supabase = createServerClient(url, key, {
    cookies: {
      getAll: () => request.cookies.getAll(),
      setAll(list, headers) {
        list.forEach(({ name, value }) => request.cookies.set(name, value));
        response = NextResponse.next({ request });
        list.forEach(({ name, value, options }) => response.cookies.set(name, value, options));
        Object.entries(headers).forEach(([name, value]) => response.headers.set(name, value));
      },
    },
  });
  const claims = (await supabase.auth.getClaims()).data?.claims;
  const signedIn = !!claims;

  // إعادة التوجيه تحمل معها الجلسة المجددة حتى لا يخرج العضو من حسابه
  const go = (path: string) => {
    const r = NextResponse.redirect(new URL(path, request.url));
    response.cookies.getAll().forEach((c) => r.cookies.set(c));
    for (const h of ["cache-control", "expires", "pragma"]) {
      const value = response.headers.get(h);
      if (value) r.headers.set(h, value);
    }
    return r;
  };

  if (!lang) {
    const saved = request.cookies.get("lang")?.value;
    return isLang(saved) ? go(`/${saved}`) : response;
  }
  if (!isLang(lang)) return response;

  const guest = guestPages.includes(page);
  // صفحة الخصوصية مفتوحة للجميع
  if (!signedIn && !guest && page !== "privacy") response = go(`/${lang}/enter`);
  // صاحب الدفتر التلقائي يستطيع فتح صفحة الدخول لينتقل إلى حساب بالبريد
  else if (signedIn && guest && (page === "enter" || !claims.is_anonymous)) response = go(`/${lang}`);
  response.cookies.set("lang", lang, { path: "/", maxAge: 31536000, sameSite: "lax" });
  return response;
}

export const config = { matcher: ["/((?!_next/|auth/|.*\\..*).*)"] };
