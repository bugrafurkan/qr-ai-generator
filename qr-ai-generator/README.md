# QR AI Generator

Bu proje, standart QR kodları üretmenize ve Hugging Face ControlNet modelleri ile AI destekli QR kod varyasyonları oluşturmanıza yardımcı olan bir Expo web uygulamasıdır. Yerel inference tercih eden kullanıcılar için ControlNet model deposunu indirmeyi kolaylaştıran yardımcı scriptler içerir.

## Özellikler

- Standart QR kod üretimi
- Hugging Face Inference API veya yerel ControlNet sunucusu ile AI QR kod üretimi
- AI çıktısını indirme desteği

## Gereksinimler

- Node.js 18+
- npm veya yarn
- (Opsiyonel) Hugging Face Inference API anahtarı
- (Opsiyonel) Yerel ControlNet sunucusu için Python 3.10+, CUDA destekli bir GPU önerilir
- (Opsiyonel) Yerel sunucu ve model indirme script'i için `server/requirements.txt` içindeki Python bağımlılıkları

## Kurulum

```bash
npm install
```

## Çalıştırma

```bash
npm run web
```

Uygulama varsayılan olarak [http://localhost:19006](http://localhost:19006) adresinden erişilebilir.

## AI Servisini Yapılandırma

Uygulama iki farklı yöntem ile AI destekli QR üretimini destekler:

1. **Hugging Face Inference API** (varsayılan)
2. **Yerel ControlNet sunucusu** (model deposunu indirip çalıştırma)

`.env` veya `app.config.js` üzerinden aşağıdaki ortam değişkenlerini tanımlayabilirsiniz:

```bash
EXPO_PUBLIC_HF_API_KEY=hf_your_token
EXPO_PUBLIC_HF_MODEL_ID=monster-labs/control_v1p_sd15_qrcode_monster
EXPO_PUBLIC_LOCAL_CONTROLNET_URL=http://localhost:8000
```

- `EXPO_PUBLIC_HF_API_KEY`: Hugging Face panelinden aldığınız Inference API anahtarı.
- `EXPO_PUBLIC_HF_MODEL_ID`: Kullanmak istediğiniz ControlNet model deposu. Varsayılan değer Monster Labs'in QR Code Monster v2 modeli olup, lisans/onay gerektiren depolar için Hugging Face hesabınızdan erişim izni aldığınızdan emin olun.
- `EXPO_PUBLIC_LOCAL_CONTROLNET_URL`: Yerel sunucuyu çalıştırdığınız adres. Bu değer tanımlanmışsa uygulama otomatik olarak yerel sunucuya istek gönderir, aksi halde Hugging Face Inference API kullanılır.

> ℹ️  Hugging Face Inference API 404 döndürüyorsa, genellikle model deposuna erişim yetkisi verilmemiş demektir. Hugging Face üzerinde modeli açıp kullanım koşullarını kabul ettiğinizden ve token'ınızın ilgili depoya erişebildiğinden emin olun.

Yerel ControlNet sunucusunu kurma adımları ve model indirme scriptinin kullanımı için [`docs/controlnet-setup.md`](docs/controlnet-setup.md) dosyasına göz atabilirsiniz. Dokümandaki Python ortamı, ihtiyaç duyulan tüm paketleri yüklemek için `pip install -r server/requirements.txt` komutunu kullanır.

## Lisans

Bu proje MIT lisansı ile lisanslanmıştır.
