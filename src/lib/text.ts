export type Lang = "ar" | "en";
export const isLang = (x: unknown): x is Lang => x === "ar" || x === "en";

const ar = {
  brand: "متتبّع الصالة",
  about: "تمارينك ومواعيد النادي في مكان واحد.",
  skip: "انتقل إلى المحتوى", lost: "هذه الصفحة غير موجودة", menu: "القائمة",
  home: "الرئيسية", signOut: "تسجيل الخروج",

  // الحسابات
  yourDiary: "دفترك", opening: "نفتح دفترك…", retry: "حاول مرة أخرى", noLogin: "افتح التطبيق بدون تسجيل دخول", haveAccount: "لديك حساب بالبريد؟",
  deviceOnly: "دفترك محفوظ لهذا الجهاز وهذا المتصفح فقط. إذا مسحت بيانات المتصفح، فلن تستطيع فتحه مرة أخرى.", diaryCode: "رقم دفترك",
  loginHelp: "لمن لديه حساب بالبريد. سيظهر دفتر الحساب بدل دفتر هذا الجهاز، ولن تستطيع العودة إلى دفتر هذا الجهاز بعدها.",
  linkButton: "اربط دفتري", linkTitle: "احفظ دفترك ببريدك", linkHelp: "اربط دفترك ببريدك لتفتحه من أي جهاز. تبقى كل تمارينك كما هي، ثم تختار كلمة مرور.",
  linkSent: "أرسلنا رابط التأكيد إلى بريدك. افتحه من هذا المتصفح نفسه، ثم اختر كلمة مرور. إن لم تجده، فابحث في البريد غير المرغوب (Spam).",
  login: "تسجيل الدخول", forgot: "نسيت كلمة المرور؟",
  forgotTitle: "استعادة كلمة المرور", forgotHelp: "اكتب بريدك لنرسل إليك رابطًا تختار به كلمة مرور جديدة.", sendLink: "إرسال الرابط",
  newPassword: "كلمة مرور جديدة", savePassword: "حفظ كلمة المرور", changePassword: "تغيير كلمة المرور",
  email: "البريد الإلكتروني", password: "كلمة المرور", passwordHelp: "8 أحرف أو أكثر",
  noAccount: "ليس لديك حساب؟", wait: "لحظة…",

  // الأدوار
  manage: "الإدارة", yourRole: "دورك:", super_admin: "المدير العام", coach: "مدرّب", coaches: "المدرّبون", members: "الأعضاء", open: "افتح",
  membersHelp: "اطلب من العضو رقم دفتره من صفحة «حسابي» لتعرفه في القائمة.", noMembers: "لا يوجد أعضاء لديهم تمارين أو برنامج بعد.", lastDay: "آخر تمرين",
  memberDiary: "دفتر العضو", coachCode: "رقم دفتر المدرّب", noCoaches: "لم تعيّن أي مدرّب بعد.", addCoach: "عيّن مدرّبًا", removeCoach: "اسحب الدور", sureRemove: "هل تريد سحب دور المدرّب؟ لن يستطيع رؤية دفاتر الأعضاء بعدها.",
  coachHelp: "يربط المدرّب دفتره ببريده ويختار كلمة مرور، ثم يعطيك رقم دفتره من صفحة «حسابي». المدرّب يرى تمارين الأعضاء ويعدّل برامجهم.",
  coachAdded: "عُيّن المدرّب.", coachRemoved: "سُحب الدور.", backMembers: "العودة إلى الأعضاء", noProgram: "لا يوجد برنامج لهذا العضو بعد.", last50: "آخر 50 تمرينًا", noWorkoutsYet: "لا توجد تمارين بعد.",
  eNotStaff: "ليست لديك صلاحية لهذا.", eCode: "لم نجد حسابًا بهذا الرقم. تأكد من الأحرف الثمانية، ومن أن صاحبه ربط بريده واختار كلمة مرور.", eAlready: "هذا الحساب له دور من قبل.", eFull: "لديك مدرّبان، وهو الحد الأقصى. اسحب الدور من أحدهما أولًا.",

  // التمارين
  workouts: "التمارين", addWorkout: "سجّل تمرينًا", editWorkout: "عدّل التمرين",
  exercise: "التمرين", pick: "اختر", other: "تمرين آخر…", otherName: "اسم التمرين",
  sets: "المجموعات", reps: "التكرارات", weight: "الوزن (كجم)", weightHelp: "اكتب 0 لوزن الجسم", kg: "كجم", bodyWeight: "وزن الجسم",
  day: "اليوم", feeling: "شعورك بعد التمرين (اختياري)", none: "لم أحدد", great: "ممتاز", good: "جيد", tired: "متعب",
  allDone: "أكملت كل التكرارات", notDone: "لم تكتمل التكرارات",
  save: "حفظ", cancel: "إلغاء", edit: "تعديل", del: "حذف", sureDel: "هل تريد الحذف؟ لا يمكن التراجع عنه.",
  diary: "سجل التمارين", filter: "عرض", all: "كل التمارين", older: "عرض الأقدم",
  noWorkouts: "لا توجد تمارين بعد. سجّل أول تمرين وسيظهر هنا.", noMatch: "لا توجد صفوف لهذا التمرين.", isRecord: "رقم قياسي",

  // صورة التمرين
  photo: "صورة التقدّم (اختياري)", photoPick: "اختر صورة", photoChange: "اختر صورة أخرى", photoRemove: "إزالة الصورة", photoPreview: "معاينة الصورة", photoOf: "صورة", saving: "نحفظ…",
  photoHelp: "صورة واحدة حتى 5 ميجابايت. من لديه رابط الصورة يستطيع فتحها، ولا يمكن حذف ملفها من التطبيق بعد الحفظ.",
  ePhotoType: "هذا الملف ليس صورة. اختر صورة من فضلك.", ePhotoSize: "الصورة أكبر من 5 ميجابايت. اختر صورة أصغر من فضلك.",
  ePhotoRead: "لم نستطع قراءة هذه الصورة. جرّب صورة أخرى.", ePhotoSend: "تعذّر رفع الصورة، ولم يُحفظ التمرين. حاول مرة أخرى، أو أزل الصورة واحفظ.",

  // الملاحظة الذكية بعد التمرين
  noteTitle: "ملاحظة على:", noteThinking: "أفكر في ملاحظة لك…", noteEdit: "عدّلها كما تحب قبل حفظها", noteOf: "الملاحظة (اختياري)", noteSave: "حفظ الملاحظة", noteSkip: "بدون ملاحظة",
  noteHelp: "يكتبها الذكاء الاصطناعي وقد يخطئ. لا تُحفظ إلا إذا ضغطت الزر.", noteSaved: "حُفظت الملاحظة مع التمرين.", backToday: "العودة إلى تمارين اليوم",
  eNote: "حُفظ تمرينك، لكن تعذّرت كتابة الملاحظة الآن. يمكنك كتابتها بنفسك.", eNoteEmpty: "اكتب الملاحظة أولًا.",

  // الأرقام القياسية
  records: "الأرقام القياسية", strength: "القوة التقديرية", liftedReal: "رفعت فعلًا",
  recordsHelp: "القوة التقديرية هي أثقل وزن يُتوقع أن ترفعه مرة واحدة، وليست وزنًا رفعته: الوزن × (1 + التكرارات ÷ 30). نحسبها من التمارين المكتملة فقط.",
  noRecords: "سجّل تمرينًا مكتملًا وسيظهر رقمك القياسي هنا.",

  // الجدول
  schedule: "الجدول", plan: "خطتك الأسبوعية", planHelp: "اختر أيام النادي، ثم وقت الذهاب ووقت العودة.",
  leaveAt: "الذهاب", returnAt: "العودة", savePlan: "حفظ الخطة",
  calendar: "تحميل ملف التقويم", calendarHelp: "افتح الملف في تقويم هاتفك لينبهك قبل الموعد بنصف ساعة. إذا غيّرت الخطة، فاحذف المواعيد القديمة من التقويم وحمّل الملف من جديد.",
  visits: "زياراتك للنادي", noVisits: "لا توجد زيارات بعد. اضغط «ذهبت الآن» في الصفحة الرئيسية عند خروجك.",
  leftAt: "ذهبت", returnedAt: "عدت", duration: "المدة", still: "لم تعد بعد", hour: "س", minute: "د",
  next: "موعدك القادم", today: "اليوم", tomorrow: "غدًا", noPlan: "لم تحدد مواعيدك بعد", makePlan: "حدّد خطتك الأسبوعية",
  goNow: "ذهبت الآن", backNow: "عدت الآن", atGym: "أنت في النادي منذ", forgotBack: "هل نسيت تسجيل عودتك؟ ذهبت",
  backOther: "عدت في وقت آخر", backWhen: "متى عدت؟", thisWeek: "زيارات هذا الأسبوع", of: "من", latest: "آخر التمارين",

  // البرنامج
  program: "برنامج التمارين",
  upper: "تمرين علوي", lower: "تمرين سفلي", full: "تمرين كامل الجسم", rest: "يوم راحة",
  chest: "الصدر", back: "الظهر", shoulders: "الأكتاف", arms: "الذراعان", legs: "الأرجل", core: "البطن", otherMuscle: "تمرين خاص",
  upperShort: "علوي", lowerShort: "سفلي", fullShort: "كامل", restShort: "راحة",
  restHelp: "لا تمارين في هذا اليوم. الراحة جزء من البرنامج.", lastWeight: "آخر وزن", logIt: "سجّل", logged: "سُجّل", week: "أيام الأسبوع",
  muscleWeek: "مجموعات هذا الأسبوع", muscleHelp: "ما أنجزته من المجموعات المطلوبة لكل عضلة.",
  countEx: "التمارين", total: "الإجمالي", perSide: "لكل جهة", platesHelp: "الأقراص محسوبة على بار وزنه 20 كجم.",
  addToProgram: "أضف تمرينًا إلى البرنامج", addHelp: "إذا أضفت تمرينًا موجودًا في اليوم نفسه، تتغير مجموعاته وتكراراته.",
  repsMin: "أقل تكرار", repsMax: "أعلى تكرار", add: "إضافة", gymTimes: "أوقات النادي", programSaved: "حُفظ التمرين في البرنامج.",

  starter: "استخدم البرنامج الجاهز", starterHelp: "ليس لديك برنامج بعد. ابدأ ببرنامج جاهز من 4 أيام، علوي وسفلي، ثم عدّله من صفحة الجدول. يناسب من تدرّب نحو 6 أشهر أو أكثر.", starterSaved: "أُضيف البرنامج.",
  summary: "ملخص أسبوعك", summaryMake: "اكتب ملخص أسبوعي", summaryAgain: "اكتب ملخصًا جديدًا", writing: "يكتب الملخص…",
  summaryHelp: "يكتبه الذكاء الاصطناعي وقد يخطئ. عند الضغط تُرسل تمارينك وبرنامجك إلى خدمة OpenRouter دون بريدك. 3 محاولات في اليوم.", summarySaved: "كُتب الملخص.",

  // الحساب
  account: "حسابي", privacy: "الخصوصية", accountDeleted: "حُذف حسابك وكل بياناته.",
  deleteAccount: "حذف حسابي", deleteHelp: "يُحذف حسابك وكل تمارينك وأرقامك وبرنامجك وزياراتك. لا يمكن التراجع عن ذلك. ملفات الصور لا تُحذف تلقائيًا، ويحذفها صاحب التطبيق.",
  deleteSure: "أفهم أن بياناتي ستُحذف نهائيًا", deleteAsk: "هل تريد حذف حسابك وكل بياناته نهائيًا؟",

  // رسائل النجاح
  saved: "حُفظ التمرين.", planSaved: "حُفظت الخطة.", visitSaved: "سُجّل الوقت.",
  resetSent: "إن كان لهذا البريد حساب، فسيصلك رابط لاختيار كلمة مرور جديدة. افتحه من هذا المتصفح نفسه، لا من الهاتف.",
  passwordSaved: "حُفظت كلمة المرور الجديدة.",

  // رسائل الخطأ
  eSummary: "تعذّرت كتابة الملخص الآن. حاول مرة أخرى بعد قليل.", eSummaryMany: "استخدمت محاولاتك الثلاث اليوم. عد غدًا.", eNoData: "سجّل تمرينًا واحدًا على الأقل خلال آخر 14 يومًا أولًا.",
  eRange: "التكرارات: رقمان من 1 إلى 100، والأول ليس أكبر من الثاني.", eWeekday: "اختر يومًا من الأسبوع.",
  eEmail: "اكتب بريدًا صحيحًا، مثل name@example.com.",
  ePassword: "اكتب كلمة مرور من 8 أحرف أو أكثر.",
  eLogin: "البريد أو كلمة المرور غير صحيحة.",
  eConfirm: "لم تؤكد بريدك بعد. افتح الرابط الذي أرسلناه إليك ثم سجّل الدخول.",
  eExists: "لهذا البريد حساب من قبل. سجّل الدخول به، أو استخدم بريدًا آخر.",
  eWeak: "كلمة المرور سهلة التخمين. اختر كلمة أطول أو أقل شيوعًا.",
  eSame: "هذه كلمة مرورك الحالية. اختر كلمة مختلفة.",
  eMany: "محاولات كثيرة في وقت قصير. انتظر ساعة ثم حاول مرة أخرى.",
  eNotAllowed: "لا نستطيع إرسال رسائل إلى هذا البريد الآن. استخدم بريد صاحب التطبيق.",
  eLink: "انتهت صلاحية الرابط أو فُتح من متصفح آخر. إن كنت قد أكدت بريدك، فسجّل الدخول، أو اضغط «نسيت كلمة المرور؟» إن لم تختر كلمة مرور بعد. وإلا فاطلب رابطًا جديدًا.",
  eExercise: "اختر التمرين، أو اكتب اسمه (60 حرفًا على الأكثر).",
  eSets: "المجموعات: رقم صحيح من 1 إلى 20.", eReps: "التكرارات: رقم صحيح من 1 إلى 100.", eWeight: "الوزن: رقم من 0 إلى 500 كجم.", eDay: "اختر يومًا صحيحًا، ليس بعد اليوم.",
  eTimes: "اكتب وقت الذهاب ووقت العودة لكل يوم اخترته، ويجب أن يختلفا.",
  eOpen: "لديك زيارة مفتوحة. سجّل عودتك منها أولًا.", eBack: "وقت العودة يجب أن يكون بعد الذهاب، وليس في المستقبل، وخلال 24 ساعة منه.",
  eGone: "لم نجد هذا الصف. ربما حُذف من قبل.",
  eServer: "تعذّر الاتصال بالخادم. تحقق من الإنترنت وحاول مرة أخرى.",
};
export type Text = typeof ar;

const en: Text = {
  brand: "Gym Tracker",
  about: "Your exercises and gym times in one place.",
  skip: "Skip to content", lost: "This page does not exist", menu: "Menu",
  home: "Home", signOut: "Sign out",

  yourDiary: "Your diary", opening: "Opening your diary…", retry: "Try again", noLogin: "Open the app without signing in", haveAccount: "Already have an email account?",
  deviceOnly: "Your diary is kept for this device and this browser only. If you clear the browser's data, you cannot open it again.", diaryCode: "Your diary code",
  loginHelp: "For people who have an email account. Its diary will show instead of this device's diary, and you will not be able to go back to this device's diary.",
  linkButton: "Link my diary", linkTitle: "Keep your diary with your email", linkHelp: "Link your diary to your email to open it on any device. All your exercises stay as they are. Then you choose a password.",
  linkSent: "We sent a confirmation link to your email. Open it in this same browser, then choose a password. If you cannot find it, check your spam folder.",
  login: "Sign in", forgot: "Forgot your password?",
  forgotTitle: "Reset your password", forgotHelp: "Enter your email and we will send you a link to choose a new password.", sendLink: "Send link",
  newPassword: "New password", savePassword: "Save password", changePassword: "Change password",
  email: "Email", password: "Password", passwordHelp: "8 characters or more",
  noAccount: "No account yet?", wait: "One moment…",

  manage: "Manage", yourRole: "Your role:", super_admin: "Super admin", coach: "Coach", coaches: "Coaches", members: "Members", open: "Open",
  membersHelp: "Ask a member for the diary code on their “My account” page to find them in the list.", noMembers: "No members have exercises or a program yet.", lastDay: "Last exercise",
  memberDiary: "Member diary", coachCode: "Coach's diary code", noCoaches: "You have no coaches yet.", addCoach: "Add coach", removeCoach: "Remove role", sureRemove: "Remove the coach role? They will no longer see members' diaries.",
  coachHelp: "The coach links their diary to an email and chooses a password, then gives you the diary code from their “My account” page. A coach sees members' exercises and can change their programs.",
  coachAdded: "The coach is added.", coachRemoved: "The role is removed.", backMembers: "Back to members", noProgram: "This member has no program yet.", last50: "The last 50 exercises", noWorkoutsYet: "No exercises yet.",
  eNotStaff: "You do not have permission for this.", eCode: "We could not find an account with this code. Check the eight characters, and that its owner linked an email and chose a password.", eAlready: "This account already has a role.", eFull: "You have two coaches, which is the limit. Remove one first.",

  workouts: "Exercises", addWorkout: "Log an exercise", editWorkout: "Edit exercise",
  exercise: "Exercise", pick: "Choose", other: "Another exercise…", otherName: "Exercise name",
  sets: "Sets", reps: "Reps", weight: "Weight (kg)", weightHelp: "Enter 0 for body weight", kg: "kg", bodyWeight: "Body weight",
  day: "Day", feeling: "How you felt after (optional)", none: "Not set", great: "Great", good: "Good", tired: "Tired",
  allDone: "I finished all the reps", notDone: "Reps not finished",
  save: "Save", cancel: "Cancel", edit: "Edit", del: "Delete", sureDel: "Delete this? It cannot be undone.",
  diary: "Exercise diary", filter: "Show", all: "All exercises", older: "Show older",
  noWorkouts: "No exercises yet. Log your first one and it will appear here.", noMatch: "No entries for this exercise.", isRecord: "Record",

  photo: "Progress photo (optional)", photoPick: "Choose a photo", photoChange: "Choose another photo", photoRemove: "Remove photo", photoPreview: "Photo preview", photoOf: "Photo:", saving: "Saving…",
  photoHelp: "One photo, up to 5 MB. Anyone with the photo's link can open it, and its file cannot be deleted from the app once saved.",
  ePhotoType: "This file is not a photo. Please choose a photo.", ePhotoSize: "This photo is larger than 5 MB. Please choose a smaller one.",
  ePhotoRead: "We could not read this photo. Try another one.", ePhotoSend: "The photo could not be uploaded, and the exercise was not saved. Try again, or remove the photo and save.",

  noteTitle: "Note on:", noteThinking: "Thinking of a note for you…", noteEdit: "Change it as you like before you save it", noteOf: "Note (optional)", noteSave: "Save note", noteSkip: "No note",
  noteHelp: "Written by AI, so it can be wrong. It is kept only if you press the button.", noteSaved: "The note is saved with the exercise.", backToday: "Back to today's exercises",
  eNote: "Your exercise is saved, but the note could not be written now. You can write one yourself.", eNoteEmpty: "Write the note first.",

  records: "Records", strength: "Estimated strength", liftedReal: "Actually lifted",
  recordsHelp: "Estimated strength is the heaviest weight you could probably lift once, not a weight you lifted: weight × (1 + reps ÷ 30). Only finished exercises count.",
  noRecords: "Log a finished exercise and your record will appear here.",

  schedule: "Schedule", plan: "Your weekly plan", planHelp: "Choose your gym days, then when you leave and when you return.",
  leaveAt: "Leave", returnAt: "Return", savePlan: "Save plan",
  calendar: "Download calendar file", calendarHelp: "Open the file in your phone's calendar to get a reminder half an hour before. If you change the plan, delete the old events from your calendar and download the file again.",
  visits: "Your gym visits", noVisits: "No visits yet. Press “I'm leaving now” on the home page when you go.",
  leftAt: "Left", returnedAt: "Returned", duration: "Time", still: "Not back yet", hour: "h", minute: "m",
  next: "Your next gym time", today: "Today", tomorrow: "Tomorrow", noPlan: "You have no gym times yet", makePlan: "Set your weekly plan",
  goNow: "I'm leaving now", backNow: "I'm back now", atGym: "You have been at the gym since", forgotBack: "Did you forget to log your return? You left",
  backOther: "I came back at another time", backWhen: "When did you come back?", thisWeek: "Visits this week", of: "of", latest: "Latest exercises",

  program: "Training program",
  upper: "Upper body", lower: "Lower body", full: "Full body", rest: "Rest day",
  chest: "Chest", back: "Back", shoulders: "Shoulders", arms: "Arms", legs: "Legs", core: "Core", otherMuscle: "Custom",
  upperShort: "Upper", lowerShort: "Lower", fullShort: "Full", restShort: "Rest",
  restHelp: "No exercises on this day. Rest is part of the program.", lastWeight: "Last weight", logIt: "Log", logged: "Logged", week: "Days of the week",
  muscleWeek: "Sets this week", muscleHelp: "How many of the planned sets you have done for each muscle.",
  countEx: "Exercises", total: "Total", perSide: "Each side", platesHelp: "Plates are worked out for a 20 kg bar.",
  addToProgram: "Add an exercise to the program", addHelp: "Adding an exercise that is already on that day changes its sets and reps.",
  repsMin: "Fewest reps", repsMax: "Most reps", add: "Add", gymTimes: "Gym times", programSaved: "The exercise is saved in the program.",

  starter: "Use the ready program", starterHelp: "You have no program yet. Start with a ready 4-day upper and lower body program, then change it on the Schedule page. It suits people with about 6 months of training or more.", starterSaved: "The program is added.",
  summary: "Your week in short", summaryMake: "Write my weekly summary", summaryAgain: "Write a new summary", writing: "Writing the summary…",
  summaryHelp: "Written by AI, so it can be wrong. Pressing the button sends your exercises and program to OpenRouter, without your email. 3 tries a day.", summarySaved: "The summary is written.",

  account: "My account", privacy: "Privacy", accountDeleted: "Your account and all its data are deleted.",
  deleteAccount: "Delete my account", deleteHelp: "This deletes your account and all your exercises, records, program and visits. It cannot be undone. Photo files are not deleted automatically; the app owner removes them.",
  deleteSure: "I understand my data will be deleted for good", deleteAsk: "Delete your account and all its data for good?",

  saved: "The exercise is saved.", planSaved: "Your plan is saved.", visitSaved: "The time is saved.",
  resetSent: "If this email has an account, you will get a link to choose a new password. Open it in this same browser, not on your phone.",
  passwordSaved: "Your new password is saved.",

  eSummary: "The summary could not be written now. Try again in a little while.", eSummaryMany: "You have used your three tries today. Come back tomorrow.", eNoData: "Log at least one exercise from the last 14 days first.",
  eRange: "Reps: two numbers from 1 to 100. The first cannot be larger than the second.", eWeekday: "Choose a day of the week.",
  eEmail: "Enter a valid email, such as name@example.com.",
  ePassword: "Enter a password with 8 characters or more.",
  eLogin: "The email or password is not correct.",
  eConfirm: "Your email is not confirmed yet. Open the link we sent you, then sign in.",
  eExists: "This email already has an account. Sign in with it, or use another email.",
  eWeak: "This password is easy to guess. Choose a longer or less common one.",
  eSame: "This is your current password. Choose a different one.",
  eMany: "Too many tries in a short time. Wait an hour, then try again.",
  eNotAllowed: "We cannot send messages to this email yet. Use the app owner's email.",
  eLink: "This link has expired or was opened in another browser. If you already confirmed your email, sign in, or press “Forgot your password?” if you have not chosen a password yet. Otherwise, ask for a new link.",
  eExercise: "Choose an exercise, or type its name (60 characters at most).",
  eSets: "Sets: a whole number from 1 to 20.", eReps: "Reps: a whole number from 1 to 100.", eWeight: "Weight: a number from 0 to 500 kg.", eDay: "Choose a valid day, not after today.",
  eTimes: "Enter a leaving and a return time for each day you chose. They must be different.",
  eOpen: "You have an open visit. Log your return first.", eBack: "The return must be after you left, not in the future, and within 24 hours.",
  eGone: "We could not find this entry. It may already be deleted.",
  eServer: "Could not reach the server. Check your connection and try again.",
};
export const text = { ar, en };

/** يقرأ اللغة القادمة من النموذج، والعربية هي الافتراضية */
export const formLang = (f: FormData): Lang => (f.get("lang") === "en" ? "en" : "ar");
