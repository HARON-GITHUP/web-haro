# Firebase setup for HARØØ

الملفات الحالية جاهزة للعرض على GitHub Pages باستخدام LocalStorage. للربط الحقيقي بـ Firebase في الخطوة القادمة:

1. أنشئ Firebase Project.
2. فعّل Firestore Database.
3. فعّل Authentication واختار Email/Password أو Google.
4. انسخ إعدادات الويب إلى `js/firebase-config.js` بناءً على `js/firebase-config.example.js`.
5. ارفع قواعد `firebase.rules` بعد مراجعتها.
6. بعد ذلك يتم استبدال حفظ LocalStorage بحفظ Firestore.

مهم: الداشبورد الحالي برمز `1243` فقط كما طلبت. عند تشغيل Firebase الحقيقي الأفضل استبداله بـ Firebase Auth.
