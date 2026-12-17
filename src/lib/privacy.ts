import type { Lang } from "./text";

/** صفحة الخصوصية: عنوان ونص لكل فقرة. عدّلها كلما تغيّر ما نحفظه */
export const privacy: Record<Lang, [string, string][]> = {
  ar: [
    ["ما نحفظه", "رقم عشوائي لدفترك بدل اسمك، وتمارينك وأوزانك وشعورك بعدها، وبرنامجك، وأوقات ذهابك إلى النادي وعودتك. ومن لديه حساب بالبريد، نحفظ أيضًا بريده، وكلمة مروره مشفّرة لا نستطيع قراءتها."],
    ["لماذا نحفظه", "لعرض سجلك وأرقامك ومواعيدك لك. لا إعلانات، ولا بيع للبيانات."],
    ["أين نحفظه", "في قاعدة بيانات لدى خدمة Supabase في الهند، ويعمل الموقع على خدمة Vercel."],
    ["من يراه", "لا يرى أي عضو بيانات عضو آخر. للتطبيق مدير عام واحد، ومدرّبان على الأكثر يعيّنهما. يرى هؤلاء رقم دفترك وتمارينك وأرقامك وبرنامجك، ويستطيعون تعديل برنامجك. المدير العام وحده يرى بريدك. لا تعرض لهم صفحة الإدارة صورك ولا ملاحظاتك ولا شعورك ولا أوقات ذهابك وعودتك. ويستطيع صاحب التطبيق الوصول إلى قاعدة البيانات كلها لصيانتها."],
    ["صور التقدّم", "الصورة اختيارية. نصغّرها ونحذف منها بيانات الموقع المخفية قبل حفظها. لا تظهر روابط صورك لغيرك في التطبيق، لكن من لديه رابط الصورة يستطيع فتحها، فلا ترفع صورة لا تريد أن يراها أحد."],
    ["ملاحظة التمرين", "بعد تسجيل كل تمرين جديد، نرسل تلقائيًا اسمه ومجموعاته وتكراراته ووزنه إلى خدمة OpenRouter لتكتب ملاحظة قصيرة. لا نرسل اسمك ولا بريدك ولا صورتك ولا رقم دفترك. النماذج المستخدمة مجانية، وقد يحتفظ مقدّموها بما يصلهم، فلا تكتب معلومة شخصية في اسم التمرين."],
    ["الملخص الأسبوعي", "إذا ضغطت زر الملخص، نرسل تمارين آخر 14 يومًا وبرنامجك إلى خدمة الذكاء الاصطناعي OpenRouter لتكتب الملخص. لا نرسل بريدك. إذا لم تضغط الزر، فلا نرسل شيئًا لهذا الملخص."],
    ["ملفات الارتباط (Cookies)", "نستخدم ما يلزم فقط: ليبقى دفترك مفتوحًا على هذا الجهاز، ولتذكّر لغتك."],
    ["حذف بياناتك", "من صفحة «حسابي» تحذف حسابك وكل بياناته من التطبيق فورًا، ما عدا ملفات الصور التي يحذفها صاحب التطبيق. قد تبقى نسخ احتياطية مدة محدودة لدى مزوّد الخدمة."],
  ],
  en: [
    ["What we keep", "A random number for your diary instead of your name, your exercises, weights and how you felt, your program, and the times you leave for the gym and return. For email accounts, we also keep the email, and the password in a scrambled form we cannot read."],
    ["Why we keep it", "To show you your own diary, records and times. No ads, and we do not sell data."],
    ["Where we keep it", "In a database at Supabase, in India. The website runs on Vercel."],
    ["Who can see it", "No member can see another member's data. The app has one super admin, who can choose up to two coaches. They see your diary code, exercises, records and program, and they can change your program. Only the super admin sees your email. The manage page never shows them your photos, notes, feelings or gym times. The app owner can reach the whole database to look after it."],
    ["Progress photos", "A photo is optional. We make it smaller and remove hidden location data before we keep it. The app never shows your photo links to others, but anyone who has a link can open the photo, so do not upload one you want nobody to see."],
    ["Exercise note", "After each new exercise you log, we automatically send its name, sets, reps and weight to OpenRouter to write a short note. We do not send your name, email, photo or diary code. The models are free ones, and their providers may keep what they receive, so do not put personal details in an exercise name."],
    ["Weekly summary", "If you press the summary button, we send your last 14 days of exercises and your program to the AI service OpenRouter to write it. We do not send your email. If you never press it, nothing is sent for this summary."],
    ["Cookies", "Only what is needed: to keep your diary open on this device and to remember your language."],
    ["Deleting your data", "On the “My account” page you can delete your account and all its data from the app at once, except photo files, which the app owner removes. Backups may stay with the service provider for a limited time."],
  ],
};
