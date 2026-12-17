"use server";
import { redirect } from "next/navigation";
import { db } from "./db";
import { formLang, type Text } from "./text";

export type FormState = { error?: keyof Text; ok?: keyof Text; email?: string };

const str = (f: FormData, name: string) => String(f.get(name) ?? "");
const emailOk = (x: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(x) && x.length <= 254;
const passwordOk = (x: string) => x.length >= 8 && x.length <= 72;

/** يحوّل رمز الخطأ من سوبابيس إلى رسالة مفهومة */
const messages: Record<string, keyof Text> = {
  invalid_credentials: "eLogin", email_not_confirmed: "eConfirm", weak_password: "eWeak", same_password: "eSame",
  over_email_send_rate_limit: "eMany", over_request_rate_limit: "eMany",
  email_address_not_authorized: "eNotAllowed", email_exists: "eExists", email_address_invalid: "eEmail", validation_failed: "eEmail",
};
const explain = (e: { code?: string }): keyof Text => messages[e.code ?? ""] ?? "eServer";
const confirmUrl = (next: string) => `${process.env.SITE_URL ?? "http://localhost:3001"}/auth/confirm?next=${encodeURIComponent(next)}`;

export async function login(_: FormState, f: FormData): Promise<FormState> {
  const email = str(f, "email").trim();
  if (!emailOk(email)) return { error: "eEmail", email };
  const { error } = await (await db()).auth.signInWithPassword({ email, password: str(f, "password") });
  if (error) return { error: explain(error), email };
  redirect(`/${formLang(f)}`);
}

/** يفتح دفترًا خاصًا بهذا الجهاز، بلا بريد ولا كلمة مرور */
export async function enter(_: FormState, f: FormData): Promise<FormState> {
  const { auth } = await db();
  if (!(await auth.getClaims()).data) {
    const { error } = await auth.signInAnonymously();
    if (error) return { error: explain(error) };
  }
  redirect(`/${formLang(f)}`);
}

/** يربط دفتر هذا الجهاز ببريد صاحبه. تبقى التمارين كما هي، وتُختار كلمة المرور بعد فتح رابط التأكيد، أو مباشرة إذا كان التأكيد مطفأً في سوبابيس */
export async function linkEmail(_: FormState, f: FormData): Promise<FormState> {
  const email = str(f, "email").trim();
  if (!emailOk(email)) return { error: "eEmail", email };
  const { auth } = await db();
  if (!(await auth.getClaims()).data?.claims.is_anonymous) return { error: "eServer", email };
  const { data, error } = await auth.updateUser({ email }, { emailRedirectTo: confirmUrl(`/${formLang(f)}/new-password`) });
  if (error) return { error: explain(error), email };
  if (!data.user.email) return { ok: "linkSent", email };
  await auth.refreshSession(); // لتعرف الجلسة أن الدفتر صار حسابًا ببريد
  redirect(`/${formLang(f)}/new-password`);
}

export async function forgot(_: FormState, f: FormData): Promise<FormState> {
  const email = str(f, "email").trim();
  if (!emailOk(email)) return { error: "eEmail", email };
  const { error } = await (await db()).auth.resetPasswordForEmail(email, { redirectTo: confirmUrl(`/${formLang(f)}/new-password`) });
  return error ? { error: explain(error), email } : { ok: "resetSent", email };
}

export async function savePassword(_: FormState, f: FormData): Promise<FormState> {
  const password = str(f, "password");
  if (!passwordOk(password)) return { error: "ePassword" };
  const { error } = await (await db()).auth.updateUser({ password });
  return error ? { error: explain(error) } : { ok: "passwordSaved" };
}

/** يحذف حساب العضو الحالي وكل صفوفه */
export async function deleteAccount(_: FormState, f: FormData): Promise<FormState> {
  if (!f.has("sure")) return { error: "eServer" };
  const supabase = await db();
  const { error } = await supabase.rpc("delete_my_account");
  if (error) return { error: "eServer" };
  await supabase.auth.signOut({ scope: "local" });
  redirect(`/${formLang(f)}/login?deleted=1`);
}

export async function logout(f: FormData) {
  await (await db()).auth.signOut({ scope: "local" });
  redirect(`/${formLang(f)}/login`);
}
