import Link from "next/link";
import { text } from "@/lib/text";

export default function NotFound() {
  return (
    <main className="wrap blank" id="main">
      <h1>{text.ar.lost}</h1>
      <p lang="en" dir="ltr">{text.en.lost}</p>
      <Link className="btn btn-red" href="/">{text.ar.home} / {text.en.home}</Link>
    </main>
  );
}
