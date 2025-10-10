# ControlNet QR Code Monster v2 Kurulumu

Bu doküman, `monster-labs/control_v1p_sd15_qrcode_monster` model deposunu indirip yerel bir ControlNet sunucusu olarak çalıştırmanıza yardımcı olur. Bu sayede Hugging Face Inference API yerine kendi makinenizde inference yapabilir ve uygulamadaki `EXPO_PUBLIC_LOCAL_CONTROLNET_URL` değişkeni üzerinden bu sunucuya bağlanabilirsiniz.

> ⚠️ ControlNet modelleri oldukça büyük dosyalar içerir ve güçlü (tercihen CUDA destekli) bir GPU gerektirir. CPU üzerinde inference çok yavaş olabilir.

## 1. Depoyu İndirme

```bash
git lfs install
git clone https://huggingface.co/monster-labs/control_v1p_sd15_qrcode_monster
```

Git LFS kurulu değilse `brew install git-lfs` (macOS) veya resmi [kurulum rehberini](https://git-lfs.com/) kullanabilirsiniz.

Alternatif olarak depoyu manuel klonlamak yerine proje içindeki yardımcı script'i çalıştırabilirsiniz. Bu yöntem Git LFS gerektirmez ve Hugging Face API üzerinden dosyaları indirir:

```bash
pip install huggingface_hub
python server/download_controlnet_model.py --local-dir ./models/controlnet-qrcode-monster
```

`--token` parametresi ile Hugging Face erişim anahtarı geçebilirsiniz; model özel değilse bu gerekli değildir. İndirme tamamlandıktan sonra `CONTROLNET_MODEL_ID` ortam değişkenini script'in yazdığı klasöre işaret edecek şekilde ayarlayın.

## 2. Python Ortamını Hazırlama

```bash
python -m venv .venv
source .venv/bin/activate  # Windows için .venv\Scripts\activate
pip install --upgrade pip
```

## 3. Bağımlılıkları Yükleme

Proje, örnek ControlNet sunucusu ve model indirme script'i için gerekli paketleri
`server/requirements.txt` dosyasında listeler. Hızlı kurulum için şu komutu
kullanabilirsiniz:

```bash
pip install -r server/requirements.txt
```

> ℹ️  CUDA destekli bir GPU kullanıyorsanız PyTorch'un uygun tekerini otomatik
> olarak indirecektir. CPU ortamlarında yükleme daha uzun sürebilir; gerekirse
> [resmi PyTorch kurulum rehberi](https://pytorch.org/get-started/locally/)ndeki
> komutları tercih edebilirsiniz.

Alternatif olarak paketleri tek tek yüklemek isterseniz, `requirements.txt`
dosyasındaki girdileri sırayla kurabilirsiniz. Özellikle PyTorch için işletim
sisteminiz ve CUDA sürümünüzle uyumlu tekeri seçmeye dikkat edin.

## 4. Yerel Sunucuyu Çalıştırma

Projede `server/local_controlnet_server.py` adlı örnek bir FastAPI sunucusu bulunmaktadır. Bu dosya, Hugging Face deposundan modeli yükler ve `/generate` endpoint'i üzerinden base64 formatında QR görseli alıp AI görseli döner.

Script'i çalıştırmadan önce depo klasörünüz ve proje aynı makinede olmalıdır. Varsayılan olarak script `monster-labs/control_v1p_sd15_qrcode_monster` deposunu Hugging Face üzerinden çeker; eğer depoyu yerel olarak indirdiyseniz, `CONTROLNET_MODEL_ID` ortam değişkeni ile yerel yolunuzu da belirtebilirsiniz.

```bash
# Proje klasöründen
export CONTROLNET_MODEL_ID=./control_v1p_sd15_qrcode_monster
uvicorn server.local_controlnet_server:app --host 0.0.0.0 --port 8000
```

Sunucu ilk açılışta modeli belleğe yükler. Yükleme tamamlandıktan sonra `http://localhost:8000/docs` adresinden Swagger arayüzüne erişip test isteği atabilirsiniz.

## 5. Expo Uygulamasını Sunucuya Bağlama

Expo projesinde `.env` dosyanıza aşağıdaki satırı ekleyin:

```bash
EXPO_PUBLIC_LOCAL_CONTROLNET_URL=http://localhost:8000
```

Ardından Expo uygulamasını yeniden başlatın. `EXPO_PUBLIC_LOCAL_CONTROLNET_URL` tanımlandığında `src/utils/aiService.js` içerisindeki servis yerel sunucuya istek gönderir. Yanıt olarak gelen base64 görsel, uygulama içerisinde blob'a dönüştürülerek kullanılacaktır.

## Sorun Giderme

- **Hugging Face Inference API 404 hatası alıyorum:** Model deposuna erişmek için Hugging Face hesabınızla kullanım koşullarını kabul ettiğinizden emin olun. Expo tarafında `EXPO_PUBLIC_HF_MODEL_ID` değerini erişim izniniz olan bir depoyla güncelleyebilir veya yerel sunucuyu kullanmak için `EXPO_PUBLIC_LOCAL_CONTROLNET_URL` tanımlayabilirsiniz.
- **Model yüklenirken bellek hatası alıyorum:** Modeli CPU'da çalıştırıyorsanız `torch_dtype=torch.float32` kullanılır; GPU tarafında belleğiniz yetmiyorsa `pipe.enable_model_cpu_offload()` fonksiyonunu aktif tutun ve daha düşük çözünürlük/step değerleri deneyin.
- **Yanıtta `image_base64` alanı yok:** Yerel sunucunun `image_base64` alanını döndürdüğünden emin olun. Örnek server script'i bu alanı otomatik üretir.
- **İlk istek çok uzun sürüyor:** Modeller ilk çağrıda indirildiği için bekleme süresi uzayabilir. İndirme tamamlandıktan sonra sonraki istekler daha hızlı yanıt verir.

Bu adımları tamamladığınızda, Hugging Face Inference API'ye ihtiyaç duymadan yerel ControlNet sunucunuzu kullanabilirsiniz.
