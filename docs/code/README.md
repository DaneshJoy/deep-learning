# کدهای دورهٔ یادگیری عمیق

این پوشه شامل نوت‌بوک‌های اجرایی جلسات دورهٔ «یادگیری عمیق» است. هر فایل به جلسهٔ متناظر خودش در محتوای دوره ارجاع داده شده و نام فایل با شناسهٔ همان جلسه یکی است.

> [!NOTE]
> نوت‌بوک‌ها همراه با خروجی اجراشدهٔ سلول‌ها (متن، جدول و نمودار) ارائه می‌شوند تا نتایج را بدون اجرای دوباره ببینید؛ برای تمرین می‌توانید سلول‌ها را دوباره اجرا کنید.

## محیط اجرا و وابستگی‌ها

این دوره دو محیط مجازی جداگانه دارد:

- **محیط اصلی (`DL`):** برای جلسه‌های ۱ تا ۱۴؛ Keras 3 همراه با Backendهای TensorFlow، PyTorch و JAX.
- **محیط Hugging Face (`DL-HF`):** برای جلسهٔ ۱۵؛ PyTorch به‌همراه `transformers`، `datasets`، `evaluate` و `accelerate`، بدون نیاز به TensorFlow/Keras.

### محیط اصلی: Keras و Backendها (جلسه‌های ۱ تا ۱۴)

#### روش پیشنهادی: Astral uv

1. **نصب uv:** uv را طبق راهنمای نصب رسمی نصب کنید: [docs.astral.sh/uv/getting-started/installation](https://docs.astral.sh/uv/getting-started/installation/). برای اطمینان از نصب، `uv --version` را اجرا کنید.
2. **ساخت محیط مجازی و نصب وابستگی‌ها:** وارد پوشهٔ کد شوید و وابستگی‌های محیط اصلی را نصب کنید:

   ```bash
   cd docs/public/code
   uv venv
   uv pip install -r requirements.txt
   ```

   فایل <a href="/courses/deep-learning/code/requirements.txt" download><code>requirements.txt</code></a> کتابخانه‌های اصلی دوره یعنی `tensorflow[and-cuda]`، `keras`، `numpy`، `pandas`، `matplotlib`، `scikit-learn`، `umap-learn`، `jupyter`، `tensorboard`، `ipykernel`، `torch` و `torchvision` را تعریف می‌کند. کتابخانه‌های Hugging Face در فایل جداگانهٔ `requirements-hf.txt` قرار دارند.
3. **ثبت هستهٔ Jupyter محیط uv:** بسته‌های `jupyter` و `ipykernel` در همان مرحلهٔ نصب وابستگی‌ها در محیط uv نصب شده‌اند؛ هستهٔ پایتون محیط را به Jupyter معرفی کنید:

   ```bash
   uv run python -m ipykernel install --user --name DL --display-name "DL"
   ```

4. **اجرای Jupyter از داخل پوشهٔ کد و انتخاب هسته:**

   ```bash
   cd docs/public/code
   uv run jupyter-lab --no-browser
   ```

   در WSL از `--no-browser` استفاده کنید و نوت‌بوک را با Ctrl+Click روی لینک نمایش‌داده‌شده یا کپی‌پیست آن در مرورگر باز کنید. سپس در نوت‌بوک‌های ۱ تا ۱۴ از منوی Kernel → Change Kernel هستهٔ **DL** را انتخاب کنید.

### محیط جداگانه: Hugging Face و Transformers (جلسهٔ ۱۵)

جلسهٔ ۱۵ از PyTorch و کتابخانه‌های Hugging Face استفاده می‌کند و به TensorFlow/Keras یا Backendهای آن نیاز ندارد. برای جلوگیری از تداخل نسخه‌ها، این محیط را جدا از محیط اصلی بسازید:

```bash
cd docs/public/code
uv venv .venv-hf
uv pip install --python .venv-hf/bin/python -r requirements-hf.txt
```

فایل <a href="/courses/deep-learning/code/requirements-hf.txt" download><code>requirements-hf.txt</code></a> شامل `torch`، `torchvision`، `transformers`، `datasets`، `evaluate`، `accelerate`، `scikit-learn`، `pillow`، `requests`، `jupyter` و `ipykernel` است. اگر به چرخهٔ CUDA مشخصی از PyTorch نیاز دارید، پیش از نصب فایل بالا دستور زیر را اجرا کنید:

```bash
uv pip install --python .venv-hf/bin/python torch torchvision --index-url https://download.pytorch.org/whl/cu129
```

سپس هستهٔ جداگانهٔ Jupyter را برای این محیط ثبت کنید:

```bash
.venv-hf/bin/python -m ipykernel install --user --name DL-HF --display-name "DL-HF"
```

برای بررسی نصب:

```bash
.venv-hf/bin/python -c "import torch, transformers, datasets; print(torch.__version__, torch.cuda.is_available(), transformers.__version__)"
```

در نوت‌بوک ۱۵ هستهٔ **DL-HF** را انتخاب کنید و Jupyter را طبق بخش محیط اصلی اجرا کنید.

### روش جایگزین: pip

در صورت استفاده از pip، هر فایل وابستگی را در همان محیط مجازی مربوط به خودش نصب کنید:

```bash
# محیط اصلی (جلسه‌های ۱ تا ۱۴)
python -m venv .venv
.venv/bin/python -m pip install -r docs/public/code/requirements.txt
.venv/bin/python -m ipykernel install --user --name DL --display-name "DL"

# محیط Hugging Face (جلسهٔ ۱۵)
python -m venv .venv-hf
.venv-hf/bin/python -m pip install -r docs/public/code/requirements-hf.txt
.venv-hf/bin/python -m ipykernel install --user --name DL-HF --display-name "DL-HF"
```

### راهنمای آماده‌سازی محیط GPU

نصب گام‌به‌گام WSL، uv، CUDA، Keras و Backendهای TensorFlow، PyTorch و JAX و همچنین ساخت محیط جداگانهٔ Hugging Face در درس [آماده‌سازی محیط محلی با پشتیبانی GPU](../lessons/environment-setup.html) آمده است.

## داده‌ها و منابع بیرونی

بخشی از جلسه‌ها از دادهٔ محلی یا دانلودشونده استفاده می‌کنند؛ این فایل‌ها همراه نوت‌بوک‌ها در مخزن قرار ندارند و باید کنار نوت‌بوک (در پوشهٔ `docs/public/code/`) قرار بگیرند:

- **جلسهٔ ۱۰ (انتقال یادگیری):** پوشهٔ `data/` شامل زیرپوشه‌های `train/men`، `train/women`، `valid/men`، `valid/women`، `test/men` و `test/women` با تصاویر JPG/PNG/GIF؛ همچنین پوشهٔ `images/` برای تصاویر آزمایشی بخش Deployment.
- **جلسهٔ ۱۱ (سری زمانی):** فایل `data/jena_climate_2009_2016.csv` (دادهٔ اقلیم Jena).
- **جلسهٔ ۱۳ (تحلیل احساسات IMDB):** پوشهٔ `data/aclImdb/` با زیرپوشه‌های `train/pos`، `train/neg`، `test/pos` و `test/neg`، و فایل جای‌گذاری `data/glove.6B.50d.txt`.
- **مجموعه‌داده‌های Keras:** جلسه‌های ۱ تا ۹ از مجموعه‌داده‌های آمادهٔ Keras (`imdb`، `reuters`، `california_housing`، `fashion_mnist` و `mnist`) استفاده می‌کنند که در اولین اجرا به‌صورت خودکار در پوشهٔ `~/.keras/datasets` دانلود می‌شوند؛ بنابراین اولین اجرا به اینترنت نیاز دارد.
- **جلسهٔ ۱۵ (Hugging Face):** این جلسه را با محیط جداگانه و هستهٔ `DL-HF` اجرا کنید؛ مدل‌ها و مجموعه‌داده‌ها در اولین اجرا از Hugging Face Hub دانلود و ذخیره می‌شوند و اجرای مجدد از حافظهٔ نهان استفاده می‌کند.

نکته: چند نوت‌بوک در پایان دوره فایل‌هایی مانند `model_chk.keras`، `model_functional.keras`، `train_log.csv` یا خروجی UMAP می‌سازند؛ این خروجی‌ها محلی هستند و در مخزن قرار نمی‌گیرند.

## نحوهٔ اجرا

- با روش uv، بعد از ساخت محیط اصلی و ثبت هستهٔ `DL` و ساخت محیط جداگانهٔ Hugging Face و ثبت هستهٔ `DL-HF`، Jupyter را از داخل `docs/public/code` اجرا کنید. برای جلسه‌های ۱ تا ۱۴ هستهٔ **DL** و برای جلسهٔ ۱۵ هستهٔ **DL-HF** را انتخاب کنید.
- نوت‌بوک‌ها (`.ipynb`) را می‌توانید در Google Colab با **File > Upload notebook** هم باز کنید؛ در این حالت پوشه‌های `data/` و `images/` باید کنار نوت‌بوک باشند و برای جلسهٔ ۱۵ وابستگی‌های `requirements-hf.txt` را در Colab نصب کنید. نوت‌بوک‌ها مسیر داده را نسبت به محل خودشان پیدا می‌کنند.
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
| ۱۱ | <CodeLink file="11-timeseries-regression.ipynb" /> | مدل‌های RNN برای پیش‌بینی سری زمانی Jena |
| ۱۲ | <CodeLink file="12-text-preprocessing.ipynb" /> | پیش‌پردازش متن با TextVectorization |
| ۱۳ | <CodeLink file="13-imdb-sentiment-analysis.ipynb" /> | تحلیل احساسات IMDB: دو مدل TF-IDF و GloVe+GRU |
| ۱۴ | <CodeLink file="14-autoencoder-visualization.ipynb" /> | اتوانکودر حذف نویز و مصورسازی UMAP |
| ۱۵ | <CodeLink file="15-huggingface-transformers.ipynb" /> | آموزش عملی Hugging Face Transformers (محیط DL-HF) |

## یادآوری

کدها و داده‌های این پوشه آموزشی‌اند؛ خروجی آن‌ها نباید مبنای تصمیم‌گیری واقعی باشد.
