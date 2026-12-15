import type { Metadata } from "next";
import type { ReactNode } from "react";
import "@fontsource-variable/alexandria";
import "../globals.css";

export const metadata: Metadata = { title: "متتبّع الصالة | Gym Tracker", robots: "noindex" };

export default function Layout({ children }: { children: ReactNode }) {
  return <html lang="ar" dir="rtl"><body>{children}</body></html>;
}
