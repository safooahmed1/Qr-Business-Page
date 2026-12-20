# QR Business Page

قالب صفحة أعمال ثابتة (Static) تُفتح عبر QR Code، وتعرض هوية النشاط وروابط التواصل/الخدمات الأساسية بتصميم **Modern Premium** متجاوب (Mobile-first).

- **بدون frameworks** (لا React/JSX)، وبدون build step أو dependencies وقت التشغيل: HTML5 + CSS3 + Vanilla JS.
- **بدون backend أو قاعدة بيانات**: كل المحتوى يُقرأ من ملفات JSON ثابتة.
- **قالب قابل لإعادة الاستخدام**: نفس الكود يخدم عملاء مختلفين عبر تغيير `data/business.json` و`data/links.json` والشعار فقط.
- المستودع الرسمي: `git@github.com:safooahmed1/Qr-Business-Page.git` (مصدر الحقيقة للقالب).

## 1. Project Structure

```text
/
├── index.html                  # الهيكل الدلالي وحاويات العرض (بدون بطاقات hardcoded)
├── assets/
│   ├── css/style.css           # تصميم Modern Premium + responsive + animations
│   ├── js/main.js              # bootstrap + fetch JSON + تطبيق البيانات + رسم الروابط
│   ├── js/render.js            # التحقق/التطبيع/بناء الروابط الآمنة والرسم
│   └── images/logo.png         # شعار النشاط / favicon (قابل للاستبدال)
├── data/
│   ├── business.json           # بيانات النشاط والهوية اللونية
│   └── links.json              # مصفوفة روابط/خدمات النشاط
├── tests/
│   └── smoke-manual.md         # قائمة التحقق اليدوي الشاملة
├── .gitignore                  # ملفات OS/المحرر/المؤقتة فقط
└── README.md
```

> **فصل البيانات عن القالب:** لا تعدّل `index.html` أو `assets/css/style.css` أو `assets/js/*` لتخصيص عميل جديد. التخصيص يكون في `data/*.json` و`assets/images/logo.png` فقط. لا تكرر القالب كاملاً لكل عميل.

## 2. Local Preview

`fetch` لملفات JSON لا يعمل عند فتح الصفحة مباشرة عبر `file://`، لذا شغّل دائماً static server بسيطاً من جذر المستودع:

```bash
python3 -m http.server 4173
```

ثم افتح: `http://localhost:4173/`

- بعد أي تعديل على JSON اعمل Reload (أو Hard reload `Ctrl+Shift+R` لتفادي الـ cache).
- لا تحتاج `npm install` ولا أي build command.
- للتحقق الكامل قبل الدفع/النشر اتبع [`tests/smoke-manual.md`](tests/smoke-manual.md).

### فحص سريع

```bash
# صلاحية ملفات JSON
python3 -m json.tool data/business.json
python3 -m json.tool data/links.json

# التأكد من عدم وجود اعتماديات/أنماط ممنوعة
rg -n "react|jsx|wowjs|bootstrap" index.html assets
rg -n "innerHTML|javascript:|document\.write|eval\(" assets/js
```

## 3. Customizing Client Data

### 3.1 `data/business.json` (BusinessProfile)

بيانات هوية النشاط التي تُطبق تلقائياً على الاسم/الوصف/الشعار/متغيرات الألوان:

```json
{
  "name": "اسم النشاط",
  "tagline": "وصف قصير للنشاط",
  "logo": {
    "src": "assets/images/logo.png",
    "alt": "اسم النشاط"
  },
  "theme": {
    "primaryColor": "#0f766e",
    "backgroundColor": "#f8fafc",
    "textColor": "#0f172a"
  }
}
```

| Field | Type | Required | Default / Fallback | Constraints |
|---|---|---|---|---|
| `name` | string | yes | — | نص غير فارغ |
| `tagline` | string | no | `""` | نص عادي |
| `logo.src` | string | yes | `assets/images/logo.png` | مسار نسبي آمن |
| `logo.alt` | string | no | `name` | نص عادي |
| `theme.primaryColor` | string | yes | `#0f766e` | لون CSS صالح؛ غير الصالح يرجع للافتراضي |
| `theme.backgroundColor` | string | yes | `#f8fafc` | لون CSS صالح؛ غير الصالح يرجع للافتراضي |
| `theme.textColor` | string | yes | `#0f172a` | لون CSS صالح؛ غير الصالح يرجع للافتراضي |

### 3.2 `data/links.json` (LinkItem[])

مصفوفة عناصر، كل عنصر ينتج بطاقة رابط واحدة تلقائياً:

```json
[
  {
    "id": "website-main",
    "type": "website",
    "title": "الموقع الإلكتروني",
    "url": "https://example.com",
    "visible": true,
    "icon": "website",
    "order": 1
  },
  {
    "id": "whatsapp-main",
    "type": "whatsapp",
    "title": "تواصل عبر واتساب",
    "url": "https://wa.me/15551234567",
    "visible": true,
    "icon": "whatsapp",
    "order": 2
  }
]
```

| Field | Type | Required | Default | Constraints |
|---|---|---|---|---|
| `id` | string | yes | — | فريد لكل عنصر (kebab-case مستحسن) |
| `type` | string | yes | — | أحد الأنواع المدعومة الستة أدناه |
| `title` | string | yes | — | نص غير فارغ |
| `url` | string | شرطي | `""` | مطلوب لـ `website`/`whatsapp`/`instagram`/`instapay`/`google_maps` |
| `value` | string | شرطي | `""` | مطلوب لـ `phone` عند غياب `url` |
| `visible` | boolean | no | `true` | إن كانت `false` لا تُعرض البطاقة |
| `icon` | string | no | حسب النوع | مفتاح/مسار آمن |
| `order` | integer | no | ترتيب المصفوفة | ترتيب العرض |

#### Supported Link Types

| `type` | Expected input | Output `href` | Tab behavior |
|---|---|---|---|
| `website` | `url` http(s) | الرابط كما هو | `target="_blank" rel="noopener noreferrer"` |
| `whatsapp` | `url` (رابط `wa.me` أو WhatsApp) أو رقم في `value` | `https://wa.me/<digits>` حسب المدخل | `target="_blank" rel="noopener noreferrer"` |
| `instagram` | `url` http(s) | الرابط كما هو | `target="_blank" rel="noopener noreferrer"` |
| `instapay` | `url` http(s) | الرابط كما هو | `target="_blank" rel="noopener noreferrer"` |
| `google_maps` | `url` http(s) | الرابط كما هو | `target="_blank" rel="noopener noreferrer"` |
| `phone` | `value` رقم أو `tel:` | `tel:<number>` | بدون `target`/`rel` |

#### Validation & Safe Handling

- العناصر الناقصة/غير الصالحة/المخفية/مكررة `id`/غير المعروفة النوع تُتجاهل دون كسر الصفحة، وتظهر البطاقات الصالحة فقط.
- الروابط غير الآمنة (`javascript:` و`data:` للتنقل والروابط المشوهة) تُرفض.
- إذا لم يتبقَّ أي عنصر صالح تظهر حالة فراغ واضحة بدلاً من صفحة فارغة.
- قيم JSON تُعرض كنص (`textContent`) ولا تُنفَّذ كـ HTML/JS؛ لا تضع HTML/JS قابل للتنفيذ داخل JSON.
- عند فشل تحميل JSON تظهر رسالة حالة آمنة مع بقاء هيكل الصفحة.

### 3.3 الشعار والأصول

- استبدل `assets/images/logo.png` بشعار العميل (يُستخدم أيضاً كـ favicon).
- يمكن تغيير مسار الشعار عبر `logo.src` في `data/business.json` مع الحفاظ على مسار نسبي آمن.
- لا تضع بيانات حقيقية حساسة أو أسراراً في المستودع.

## 4. Repository & Version Control Hygiene

- استخدم Git لإدارة النسخ؛ المستودع الرسمي: `git@github.com:safooahmed1/Qr-Business-Page.git`.
- `.gitignore` يحجب ملفات OS/المحرر/السجلات/الملفات المؤقتة و`.env*` و`node_modules/` دون حجب أي ملف مصدر أو بيانات.
- **لا أسرار في Git:** لا tokens/مفاتيح/credentials في أي ملف أو داخل إعدادات Cloudflare الموثقة.
- لا تُضِف اعتماديات أو frameworks أو build tools غير ضرورية.
- راجع `git status --short` قبل كل commit وتأكد من عدم وجود ملفات مؤقتة أو تعديلات بيانات اختبار.
- سجّل كل تغيير عبر commit واضح؛ لا تدفع إلى `main` (فرع الإنتاج) دون موافقة/اعتماد صريح.

## 5. Deploying to Cloudflare Pages

النشر static مباشر من مستودع GitHub بدون build command (قرار `DR-DEC-001`).

### 5.1 إعداد المشروع (مرة واحدة، يقوم به Maintainer)

1. سجّل الدخول إلى Cloudflare Dashboard ثم **Workers & Pages → Create → Pages → Connect to Git**.
2. اربط مستودع GitHub: `git@github.com:safooahmed1/Qr-Business-Page.git` (أو عبر صلاحية GitHub App المعتادة).
3. اختر **Production branch**: `main` (الافتراض `A-001`؛ أكّد الفرع الفعلي قبل الربط).
4. إعدادات البناء (Static):
   - **Framework preset:** `None`
   - **Build command:** اتركه فارغاً (لا build command)
   - **Build output directory:** `/` (جذر المستودع)
5. احفظ وأنشئ المشروع. Cloudflare يعطيك URL نشر خاصاً بالمشروع (مثل `https://<project-name>.pages.dev`).

### 5.2 مسار النشر (Deployment Flow)

- أي **push معتمد** إلى فرع الإنتاج (`main`) يشغّل نشراً جديداً تلقائياً.
- التغييرات على فروع أخرى لا تُنشر على الإنتاج (يمكن استخدام Preview deployments للمراجعة إن رغبت).
- بعد كل نشر: افتح URL الإنتاج ونفّذ قسم "Post-Deployment Smoke" في [`tests/smoke-manual.md`](tests/smoke-manual.md).
- إذا فشل النشر: راجع فرع الإنتاج وإعدادات static (لا build command، output directory = `/`) وسجل النشر في Cloudflare، ثم أعد النشر.
- لا يحتاج المشروع أي backend أو أسرار أو متغيرات بيئة.

## 6. Per-Client URL Reuse Model (Multi-Client)

كل عميل يحصل على صفحة منشورة بعنوان URL مستقل، مع إعادة استخدام نفس القالب دون تكرار الكود:

1. **خصّص البيانات والأصول فقط** في نسخة/فرع العميل:
   - `data/business.json` (الاسم/الوصف/الألوان).
   - `data/links.json` (روابط وخدمات العميل).
   - `assets/images/logo.png` (شعار العميل).
2. **أنشئ مشروع Cloudflare Pages منفصل للعميل** مرتبطاً بنفس المستودع مع تحديد فرع الإنتاج المناسب للعميل (مثلاً فرع `client/<client-name>` أو بيئة/مشروع منفصل حسب رغبة النشر)، بنفس إعدادات static (بدون build command، output `/`).
   - النتيجة: كل مشروع/بيئة يحصل على URL مستقل (`https://<client-project>.pages.dev` أو نطاق مخصص لاحقاً).
   - بديل موصى به داخل نفس المستودع: فرع إنتاج مخصص لكل عميل مرتبط بمشروع Cloudflare Pages مستقل، مع دمج تحسينات القالب المشتركة في `main` ثم تحديث فروع العملاء دون نسخ القالب.
3. **نفّذ التحقق المحلي** (`tests/smoke-manual.md`) قبل أي push معتمد إلى فرع الإنتاج الخاص بالعميل.
4. **لا تنسخ القالب الكامل** لكل عميل إلا إذا تطلب الأمر فصل مستودع تعاقدي؛ الأصل هو إعادة الاستخدام عبر البيانات والأصول.

> **خارج نطاق البرمجيات:** طباعة أكواد QR أو تجهيز المواد المادية/المطبوعة مسؤولية خارجية وليست جزءاً من هذا المشروع.

## 7. Troubleshooting

| Symptom | Cause | Fix |
|---|---|---|
| الصفحة بلا بطاقات أو تظهر رسالة خطأ | فتح الصفحة عبر `file://` فيفشل `fetch` للـ JSON | شغّل `python3 -m http.server 4173` وافتح `http://localhost:4173/` |
| تعديل JSON لا يظهر | Cache المتصفح أو JSON غير صالح | Hard reload وتحقّق بـ `python3 -m json.tool data/*.json` |
| بطاقة مفقودة | `id`/`type`/`title`/`url`/`value` ناقص أو `visible: false` أو نوع غير مدعوم | راجع الجدول أعلاه وصحّح العنصر |
| لون غير متوقع | قيمة لون غير صالحة | استخدم لون CSS صالح؛ غير الصالح يرجع للافتراضي |
| فشل نشر Cloudflare | إعدادات build/فرع خاطئة | تأكد من فرع الإنتاج `main`، Framework preset `None`، Build command فارغ، Output directory `/` |

## 8. Testing & Verification

- قائمة التحقق اليدوي الشاملة: [`tests/smoke-manual.md`](tests/smoke-manual.md).
- الحد الأدنى قبل كل push معتمد: تحميل الصفحة عبر static server، صلاحية JSON، ظهور بيانات النشاط والبطاقات، سلامة الروابط الخارجية، عدم وجود أخطاء Console.
- لا تُسجّل نجاح فحص لم تنفذه فعلياً.

## 9. Constraints & Non-Goals

- ممنوع React/JSX/Frontend frameworks والاعتماديات غير الضرورية.
- لا backend، لا database، لا dashboard إدارة، لا analytics، لا Open Graph.
- بيانات `PRESS STORE` الحالية بيانات عرض تجريبية فقط وليست هوية قالب منفصل.
- الروابط الخارجية تُفتح في تبويب جديد مع `noopener noreferrer`.
