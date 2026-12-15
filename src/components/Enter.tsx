"use client";
import { startTransition, useActionState, useEffect, useRef } from "react";
import { enter } from "@/lib/auth-actions";
import { text, type Lang } from "@/lib/text";

/** يفتح دفتر هذا الجهاز من تلقاء نفسه. الزر يظهر عند الخطأ فقط */
export function Enter({ lang }: { lang: Lang }) {
  const t = text[lang];
  const [state, action, pending] = useActionState(enter, {});
  const started = useRef(false);
  const go = () => startTransition(() => { const f = new FormData(); f.set("lang", lang); action(f); });
  useEffect(() => { if (!started.current) { started.current = true; go(); } });
  return (
    <div className="stack" role="status">
      {state.error && !pending
        ? <><p className="error">{t[state.error]}</p><button className="btn btn-red" onClick={go}>{t.retry}</button></>
        : <p>{t.opening}</p>}
    </div>
  );
}
