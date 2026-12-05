# موقع عود صندل | Oud Sandal

موقع متجر بلغتين (عربي / إنجليزي) مع لوحة تحكم، يعمل مجانًا على Cloudflare.

## محتويات المشروع

| المسار | الوظيفة |
|---|---|
| `index.html` + `assets/` | الموقع: الرئيسية، من نحن، الاستيكرات، أنواع الحنة، القلوسي، الكتالوج، الجملة، المناديب، تواصل، السلة وإتمام الطلب |
| `admin/` | لوحة التحكم: المنتجات (مع رفع الصور)، المناديب، الإعدادات |
| `functions/` | الـ API على Cloudflare Pages Functions |
| `schema.sql` / `seed.sql` | جداول قاعدة البيانات D1 + بيانات أولية |
| `data/*.json` | بيانات احتياطية (الموقع يشتغل بها لو الـ API غير متاح) |
| `wrangler.toml` | ربط D1 و R2 |

**الطلبات:** الزبونة تختار المنتجات ← تملأ بياناتها ← ترسل الطلب **عبر واتساب** (رسالة جاهزة بكل التفاصيل) أو **بالإيميل** (يظهر زر الإيميل تلقائيًا بعد إضافة الإيميل من الإعدادات).

---

## خطوات الرفع على Cloudflare (مرة واحدة)

### 1) ارفع المشروع على GitHub
أنشئ repo جديد (مثلاً `oud-sandal`) وارفع كل الملفات كما هي.

### 2) أنشئ مشروع Pages
Cloudflare ← **Workers & Pages ← Create ← Pages ← Connect to Git** ← اختر الـ repo.
- Framework preset: **None**
- Build command: (فارغ)
- Build output directory: `/`

اضغط **Deploy**. ✅ الموقع يشتغل الآن على `oud-sandal.pages.dev` (بالبيانات الاحتياطية).

### 3) قاعدة البيانات D1
**Storage & Databases ← D1 ← Create** باسم `oud-sandal-db`.
افتح القاعدة ← **Console** ← الصق محتوى `schema.sql` ونفّذ، ثم الصق `seed.sql` ونفّذ.

### 4) تخزين الصور R2
**R2 ← Create bucket** باسم `oud-sandal-images`.
(Cloudflare قد يطلب إضافة وسيلة دفع لتفعيل R2 — الاستخدام مجاني حتى 10GB.)

### 5) اربطهم بالموقع
مشروع Pages ← **Settings ← Bindings ← Add**:
- **D1 database** ← Variable name: `DB` ← اختر `oud-sandal-db`
- **R2 bucket** ← Variable name: `BUCKET` ← اختر `oud-sandal-images`

### 6) احمِ لوحة التحكم بـ Cloudflare Access (مجاني حتى 50 مستخدم)
**Zero Trust ← Access ← Applications ← Add ← Self-hosted**:
- Application domain: دومين الموقع، Path: `admin` — وأضف مسارًا ثانيًا لنفس التطبيق: Path: `api/admin`
- Policy: **Allow** ← Include ← **Emails** ← إيميل صاحبة المتجر (وإيميلك)
- بعد الحفظ انسخ **Application Audience (AUD) Tag**

ثم في مشروع Pages ← **Settings ← Variables and Secrets** أضف:
- `ACCESS_TEAM_DOMAIN` = `اسم-الفريق.cloudflareaccess.com`
- `ACCESS_AUD` = الـ AUD Tag
- (اختياري) `ADMIN_EMAILS` = الإيميلات المسموحة مفصولة بفاصلة

### 7) أعد النشر
**Deployments ← Retry deployment** (أو ادفع أي تعديل للـ repo).

✅ افتح `/admin` ← يطلب الإيميل ← يصل كود ← تدخل للوحة التحكم.

### 8) الدومين (اختياري)
مشروع Pages ← **Custom domains** ← أضف الدومين (مثل `oudsandal.com`).
ثم عدّل الدومين في `robots.txt` و `sitemap.xml`.

---

## بعد التشغيل
- **الإعدادات** من اللوحة: رقم الواتساب، إيميل الطلبات، العملة، روابط السوشال.
- **إيميل الطلبات:** بعد إضافته أرسل طلبًا تجريبيًا من الموقع، سيصل إيميل تفعيل من FormSubmit ← اضغط **Activate** مرة واحدة.
- **Google Analytics:** في `index.html` استبدل `G-XXXXXXX` بالمعرّف الحقيقي واحذف علامات التعليق.
- **Google Search Console:** أضف الدومين وارفع `sitemap.xml`.

## تجربة محلية
```bash
npm i -g wrangler
# ضع database_id في wrangler.toml، وأنشئ ملف .dev.vars فيه: DEV_ALLOW=1
wrangler d1 execute oud-sandal-db --local --file=schema.sql
wrangler d1 execute oud-sandal-db --local --file=seed.sql
wrangler pages dev .
```
> `DEV_ALLOW=1` للتجربة المحلية فقط — لا تضفه أبدًا في Cloudflare.

## ملاحظات
- صور المنتجات الحالية **مؤقتة** (رسمة حنة). ارفعي الصور الحقيقية من اللوحة.
- الأسعار فارغة = يظهر "السعر عند الطلب".
- رابط انستغرام المستخدم: `oud_sanda_os` (من الرابط المرسل) — الملف التعريفي كتب `oud_sandal_os`؛ عدّله من الإعدادات إن لزم.
