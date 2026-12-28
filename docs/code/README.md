# کدهای دورهٔ یادگیری عمیق

این پوشه شامل نوت‌بوک‌های اجرایی جلسات دورهٔ «یادگیری عمیق» است. هر فایل به جلسهٔ متناظر خودش در محتوای دوره ارجاع داده شده و نام فایل با شناسهٔ همان جلسه یکی است.

> [!NOTE]
> نوت‌بوک‌ها همراه با خروجی اجراشدهٔ سلول‌ها (متن، جدول و نمودار) ارائه می‌شوند تا نتایج را بدون اجرای دوباره ببینید؛ برای تمرین می‌توانید سلول‌ها را دوباره اجرا کنید.

## محیط اجرا و وابستگی‌ها

### روش پیشنهادی: Astral uv

1. **نصب uv:** uv را طبق راهنمای نصب رسمی نصب کنید: [docs.astral.sh/uv/getting-started/installation](https://docs.astral.sh/uv/getting-started/installation/). برای اطمینان از نصب، `uv --version` را اجرا کنید.
2. **ساخت محیط مجازی و نصب وابستگی‌ها:** وارد پوشهٔ کد شوید و وابستگی‌های دوره را نصب کنید:

   ```bash
   cd docs/public/code
   uv venv
   uv pip install -r requirements.txt
   ```

   فایل <a href="/courses/deep-learning/code/requirements.txt" download><code>requirements.txt</code></a> کتابخانه‌های اصلی دوره یعنی `tensorflow[and-cuda]`، `keras`، `numpy`، `pandas`، `matplotlib`، `scikit-learn`، `umap-learn`، `jupyter`، `tensorboard`، `ipykernel` و کتابخانه‌های Hugging Face (`transformers`، `datasets`، `evaluate`، `accelerate`، `torch`، `torchvision`، `pillow`، `requests`) را تعریف می‌کند.
3. **نصب Jupyter در محیط پایهٔ سیستم (خارج از محیط uv):**

   ```bash
   python -m pip install jupyter
   ```

4. **معرفی هستهٔ پایتون محیط uv به Jupyter:**

   ```bash
   uv run python -m ipykernel install --user --name DL --display-name "DL"
   ```

5. **اجرای Jupyter از داخل پوشهٔ کد و انتخاب هسته:**

   ```bash
   cd docs/public/code
   jupyter lab
   ```

   سپس در نوت‌بوک از منوی Kernel → Change Kernel هستهٔ **DL** را انتخاب کنید.

### روش جایگزین: pip

کتابخانه‌های موردنیاز کل دوره در `docs/public/code/requirements.txt` ثبت شده‌اند:

```bash
pip install -r docs/public/code/requirements.txt
```

### راهنمای آماده‌سازی محیط GPU

نصب گام‌به‌گام WSL، uv، CUDA و Backendهای TensorFlow، PyTorch و JAX در درس [آماده‌سازی محیط محلی با پشتیبانی GPU](../lessons/environment-setup.html) آمده است.

## داده‌ها و منابع بیرونی

بخشی از جلسه‌ها از دادهٔ محلی یا دانلودشونده استفاده می‌کنند؛ این فایل‌ها همراه نوت‌بوک‌ها در مخزن قرار ندارند و باید کنار نوت‌بوک (در پوشهٔ `docs/public/code/`) قرار بگیرند:

- **جلسهٔ ۱۰ (انتقال یادگیری):** پوشهٔ `data/` شامل زیرپوشه‌های `train/men`، `train/women`، `valid/men`، `valid/women`، `test/men` و `test/women` با تصاویر JPG/PNG/GIF؛ همچنین پوشهٔ `images/` برای تصاویر آزمایشی بخش Deployment.
- **جلسهٔ ۱۱ (سری زمانی):** فایل `data/jena_climate_2009_2016.csv` (دادهٔ اقلیم Jena).
- **جلسهٔ ۱۳ (تحلیل احساسات IMDB):** پوشهٔ `data/aclImdb/` با زیرپوشه‌های `train/pos`، `train/neg`، `test/pos` و `test/neg`، و فایل جای‌گذاری `data/glove.6B.50d.txt`.
- **مجموعه‌داده‌های Keras:** جلسه‌های ۱ تا ۹ از مجموعه‌داده‌های آمادهٔ Keras (`imdb`، `reuters`، `california_housing`، `fashion_mnist` و `mnist`) استفاده می‌کنند که در اولین اجرا به‌صورت خودکار در پوشهٔ `~/.keras/datasets` دانلود می‌شوند؛ بنابراین اولین اجرا به اینترنت نیاز دارد.
- **جلسهٔ ۱۵ (Hugging Face):** مدل‌ها و مجموعه‌داده‌ها در اولین اجرا از Hugging Face Hub دانلود و ذخیره می‌شوند و اجرای مجدد از حافظهٔ نهان استفاده می‌کند.

نکته: چند نوت‌بوک در پایان دوره فایل‌هایی مانند `model_chk.keras`، `model_functional.keras`، `train_log.csv` یا خروجی UMAP می‌سازند؛ این خروجی‌ها محلی هستند و در مخزن قرار نمی‌گیرند.

## نحوهٔ اجرا

- با روش uv، بعد از ساخت محیط و ثبت هستهٔ `DL`، Jupyter را از داخل `docs/public/code` اجرا کنید و در هر نوت‌بوک هستهٔ `DL` را انتخاب کنید.
- نوت‌بوک‌ها (`.ipynb`) را می‌توانید در Google Colab با **File > Upload notebook** هم باز کنید؛ در این حالت پوشه‌های `data/` و `images/` باید کنار نوت‌بوک باشند. نوت‌بوک‌ها مسیر داده را نسبت به محل خودشان پیدا می‌کنند.
- خروجی‌های ذخیره‌شده در نوت‌بوک‌ها برای دیدن نتایج کافی‌اند؛ برای تمرین می‌توانید سلول‌ها را دوباره اجرا کنید.

## نقشهٔ کد جلسه‌ها

| جلسه | فایل | موضوع |
|:-:|---|---|
| ۱ | <CodeLink file="01-binary-classification-synthetic.ipynb" /> | طبقه‌بندی دودویی با دادهٔ مصنوعی |
| ۲ | <CodeLink file="02-binary-classification-imdb.ipynb" /> | طبقه‌بندی احساسات IMDB با MLP |
| ۳ | <CodeLink file="03-multiclass-classification-synthetic.ipynb" /> | طبقه‌بندی چنددسته‌ای با دادهٔ مصنوعی |
| ۴ | <CodeLink file="04-multiclass-classification-reuters.ipynb" /> | طبقه‌بندی ۴۶ دستهٔ Reuters با MLP |
| ۵ | <CodeLink file="05-regression-synthetic.ipynb" /> | رگرسیون با دادهٔ مصنوعی در Keras |
| ۶ | <CodeLink file="06-regression-california-housing.ipynb" /> | رگرسیون قیمت مسکن کالیفرنیا |
| ۷ | <CodeLink file="07-regression-california-callbacks.ipynb" /> | کالیفرنیا: Callbackها و ادامهٔ آموزش |
| ۸ | <CodeLink file="08-regression-california-functional.ipynb" /> | کالیفرنیا: API تابعی و چندورودی/چندخروجی |
| ۹ | <CodeLink file="09-mlp-cnn-regularization.ipynb" /> | MLP و CNN روی Fashion-MNIST با منظم‌سازی |
| ۱۰ | <CodeLink file="10-transfer-learning-men-women.ipynb" /> | انتقال یادگیری: طبقه‌بندی زن و مرد با MobileNetV3 |
| ۱۱ | <CodeLink file="11-timeseries-regression.ipynb" /> | رگرسیون سری زمانی با داده‌های اقلیم Jena |
| ۱۲ | <CodeLink file="12-text-preprocessing.ipynb" /> | پیش‌پردازش متن با TextVectorization |
| ۱۳ | <CodeLink file="13-imdb-sentiment-analysis.ipynb" /> | تحلیل احساسات IMDB: دو مدل TF-IDF و GloVe+GRU |
| ۱۴ | <CodeLink file="14-autoencoder-visualization.ipynb" /> | اتوانکودر حذف نویز و مصورسازی UMAP |
| ۱۵ | <CodeLink file="15-huggingface-transformers.ipynb" /> | آموزش عملی Hugging Face Transformers |

## یادآوری

کدها و داده‌های این پوشه آموزشی‌اند؛ خروجی آن‌ها نباید مبنای تصمیم‌گیری واقعی باشد.
