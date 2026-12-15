-- عدّل صفًا واحدًا: مجموعات القرفصاء من 3 إلى 4
update public.workouts
set sets = 4
where id = 2; -- أهم سطر: بدونه تتغير كل الصفوف
