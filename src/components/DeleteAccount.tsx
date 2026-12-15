"use client";
import { useActionState, useState } from "react";
import { deleteAccount } from "@/lib/auth-actions";
import { text, type Lang } from "@/lib/text";

export function DeleteAccount({ lang }: { lang: Lang }) {
  const t = text[lang];
  const [state, action, pending] = useActionState(deleteAccount, {});
  const [sure, setSure] = useState(false);
  return (
    <form action={action} className="stack" onSubmit={(e) => { if (!confirm(t.deleteAsk)) e.preventDefault(); }}>
      <input type="hidden" name="lang" value={lang} />
      <label className="check"><input type="checkbox" name="sure" checked={sure} onChange={(e) => setSure(e.target.checked)} />{t.deleteSure}</label>
      <div role="status">{state.error && <p className="error">{t[state.error]}</p>}</div>
      <button className="btn btn-line" disabled={!sure || pending}>{pending ? t.wait : t.deleteAccount}</button>
    </form>
  );
}
