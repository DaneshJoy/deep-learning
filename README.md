# deep-learning — یادگیری عمیق

دورهٔ عملی یادگیری عمیق با Keras و TensorFlow. صفحهٔ فرود دوره (کارت‌های flat-paper) در ریشهٔ مخزن است و محتوای جلسه‌ها با VitePress ساخته می‌شود؛ `course.json` شامل درس آماده‌سازی محیط (`kind: "setup"`)، ۱۵ جلسه و کارت کدهای دوره (`kind: "guide"`) است.

## محیط‌های اجرا

- **محیط اصلی (`DL`):** برای جلسه‌های ۱ تا ۱۴؛ Keras 3 و Backendهای TensorFlow، PyTorch و JAX با `docs/public/code/requirements.txt`.
- **محیط Hugging Face (`DL-HF`):** برای جلسهٔ ۱۵؛ PyTorch و کتابخانه‌های Hugging Face با `docs/public/code/requirements-hf.txt` و محیط مجازی جداگانهٔ `.venv-hf`.

دستورهای ساخت هر دو محیط و ثبت هسته‌های Jupyter در [کدهای دوره](docs/code/README.md) و [آماده‌سازی محیط](docs/lessons/html/environment-setup.html) آمده است.

## اجرا

از ریشهٔ مخزن:

```bash
npm run check:html
npm run check:code
npm run build
```

برای پیش‌نمایش کامل Workspace، از ریشهٔ Workspace:

```bash
python3 workspace-tools/serve.py
```

سپس `http://127.0.0.1:8000/courses/deep-learning/`.

`index.html` را با `file://` باز نکنید؛ `course.json` با `fetch` خوانده می‌شود و به سرور نیاز دارد.
