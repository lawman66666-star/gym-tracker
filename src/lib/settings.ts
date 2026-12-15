// إعدادات ملف .env.local، على الخادم فقط
export function settings() {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_PUBLISHABLE_KEY;
  if (!url || !key) throw new Error("SUPABASE_URL or SUPABASE_PUBLISHABLE_KEY is missing in .env.local");
  return { url, key };
}

/** رمز الدخول التجريبي. لا يعمل إلا أثناء التطوير على هذا الجهاز، ولا يعمل أبدًا بعد النشر.
 *  لإعادة الحسابات الحقيقية: احذف سطر DEMO_KEY من .env.local */
export const demoKey = () => (process.env.NODE_ENV === "development" ? process.env.DEMO_KEY : undefined);
export const demoCookie = "gym-demo";
