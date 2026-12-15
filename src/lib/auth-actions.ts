"use server";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { db } from "./db";
import { demoCookie, demoKey } from "./settings";
import { formLang, type Text } from "./text";

export type FormState = { error?: keyof Text; ok?: keyof Text; email?: string };

const str = (f: FormData, name: string) => String(f.get(name) ?? "");
const emailOk = (x: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(x) && x.length <= 254;
const passwordOk = (x: string) => x.length >= 8 && x.length <= 72;

/** يحوّل رمز الخطأ من سوبابيس إلى رسالة مفهومة */
const messages: Record<string, keyof Text> = {
  invalid_credentials: "eLogin", email_not_confirmed: "eConfirm", weak_password: "eWeak", same_password: "eSame",
  over_email_send_rate_limit: "eMany", over_request_rate_limit: "eMany",
  email_address_not_authorized: "eNotAllowed", email_address_invalid: "eEmail", validation_failed: "eEmail",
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

/** الدخول التجريبي: أي بريد صحيح الشكل يكفي، ولا نحفظه */
export async function demoLogin(_: FormState, f: FormData): Promise<FormState> {
  const email = str(f, "email").trim();
  if (!demoKey()) return { error: "eServer", email };
  if (!emailOk(email)) return { error: "eEmail", email };
  (await cookies()).set(demoCookie, "1", { httpOnly: true, sameSite: "lax", path: "/", maxAge: 2592000 });
  redirect(`/${formLang(f)}`);
}

export async function signup(_: FormState, f: FormData): Promise<FormState> {
  const email = str(f, "email").trim(), password = str(f, "password"), lang = formLang(f);
  if (!emailOk(email)) return { error: "eEmail", email };
  if (!passwordOk(password)) return { error: "ePassword", email };
  const { data, error } = await (await db()).auth.signUp({ email, password, options: { emailRedirectTo: confirmUrl(`/${lang}`) } });
  // البريد المسجّل من قبل يعطي الرسالة نفسها، حتى لا نكشف من لديه حساب
  if (error && error.code !== "user_already_exists") return { error: explain(error), email };
  if (data.session) redirect(`/${lang}`);
  return { ok: "checkEmail", email };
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

export async function logout(f: FormData) {
  if (demoKey()) (await cookies()).delete(demoCookie);
  else await (await db()).auth.signOut({ scope: "local" });
  redirect(`/${formLang(f)}/login`);
}
