// عنوان سوبابيس ومفتاحه العام من ملف .env.local، على الخادم فقط
export function settings() {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_PUBLISHABLE_KEY;
  if (!url || !key) throw new Error("SUPABASE_URL or SUPABASE_PUBLISHABLE_KEY is missing in .env.local");
  return { url, key };
}
