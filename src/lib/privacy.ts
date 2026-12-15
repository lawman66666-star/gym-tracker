import type { Lang } from "./text";

/** صفحة الخصوصية: عنوان ونص لكل فقرة. عدّلها كلما تغيّر ما نحفظه */
export const privacy: Record<Lang, [string, string][]> = {
  ar: [
    ["ما نحفظه", "رقم عشوائي لدفترك بدل اسمك، وتمارينك وأوزانك وشعورك بعدها، وبرنامجك، وأوقات ذهابك إلى النادي وعودتك. ومن لديه حساب بالبريد، نحفظ أيضًا بريده، وكلمة مروره مشفّرة لا نستطيع قراءتها."],
    ["لماذا نحفظه", "لعرض سجلك وأرقامك ومواعيدك لك. لا إعلانات، ولا بيع للبيانات."],
    ["أين نحفظه", "في قاعدة بيانات لدى خدمة Supabase في الهند، ويعمل الموقع على خدمة Vercel."],
    ["من يراه", "لا يرى أي عضو بيانات عضو آخر. يستطيع صاحب التطبيق الوصول إلى قاعدة البيانات لصيانتها."],
    ["الملخص الأسبوعي", "إذا ضغطت زر الملخص، نرسل تمارين آخر 14 يومًا وبرنامجك إلى خدمة الذكاء الاصطناعي OpenRouter لتكتب الملخص. لا نرسل بريدك. إذا لم تضغط الزر، فلا نرسل شيئًا."],
    ["ملفات الارتباط (Cookies)", "نستخدم ما يلزم فقط: ليبقى دفترك مفتوحًا على هذا الجهاز، ولتذكّر لغتك."],
    ["حذف بياناتك", "من صفحة «حسابي» تحذف حسابك وكل بياناته من التطبيق فورًا. قد تبقى نسخ احتياطية مدة محدودة لدى مزوّد الخدمة."],
  ],
  en: [
    ["What we keep", "A random number for your diary instead of your name, your exercises, weights and how you felt, your program, and the times you leave for the gym and return. For email accounts, we also keep the email, and the password in a scrambled form we cannot read."],
    ["Why we keep it", "To show you your own diary, records and times. No ads, and we do not sell data."],
    ["Where we keep it", "In a database at Supabase, in India. The website runs on Vercel."],
    ["Who can see it", "No member can see another member's data. The app owner can reach the database to look after it."],
    ["Weekly summary", "If you press the summary button, we send your last 14 days of exercises and your program to the AI service OpenRouter to write it. We do not send your email. If you never press it, nothing is sent."],
    ["Cookies", "Only what is needed: to keep your diary open on this device and to remember your language."],
    ["Deleting your data", "On the “My account” page you can delete your account and all its data from the app at once. Backups may stay with the service provider for a limited time."],
  ],
};
