// يستقبل العضو القادم من رابط البريد، ويفتح له جلسة
import { NextResponse, type NextRequest } from "next/server";
import { db } from "@/lib/db";

const types = ["signup", "email", "recovery"] as const;

export async function GET(request: NextRequest) {
  const q = request.nextUrl.searchParams;
  const asked = q.get("next") ?? "";
  // لا نقبل إلا صفحاتنا نحن
  const next = /^\/(ar|en)(\/new-password)?$/.test(asked) ? asked : "/ar";

  const code = q.get("code"), token_hash = q.get("token_hash");
  const type = types.find((t) => t === q.get("type"));
  const auth = (await db()).auth;
  const result = code ? await auth.exchangeCodeForSession(code)
    : token_hash && type ? await auth.verifyOtp({ type, token_hash }) : null;

  const path = result && !result.error ? next : `${next.slice(0, 3)}/login?link=failed`;
  return NextResponse.redirect(new URL(path, process.env.SITE_URL ?? request.url));
}
