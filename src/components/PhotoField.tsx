"use client";
import { useEffect, useRef, useState } from "react";
import { text, type Lang, type Text } from "@/lib/text";

const maxBytes = 5 * 1024 * 1024, maxSide = 1600;

/** يصغّر الصورة قبل إرسالها حتى تُرفع بسرعة من الهاتف */
async function shrink(file: File) {
  const image = await createImageBitmap(file);
  const scale = Math.min(1, maxSide / Math.max(image.width, image.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.max(1, Math.round(image.width * scale));
  canvas.height = Math.max(1, Math.round(image.height * scale));
  const pen = canvas.getContext("2d")!;
  pen.fillStyle = "#fff";
  pen.fillRect(0, 0, canvas.width, canvas.height);
  pen.drawImage(image, 0, 0, canvas.width, canvas.height);
  image.close();
  const blob = await new Promise<Blob | null>((ok) => canvas.toBlob(ok, "image/jpeg", 0.85));
  if (!blob) throw new Error("empty image");
  return new File([blob], "photo.jpg", { type: "image/jpeg" });
}

/** اختيار الصورة ومعاينتها وتبديلها. saved: رابط الصورة المحفوظة عند التعديل */
export function PhotoField({ lang, saved, onBusy }: { lang: Lang; saved?: string | null; onBusy: (busy: boolean) => void }) {
  const t = text[lang], input = useRef<HTMLInputElement>(null);
  const [chosen, setChosen] = useState<{ file: File; url: string } | null>(null);
  const [removed, setRemoved] = useState(false);
  const [error, setError] = useState<keyof Text | null>(null);
  const [busy, setBusy] = useState(false);
  useEffect(() => () => { if (chosen) URL.revokeObjectURL(chosen.url); }, [chosen]);

  // الخانة ترسل الصورة المصغّرة، لا الأصل
  const fill = (file?: File) => {
    const box = new DataTransfer();
    if (file) box.items.add(file);
    input.current!.files = box.files;
  };
  async function pick(file?: File) {
    fill(chosen?.file); // إلى أن تجهز الجديدة، أو إذا رُفضت، تبقى السابقة
    if (!file) return;
    if (!file.type.startsWith("image/")) return setError("ePhotoType");
    if (file.size > maxBytes) return setError("ePhotoSize");
    setError(null); setBusy(true); onBusy(true);
    try {
      const small = await shrink(file);
      fill(small);
      setChosen({ file: small, url: URL.createObjectURL(small) });
      setRemoved(false);
    } catch { setError("ePhotoRead"); }
    setBusy(false); onBusy(false);
  }
  const shown = chosen?.url ?? (removed ? null : saved);

  return (
    <div className="photo-field wide" role="group" aria-labelledby="photo-title">
      <p id="photo-title"><strong>{t.photo}</strong></p>
      <div className="photo-row">
        {shown && <img className="photo-preview" src={shown} alt={t.photoPreview} />}
        <div className="actions">
          <input ref={input} id="photo" className="sr" name="photo" type="file" accept="image/*" aria-describedby="photo-help photo-error" onChange={(e) => pick(e.currentTarget.files?.[0])} />
          <label className="btn btn-line" htmlFor="photo">{busy ? t.wait : shown ? t.photoChange : t.photoPick}</label>
          {shown && <button type="button" className="text-btn" onClick={() => { fill(); setChosen(null); setRemoved(true); setError(null); }}>{t.photoRemove}</button>}
        </div>
      </div>
      {removed && saved && !chosen && <input type="hidden" name="remove_photo" value="1" />}
      <p id="photo-error" role="alert" className="error">{error && t[error]}</p>
      <small id="photo-help" className="quiet">{t.photoHelp}</small>
    </div>
  );
}
