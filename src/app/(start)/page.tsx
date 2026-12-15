import { BarArt } from "@/components/Plates";
import { text } from "@/lib/text";

/** أول شاشة: اختيار اللغة */
export default function Start() {
  return (
    <main className="start">
      <div className="start-box">
        <BarArt />
        <h1>{text.ar.brand}<span lang="en" dir="ltr">{text.en.brand}</span></h1>
        <p>اختر لغتك <span lang="en" dir="ltr">Choose your language</span></p>
        <nav>
          <a className="btn btn-red" href="/ar">العربية</a>
          <a className="btn btn-white" href="/en" lang="en">English</a>
        </nav>
      </div>
    </main>
  );
}
