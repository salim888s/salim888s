ZERVE — Print Studio · صفحة التحميل
====================================

هاد المجلد جاهز يترفع كما هو. كل المسارات نسبية، وما في أي اعتماد على CDN أو إنترنت.


١) شو في جوا
--------------
index.html              صفحة التحميل — عربي (RTL) — هي الصفحة الرئيسية
en/index.html           نفس الصفحة بالإنجليزي (LTR)
privacy.html            سياسة الخصوصية — عربي
en/privacy.html         سياسة الخصوصية — إنجليزي
guides/                 الدليلان (عربي 10 صفحات، إنجليزي 11 صفحة)
assets/css/style.css    كل التنسيقات
assets/js/config.js     ← رابط التحميل (المكان الوحيد اللي بتغيّره)
assets/js/main.js       كشف نظام الزائر، الثيم، نسخ الـmd5
assets/fonts/           الخطوط محليّة: Handjet + Noto Kufi Arabic + Noto Sans Arabic
assets/img/             الأيقونات، لقطات البرنامج، صورة المشاركة og-cover.png


٢) الرفع
--------
GitHub Pages: ارفع محتويات هالمجلد (مش المجلد نفسه) بحيث يصير:
    https://salim888s.github.io/zerve/index.html
يعني إما بمجلد اسمه zerve بمستودع salim888s.github.io، أو بمستودع منفصل اسمه zerve
والصفحة بتصير https://salim888s.github.io/zerve/

لا ترفع مجلد _build أو ملفات السكرين شوت — مش جزء من الموقع.


٣) تغيير رابط التحميل
----------------------
افتح assets/js/config.js وغيّر سطر واحد:

    const DOWNLOAD_URL = "https://gofile.io/d/M37ZRk0u";

هاد بيحدّث كل أزرار التحميل بالصفحة (عربي وإنجليزي) لحاله.
في كمان نسخة احتياطية بالـhref بمكانين (index.html و en/index.html) عشان الزر يشتغل
حتى لو الجافاسكربت مطفي — إذا بدك، بدّلها هي كمان (بحث واستبدال على نفس الرابط).


٤) تغيير الدومين (لو رفعت بمكان تاني)
--------------------------------------
الروابط المطلقة موجودة بالـcanonical و og:url و og:image وبيانات Schema، بالملفات:
index.html · en/index.html · privacy.html · en/privacy.html
استبدل كل مكان:

    https://salim888s.github.io/zerve/     →    https://your-domain/zerve/

أمر سريع (لينكس/ماك، من جوّا المجلد):
    sed -i 's#https://salim888s.github.io/zerve/#https://your-domain/zerve/#g' index.html en/index.html privacy.html en/privacy.html


٥) ملاحظات
-----------
• الخطوط كلها محليّة — الصفحة ما بتطلب أي ملف من الإنترنت.
• الثيم الافتراضي بيتبع إعداد نظام الزائر (فاتح/غامق)، وزر التبديل بيحفظ اختياره.
• كشف النظام: ويندوز → رسالة "النسخة المناسبة لجهازك"، غير ويندوز → تنبيه واضح.
• زر النسخ حدا الـmd5 بيشتغل على http و https (وعلى file:// كمان).
• الملفات اللي لازم تتأكد منها قبل النشر: guides/zerve-user-guide-ar.pdf و zerve-user-guide-en.pdf
  (هادو النسخ اللي وصلتني، نفس الإصدار 1.4.0).
