# deep-learning/ — یادگیری عمیق

Base Path: `/courses/deep-learning/` — مرکز: `jd-sharif`

## محتوا

- `course.json` مرجع متادیتا و ترتیب جلسات است؛ ترتیب نمایش از همین فایل می‌آید.
- هر Lesson: `id` پایدار، `title` (fa/en)، `file`، `format` (`markdown` | `html`) و برای HTML مقدار `htmlMode`.
- هر سه نوع جلسه در Layout مشترک نمایش داده می‌شوند؛ iframe پیش‌فرض نیست؛ `v-html` راه اجرای Script نیست.

## کارت جلسه (پروتوتایپ)

- `course.json` → `lessons[]`: `id` پایدار، `title` دوزبانه، `file` با قاعدهٔ `lessons/*.md`، `format: "markdown"` و `summary` دوزبانهٔ اختیاری (توضیح کارت).
- صفحهٔ پروتوتایپ جلسه‌ها را کارت شماره‌دار flat-paper دقیقاً طبق نمونهٔ `session-card-flat.html` و راهنمای استایل §۵ نشان می‌دهد: برگ `.card` با radius 15px و min-height 240px، بافت نویز، خط تأکید 3px، نوار 40px در بالا-راست با دو فیلت مقعر، سایهٔ curl و hover؛ لیست خالی همان empty state را نگه می‌دارد.
- کارت جلسه‌های اصلی فقط شمارهٔ جلسه (ارقام فارسی) را داخل نوار نشان می‌دهد و واژهٔ «جلسه» فقط در `aria-label` است؛ کارت‌های آماده‌سازی و کدها به‌جای شماره نشان «م» و «ک» و `aria-label` متناظر دارند.
- کارت جلسه با `file` یک لینک است و به صفحهٔ ساخته‌شدهٔ همان جلسه (`lessons/*.html`) می‌رود؛ بدون `file` کارت بدون لینک می‌ماند.
- Accent کارت جلسه فقط از متغیر محلی `--session-accent` در `assets/course.css` همین مخزن می‌آید؛ هر دوره رنگ خودش را ست می‌کند و از `centers.json` استنتاج یا کپی نمی‌شود.
- فیلد اختیاری `tags[]` در `course.json` برچسب‌های pill کارت دوره در پورتال را می‌سازد؛ محتوای قابل ویرایش است و در جستجو هم شرکت می‌کند.
- سیاست دادهٔ نمونه: جلسهٔ نمونه در این مخزن نیست؛ اگر اضافه شود باید در خود فایل به‌وضوح «نمونه» علامت‌گذاری شود و محتوای واقعی تلقی نشود.

## CSS و JavaScript

- CSS جلسه Scoped یا Namespace‌شده؛ Selector سراسری بدون استثنای مستند ممنوع.
- JS جلسه فقط `mount(root, context)` و `unmount(root, context)`؛ آزادسازی Listener، Timer و Observer.
- دسترسی DOM محدود به Root همان Lesson؛ وابستگی ضروری محلی و Bundle‌شدنی.

## نمایش

- سازگار با Display Controls: `--ui-scale` روی `font-size` ریشه، اندازه‌ها `rem`/`clamp()`، بدون اندازه ثابت پیکسلی برای متن و کانتینر؛ `user-scalable=no` ممنوع.
- ZIP آفلاین مستقل؛ بدون وابستگی به Portal یا شبکه.
- استایل طبق راهنمای طراحی Teaching Portal در Workspace.

## کد و نوت‌بوک

- فایل‌های `.py` و `.ipynb` و فایل‌های نیازمندی‌ها (`requirements*.txt`) فقط در `docs/public/code/`؛ نام فایل `<lesson-id>.py` یا `<lesson-id>.ipynb` (ASCII، kebab-case). محیط اصلی در `requirements.txt` و محیط جداگانهٔ Hugging Face/Transformers در `requirements-hf.txt` تعریف می‌شود.
- در جلسه‌های HTML: `<code-link file="<file>"></code-link>`؛ در Markdown: `<CodeLink file="<file>" />`؛ URL دستی GitHub در محتوا نوشته نمی‌شود.
- `course.json.repo` تنها محل آدرس پایهٔ GitHub است؛ `npm run check:code` پیش از Build همهٔ ارجاع‌ها را بررسی می‌کند.
- کدها و راهنما: `docs/code/README.md` → صفحهٔ `/courses/deep-learning/code/README.html`، کارت «کدهای دوره و محیط اجرا» با `kind: "guide"` در `course.json` و آیتم «کدهای دوره» در Sidebar.
- نوت‌بوک‌ها همراه با خروجی اجراشدهٔ سلول‌ها (متن، جدول HTML و تصویرهای PNG استخراج‌شده در `docs/public/lessons-assets/`) نگهداری می‌شوند؛ خروجی‌های حجیم بدون حذف در کادر قابل پیمایش نمایش داده می‌شوند.
- خط لولهٔ HTML: `docs/lessons/html/<id>.html` با ریشهٔ `.l-lesson`؛ `scripts/compile-html.mjs` ابتدا `<code-link>` را باز و سپس `scripts/sanitize-html.mjs` را اعمال می‌کند.

## ممنوع

- بازنویسی یا حذف محتوای آموزشی بدون درخواست کاربر.
- Hardcode نام یا ID مرکز.

## وضعیت

Build ویترپرس (Base Path `/courses/deep-learning/`)، خط لولهٔ جلسه‌های HTML و کد فعال است؛ یک درس آماده‌سازی محیط (`kind: "setup"`)، ۱۵ جلسهٔ HTML از نوت‌بوک‌های اجرایی و کارت راهنمای کدها (`kind: "guide"`) در `course.json` ثبت شده‌اند. صفحهٔ فرود (کارت‌های flat-paper) در ریشهٔ مخزن سر جایش است.

## Prototype صفحه دوره

`index.html` + `assets/` صفحهٔ فرود ثابت (کارت‌های flat-paper، بدون Build) در مسیر `/courses/deep-learning/` است؛ داده را از `course.json` با `fetch` می‌خواند. صفحه‌های ساخته‌شدهٔ VitePress (`lessons/`، `code/`) کنار همین صفحه سرو می‌شوند.
