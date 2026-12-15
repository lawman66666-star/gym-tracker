import { exercises, isReady, muscleOf, platesFor } from "@/lib/exercises";
import { text, type Lang } from "@/lib/text";

/** قرص صغير بلون العضلة، بجانب اسم التمرين */
export const Disc = ({ exercise }: { exercise: string }) => <span className={`disc ${muscleOf(exercise) ?? "own"}`} aria-hidden="true" />;

const draw = (list: number[]) => list.map((p, i) => <i key={i} className={`p${String(p).replace(".", "-")}`} />);
const Bar = ({ side }: { side: number[] }) => <div className="bar" aria-hidden="true"><b />{draw([...side].reverse())}<b className="grip" />{draw(side)}<b /></div>;

/** رسم للزينة: بار بالألوان الأربعة */
export const BarArt = () => <div className="art"><Bar side={[25, 20, 15, 10]} /></div>;

/** بار عليه أقراصه بألوانها الرسمية، لتمارين البار فقط */
export function Barbell({ exercise, kg, lang }: { exercise: string; kg: number; lang: Lang }) {
  const side = isReady(exercise) && exercises[exercise].bar ? platesFor(kg) : null;
  return side && (
    <div className="barbell">
      <Bar side={side} />
      <p className="quiet">{text[lang].perSide}: <bdi dir="ltr">{side.join(" + ")}</bdi></p>
    </div>
  );
}
