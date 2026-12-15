"use client";
import { useActionState } from "react";
import { demoLogin, forgot, login, savePassword, signup, type FormState } from "@/lib/auth-actions";
import { text, type Lang } from "@/lib/text";
import { Submit } from "./Submit";

const modes = {
  demo: { action: demoLogin, button: "enter", email: true, password: null },
  login: { action: login, button: "login", email: true, password: "current-password" },
  signup: { action: signup, button: "signup", email: true, password: "new-password" },
  forgot: { action: forgot, button: "sendLink", email: true, password: null },
  reset: { action: savePassword, button: "savePassword", email: false, password: "new-password" },
} as const;

export function AuthForm({ mode, lang, start = {} }: { mode: keyof typeof modes; lang: Lang; start?: FormState }) {
  const t = text[lang], m = modes[mode];
  const [state, action] = useActionState(m.action, start);
  const fresh = m.password === "new-password";
  return (
    <form action={action} className="stack" noValidate>
      <input type="hidden" name="lang" value={lang} />
      {m.email && (
        <div className="field">
          <label htmlFor="email">{t.email}</label>
          <input id="email" name="email" type="email" dir="ltr" autoComplete="email" key={state.email} defaultValue={state.email} aria-invalid={state.error === "eEmail"} required />
        </div>
      )}
      {m.password && (
        <div className="field">
          <label htmlFor="password">{mode === "reset" ? t.newPassword : t.password}</label>
          <input id="password" name="password" type="password" dir="ltr" autoComplete={m.password} aria-describedby={fresh ? "password-help" : undefined} required />
          {fresh && <small id="password-help">{t.passwordHelp}</small>}
        </div>
      )}
      <div role="status">
        {state.error && <p className="error">{t[state.error]}</p>}
        {state.ok && <p className="notice">{t[state.ok]}</p>}
      </div>
      <Submit wait={t.wait}>{t[m.button]}</Submit>
    </form>
  );
}
