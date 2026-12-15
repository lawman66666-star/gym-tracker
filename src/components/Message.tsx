import type { GymState } from "@/lib/gym-actions";
import { text, type Lang } from "@/lib/text";

export function Message({ state, lang }: { state: GymState; lang: Lang }) {
  return (
    <div role="status" className="message">
      {state.error && <p className="error">{text[lang][state.error]}</p>}
      {state.ok && <p className="notice">{text[lang][state.ok]}</p>}
    </div>
  );
}
