export type Lang = "ar" | "en";
export const isLang = (x: unknown): x is Lang => x === "ar" || x === "en";

const ar = {
  brand: "متتبّع الصالة",
  about: "تمارينك ومواعيد النادي في مكان واحد.",
  skip: "انتقل إلى المحتوى", lost: "هذه الصفحة غير موجودة", menu: "القائمة",
  home: "الرئيسية", signOut: "تسجيل الخروج",

  // الحسابات
  login: "تسجيل الدخول", signup: "إنشاء حساب", forgot: "نسيت كلمة المرور؟",
  forgotTitle: "استعادة كلمة المرور", forgotHelp: "اكتب بريدك لنرسل إليك رابطًا تختار به كلمة مرور جديدة.", sendLink: "إرسال الرابط",
  newPassword: "كلمة مرور جديدة", savePassword: "حفظ كلمة المرور", changePassword: "تغيير كلمة المرور",
  email: "البريد الإلكتروني", password: "كلمة المرور", passwordHelp: "8 أحرف أو أكثر",
  noAccount: "ليس لديك حساب؟", haveAccount: "لديك حساب؟", wait: "لحظة…",
  signedInAs: "دخلت بحساب",
  ready: "حسابك جاهز", readyHelp: "صفحات التمارين والجدول هي المرحلة التالية من البناء.",

  // رسائل النجاح
  checkEmail: "أرسلنا رابط تأكيد إلى بريدك. اضغط عليه مرة واحدة، ثم ارجع إلى هنا وسجّل الدخول. إن فتحته من هاتفك فقد تظهر صفحة لا تعمل، لكن بريدك يتأكد.",
  resetSent: "إن كان لهذا البريد حساب، فسيصلك رابط لاختيار كلمة مرور جديدة. افتحه من هذا المتصفح نفسه، لا من الهاتف.",
  passwordSaved: "حُفظت كلمة المرور الجديدة.",

  // رسائل الخطأ
  eEmail: "اكتب بريدًا صحيحًا، مثل name@example.com.",
  ePassword: "اكتب كلمة مرور من 8 أحرف أو أكثر.",
  eLogin: "البريد أو كلمة المرور غير صحيحة.",
  eConfirm: "لم تؤكد بريدك بعد. افتح الرابط الذي أرسلناه إليك ثم سجّل الدخول.",
  eWeak: "كلمة المرور سهلة التخمين. اختر كلمة أطول أو أقل شيوعًا.",
  eSame: "هذه كلمة مرورك الحالية. اختر كلمة مختلفة.",
  eMany: "محاولات كثيرة في وقت قصير. انتظر ساعة ثم حاول مرة أخرى.",
  eNotAllowed: "لا نستطيع إرسال رسائل إلى هذا البريد الآن. استخدم بريد صاحب التطبيق.",
  eLink: "انتهت صلاحية الرابط أو فُتح من متصفح آخر. إن كنت قد أكدت بريدك، فسجّل الدخول. وإلا فاطلب رابطًا جديدًا.",
  eServer: "تعذّر الاتصال بالخادم. تحقق من الإنترنت وحاول مرة أخرى.",
};
export type Text = typeof ar;

const en: Text = {
  brand: "Gym Tracker",
  about: "Your exercises and gym times in one place.",
  skip: "Skip to content", lost: "This page does not exist", menu: "Menu",
  home: "Home", signOut: "Sign out",

  login: "Sign in", signup: "Create account", forgot: "Forgot your password?",
  forgotTitle: "Reset your password", forgotHelp: "Enter your email and we will send you a link to choose a new password.", sendLink: "Send link",
  newPassword: "New password", savePassword: "Save password", changePassword: "Change password",
  email: "Email", password: "Password", passwordHelp: "8 characters or more",
  noAccount: "No account yet?", haveAccount: "Already have an account?", wait: "One moment…",
  signedInAs: "Signed in as",
  ready: "Your account is ready", readyHelp: "The exercise and schedule pages are the next stage of the build.",

  checkEmail: "We sent a confirmation link to your email. Click it once, then come back here and sign in. If you open it on your phone, the page may not load, but your email is still confirmed.",
  resetSent: "If this email has an account, you will get a link to choose a new password. Open it in this same browser, not on your phone.",
  passwordSaved: "Your new password is saved.",

  eEmail: "Enter a valid email, such as name@example.com.",
  ePassword: "Enter a password with 8 characters or more.",
  eLogin: "The email or password is not correct.",
  eConfirm: "Your email is not confirmed yet. Open the link we sent you, then sign in.",
  eWeak: "This password is easy to guess. Choose a longer or less common one.",
  eSame: "This is your current password. Choose a different one.",
  eMany: "Too many tries in a short time. Wait an hour, then try again.",
  eNotAllowed: "We cannot send messages to this email yet. Use the app owner's email.",
  eLink: "This link has expired or was opened in another browser. If you already confirmed your email, sign in. Otherwise, ask for a new link.",
  eServer: "Could not reach the server. Check your connection and try again.",
};
export const text = { ar, en };

/** يقرأ اللغة القادمة من النموذج، والعربية هي الافتراضية */
export const formLang = (f: FormData): Lang => (f.get("lang") === "en" ? "en" : "ar");
