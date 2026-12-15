// Episode 1 of 7: "فيزا وماستركارد مو بنوك". Scenes without an audio file are silent text beats (DUR set by hand).
window.EP = 'حلقة ١ من ٧';
window.SCENES = [
 {id:'s01', theme:'cream', cover:true,
  h:'فيزا ولا ماستركارد؟',
  els:[
   {t:0.0, html:'<div class="pill">أغلب الناس يحسبونهم <b>بنوك</b>…</div>'},
   {t:4.0, html:'<div class="big-x">وهم أصلاً <b>ما يعطونك ولا ريال</b> 🤯</div>'},
  ]},
 {id:'s06', theme:'navy', loop:true, h:'',
  els:[
   {t:0.0, html:'<div class="q">إذا هم <b>مو بنوك</b>…<br>مين يعطيك البطاقة؟ 🤔</div>'},
   {t:3.7, html:'<div class="q small">ومين ياخذ <b>فلوسك</b>؟</div>'},
  ]},
 {id:'s07', theme:'navy', h:'3 أطراف في كل عملية',
  els:[
   {t:1.9, html:'<div class="party"><span>👤</span> أنت <small>+ بنكك</small></div>'},
   {t:4.3, html:'<div class="party"><span>🏪</span> المتجر <small>+ بنكه</small></div>'},
   {t:6.4, html:'<div class="party net"><span>⇅</span> الشبكة: <b class="en">VISA</b> / <b class="en">Mastercard</b></div>'},
   {t:9.6, html:'<div class="chip">الشبكة = الطريق، مو البنك</div>'},
  ]},
 {id:'s08', theme:'navy', h:'مين ياخذ الفلوس؟',
  els:[
   {t:0.0, html:'<div class="row"><span class="ic">❌</span>الشبكة ما تقرضك ولا تحسب فائدة</div>'},
   {t:3.4, html:'<div class="row"><span class="ic">🏦</span>القرض والحد والفائدة: <b>بنكك</b></div>'},
   {t:7.0, html:'<div class="row"><span class="ic">🏪</span>الرسوم الأساسية: <b>على المتجر</b><br><small>والبنك ياخذ حصته منها</small></div>'},
  ]},
 {id:'s09', theme:'navy', h:'مين يختار الشبكة؟ <b class="gold">البنك</b>',
  els:[
   {t:4.5, html:'<div class="country">🇸🇦 السعودية</div>'},
   {t:5.9, html:'<div class="bank"><span>الراجحي</span><b class="en">VISA Signature</b></div>'},
   {t:8.0, html:'<div class="bank"><span>البنك الأهلي السعودي</span><b class="en">Mastercard Flexi</b></div>'},
   {t:12.1, html:'<div class="bank"><span>ساب</span><b class="en">Mastercard World Elite</b></div>'},
   {t:14.5, html:'<div class="bank"><span>البنك السعودي للاستثمار</span><b class="en">VISA Signature</b></div>'},
   {t:16.9, html:'<div class="bank local"><span>مدى</span><b>الشبكة المحلية</b></div>'},
  ]},
 {id:'yem', theme:'navy', h:'وفي <b class="gold">اليمن</b>؟',
  els:[
   {t:0.3, html:'<div class="country">🇾🇪 اليمن</div>'},
   {t:0.9, html:'<div class="bank"><span>البنك الأهلي اليمني</span><b class="en">VISA + Mastercard</b></div>'},
   {t:2.2, html:'<div class="bank"><span>بنك الكريمي</span><b class="en">Mastercard</b></div>'},
   {t:3.3, html:'<div class="bank"><span>بنك البسيري</span><b class="en">Mastercard</b></div>'},
   {t:4.6, html:'<div class="chip">بطاقتك من بنكك… والشبكة مجرد طريق</div>'},
  ]},
 {id:'cta', theme:'cream', outro:true, h:'بطاقتك من<br><span class="vs">أي بنك؟</span>',
  els:[
   {t:0.6, html:'<div class="pill"><b>اكتبها بالتعليقات 👇</b></div>'},
   {t:2.4, html:'<div class="next">الحلقة ٢: ليش بطاقتك <b>ترفض</b> أونلاين؟ ❌</div>'},
   {t:4.2, html:'<div class="follow">تابع <span class="en" dir="ltr">@mr.3kbari</span></div>'},
  ]},
];
// gesture times (seconds from scene start) where the hand "taps" toward the content: every element reveal
