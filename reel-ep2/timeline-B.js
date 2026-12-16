// Episode 2 of 7: "ليش بطاقتك ترفض أونلاين؟" — silent version (text carries the message). DUR set by hand in dur.json.
window.EP = 'حلقة ٢ من ٧';
window.SCENES = [
 {id:'hook', theme:'cream', cover:true,
  h:'3 أسباب<br>ترفض بطاقتك ❌',
  els:[
   {t:0.0, html:'<div class="pill">أونلاين… في المواقع الأجنبية</div>'},
   {t:1.1, html:'<div class="big-x">والسبب <b>الثالث</b> محد ينتبه له 👀</div>'},
  ]},
 {id:'b1', theme:'navy', h:'<span class="num">١</span> الخدمات مفعّلة؟',
  els:[
   {t:0.2, html:'<div class="row"><span class="ic">✅</span>فعّل <b>الشراء الدولي</b></div>'},
   {t:1.2, html:'<div class="row"><span class="ic">✅</span>فعّل <b>الشراء من الإنترنت</b></div>'},
   {t:2.4, html:'<div class="chip">بعض البطاقات تطلع وهذي الخدمات مقفلة</div>'},
   {t:3.6, html:'<div class="row"><span class="ic">📱</span>تتفعّل من <b>تطبيق البنك</b> أو بمكالمة</div>'},
  ]},
 {id:'ol1', theme:'navy', loop:true, h:'',
  els:[
   {t:0.0, html:'<div class="q">مفعّلة<br>وبرضو <b>ترفض</b>؟ 🤔</div>'},
   {t:1.2, html:'<div class="q small">شوف الرمز اللي <b>ورا البطاقة</b> 👀</div>'},
  ]},
 {id:'b2', theme:'navy', h:'<span class="num">٢</span> بياناتك صح؟',
  els:[
   {t:0.2, html:'<div class="card front"><div class="chip-ic"></div><div class="cnum en">5262 •••• •••• 1234</div><div class="cexp en">EXP 08/29</div><div class="lbl l1">رقم البطاقة</div><div class="lbl l2">تاريخ الانتهاء</div></div>', key:'card'},
   {t:2.4, html:'<div class="card back"><div class="strip"></div><div class="sig"></div><div class="cvv en">123</div><div class="lbl l3">CVV · ثلاث أرقام ورا البطاقة</div></div>', key:'card', replace:true},
   {t:4.2, html:'<div class="chip">يثبت إن البطاقة معك فعلاً</div>'},
   {t:6.0, html:'<div class="row warn"><span class="ic">⚠️</span><span class="en">CVV</span> ≠ الرقم السري حق الصراف</div>'},
  ]},
 {id:'ol2', theme:'navy', loop:true, h:'',
  els:[
   {t:0.0, html:'<div class="q">والسبب <b>الثالث</b>…</div>'},
   {t:1.1, html:'<div class="q small">أكثر واحد يرفض العمليات<br>بدون ما تنتبه ⚠️</div>'},
  ]},
 {id:'b3a', theme:'navy', h:'<span class="num">٣</span> رمز التحقق وصلك؟',
  els:[
   {t:0.2, html:'<div class="otp en">● ● ● ● ● ●</div>'},
   {t:1.0, html:'<div class="bank"><span>فيزا</span><b class="en">Visa Secure</b></div>'},
   {t:1.8, html:'<div class="bank"><span>ماستركارد</span><b class="en">Mastercard ID Check</b></div>'},
   {t:2.8, html:'<div class="row"><span class="ic">📱</span>يوصل على <b>رقمك أو إيميلك</b> المسجل في البنك</div>'},
  ]},
 {id:'b3b', theme:'navy', h:'ليش ما يوصلك الرمز؟',
  els:[
   {t:0.3, html:'<div class="row warn"><span class="ic">📵</span>غيّرت رقمك وما حدّثته في البنك</div>'},
   {t:1.6, html:'<div class="row warn"><span class="ic">✈️</span>مغترب في السعودية… ورقمك اليمني <b>مقفل</b></div>'},
   {t:3.4, html:'<div class="chip">الحل: حدّث رقمك في البنك</div>'},
   {t:4.8, html:'<div class="row warn"><span class="ic">🚫</span>لا تعطي الرمز لأحد… <b>حتى موظف البنك</b></div>'},
  ]},
 {id:'cta', theme:'cream', outro:true, h:'أرسلها <span class="vs">لصاحبك</span> 📤',
  els:[
   {t:0.3, html:'<div class="pill">اللي بطاقته ترفض دايماً 😅</div>'},
   {t:1.4, html:'<div class="pill">في أي موقع رفضت بطاقتك؟<br><b>اكتبه بالتعليقات 👇</b></div>'},
   {t:2.6, html:'<div class="next">احفظها 📌 · الحلقة ٣: عملتك ولا عملتهم؟</div>'},
   {t:3.6, html:'<div class="follow">تابع <span class="en" dir="ltr">@mr.3kbari</span></div>'},
  ]},
];
