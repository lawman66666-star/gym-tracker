"use client";
import { useState } from "react";
import { exerciseName, exercises, isReady, muscles } from "@/lib/exercises";
import { text, type Lang } from "@/lib/text";

/** قائمة التمارين مقسّمة حسب العضلة، مع خانة لكتابة تمرين آخر */
export function ExercisePicker({ lang, own, start }: { lang: Lang; own: string[]; start?: string }) {
  const t = text[lang];
  const [picked, setPicked] = useState(start ? (isReady(start) ? start : `own:${start}`) : "");
  return (
    <>
      <div className="field wide">
        <label htmlFor="exercise">{t.exercise}</label>
        <select id="exercise" name="exercise" value={picked} onChange={(e) => setPicked(e.target.value)}>
          <option value="">{t.pick}</option>
          {own.length > 0 && <optgroup label={t.otherMuscle}>{own.map((n) => <option key={n} value={`own:${n}`}>{n}</option>)}</optgroup>}
          {muscles.map((m) => (
            <optgroup key={m} label={t[m]}>
              {Object.keys(exercises).filter((n) => exercises[n].muscle === m).map((n) => <option key={n} value={n}>{exerciseName(n, lang)}</option>)}
            </optgroup>
          ))}
          <option value="other">{t.other}</option>
        </select>
      </div>
      {picked === "other" && (
        <div className="field wide"><label htmlFor="other">{t.otherName}</label><input id="other" name="other" maxLength={60} autoFocus /></div>
      )}
    </>
  );
}
