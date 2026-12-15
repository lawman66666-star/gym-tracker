"use client";
import { useActionState } from "react";
import { addStarter } from "@/lib/gym-actions";
import { text, type Lang } from "@/lib/text";
import { Message } from "./Message";

export function StarterButton({ lang }: { lang: Lang }) {
  const t = text[lang];
  const [state, action, pending] = useActionState(addStarter, {});
  return (
    <form action={action} className="stack">
      <input type="hidden" name="lang" value={lang} />
      <p className="empty">{t.starterHelp}</p>
      <Message state={state} lang={lang} />
      <button className="btn btn-red" disabled={pending}>{pending ? t.wait : t.starter}</button>
    </form>
  );
}
