"use client";
import type { ReactNode } from "react";
import { useFormStatus } from "react-dom";

/** زر إرسال يتعطل أثناء الانتظار حتى لا يُرسل النموذج مرتين */
export function Submit({ children, wait, className = "btn btn-red" }: { children: ReactNode; wait: string; className?: string }) {
  const { pending } = useFormStatus();
  return <button className={className} disabled={pending}>{pending ? wait : children}</button>;
}
