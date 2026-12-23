# Speak at Your Pace

12. sınıf Eşit Ağırlık öğrencileri için kendi hızında İngilizce konuşma pratiği.

Mikrofon, kayıt, hesap ve sunucu içermeyen statik bir İngilizce konuşma pratiği uygulaması. Seslendirme, uygulamaya gömülü Piper TTS motoruyla öğrencinin cihazında yapılır.

## Çalıştırma

Uygulama bir HTTP adresinden açılmalıdır. `index.html` dosyasına çift tıklanırsa sorular çalışır, ses motoru çalışmaz.

**Bilgisayarda:** proje klasöründe aşağıdaki komutlardan birini çalıştırıp yazan adresi açın.

```
python -m http.server 8000
```

```
npx serve
```

`python` komutu için adres `http://localhost:8000` olur.

**İnternette:** site GitHub Pages üzerinde https://speak-at-your-pace.github.io/ adresinde yayımlanır. `main` dalına gönderilen değişiklik birkaç dakika içinde siteye yansır; derleme adımı yoktur. Site adresi değişirse `index.html` başındaki adresleri de değiştirin.

Ses modelinin cihazda kalıcı saklanması için adres `https://` ya da `localhost` olmalıdır. `http://192.168...` gibi yerel ağ adreslerinde ses çalışır, ancak model her açılışta yeniden yüklenir.

## Ses modeli

İlk hazırlıkta yaklaşık 93 MB yüklenir: 63 MB ses modeli (`models/`) ve 30 MB motor dosyası (`wasm/`). İkisi de sitenin kendisinden iner, tarayıcının OPFS alanında saklanır ve sonraki açılışlarda yeniden indirilmez.

`models/` klasöründe iki dosya bulunmalıdır. Kaynakları:

- [en_US-hfc_female-medium.onnx](https://huggingface.co/diffusionstudio/piper-voices/resolve/840e38a7e26d813bd6221b78cfbaefa3585b3f71/en/en_US/hfc_female/medium/en_US-hfc_female-medium.onnx)
- [en_US-hfc_female-medium.onnx.json](https://huggingface.co/diffusionstudio/piper-voices/resolve/840e38a7e26d813bd6221b78cfbaefa3585b3f71/en/en_US/hfc_female/medium/en_US-hfc_female-medium.onnx.json)

GitHub'ın web arayüzü 25 MB üzerindeki dosyaları kabul etmez; modeli eklemek için `git push` kullanın.

## Gizlilik

Öğrenci kodu, işaretler ve ilerleme yalnızca öğrencinin tarayıcısında (`localStorage`) durur ve hiçbir yere gönderilmez. `index.html` içindeki `Content-Security-Policy` satırı, sayfanın kendi sitesi dışında bir yere bağlanmasını ve form göndermesini tarayıcı düzeyinde engeller. Modeli başka bir adresten yüklemek için hem bu satır hem `tts-service.js` içindeki `fallbackStrategy` değiştirilmelidir.

### Hazır ses dosyası kullanma

Bir soruya veya cevaba `audioSrc` eklenirse motor yerine o dosya çalınır:

```js
{ id: "t01_q01", q: "...", audioSrc: "./audio/t01_q01.wav",
  answers: [{ text: "...", audioSrc: "./audio/t01_q01_a1.wav" }, "..."] }
```

## Dosyalar

| Dosya | Görev |
| --- | --- |
| `index.html`, `styles.css`, `images/` | Arayüz, logo ve bağlantı önizleme görseli |
| `404.html`, `.nojekyll` | Bulunamayan sayfa ve GitHub Pages ayarı |
| `app.js` | S-kodu oturumu, soru akışı, öz değerlendirme, kayıt |
| `tts-service.js` | Ses motoru ayarları, oynatma, hız, önbellek |
| `tts-worker.mjs` | Sentezleme (Web Worker) ve OPFS kaydı |
| `wasm/` | Gömülü Piper ve ONNX Runtime dosyaları |
| `models/` | Ses modeli |
| `data/` | Soru dosyaları; yeni dosya eklendiğinde konu kendiliğinden açılır |

## Kayıtlar

`localStorage` anahtarları: `speaking_app_active_user`, `speaking_app_progress`, `speaking_app_rate`. Tarayıcı verileri temizlenirse ilerleme ve ses modeli silinir. Safari, yedi gün hiç açılmayan sitelerin verisini kendiliğinden silebilir.

## Lisanslar

- `@realtimex/piper-tts-web` 1.1.1, `onnxruntime-web` 1.22.0 ve `@diffusionstudio/piper-wasm` 1.0.0: MIT. Kütüphanede yapılan küçük değişiklikler `wasm/piper-tts-web.mjs` dosyasının başında yazılıdır.
- `piper_phonemize` dosyaları eSpeak NG verisi içerir: GPL-3.0.
- `en_US-hfc_female-medium` sesi Hi-Fi-CAPTAIN veri kümesiyle eğitilmiştir: CC BY-NC-SA 4.0, yani **ticari kullanıma uygun değildir**. Ticari kullanım için `tts-service.js` içindeki `voice` ayarından başka bir ses seçin.
