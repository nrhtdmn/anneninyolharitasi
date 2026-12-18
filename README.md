# Annenin Yol Haritası — Blog

5 çocuklu bir annenin seyahat blogu. GitHub Pages üzerinde **ücretsiz** yayınlanır.
Yazıları ve fotoğrafları **kod bilmeden**, bir yönetim panelinden ekleyebilirsin.

---

## Blogda neler var?

| Özellik | Açıklama |
|---|---|
| 🏠 Ana sayfa | Büyük fotoğraf, son yazı, kategoriler, YouTube ve Instagram bölümü |
| 📝 Blog | Sayfalı yazı listesi, kategori sayfaları |
| 🗺️ Rotalar | Gezilen yerlerin işaretlendiği etkileşimli harita |
| 📸 Fotoğraf galerisi | Her yazıda galeri; tıklayınca büyür, telefonda kaydırarak geçilir |
| ⚡ Otomatik fotoğraf küçültme | Telefondan çekilen 5–10 MB'lık fotoğraflar otomatik küçültülür ve WebP'ye çevrilir |
| 🎬 YouTube | Her yazıya video eklenebilir (tıklanınca yüklenir, sayfa hızlı açılır) |
| 🔎 Arama | Tüm yazılarda anında arama |
| 🌙 Koyu tema | Otomatik ya da düğmeyle |
| 📱 Mobil uyumlu | Telefon, tablet, bilgisayar |
| 🔗 Paylaşım | WhatsApp, Facebook, X, bağlantı kopyala |
| 🔍 SEO | Google için başlık/açıklama, site haritası, paylaşım görselleri, RSS |
| 💬 Yorumlar | İsteğe bağlı (giscus) |
| 📄 Sayfalar | Hakkımızda, İş Birliği, İletişim, Gizlilik, 404 |
| ✏️ Taslak | "Taslak" işaretli yazılar yayında görünmez |

---

## 1. Yayınlama (bir kere yapılır, ~15 dakika)

### Adım 1: GitHub hesabı
https://github.com/signup adresinden ücretsiz hesap aç. Kullanıcı adın blog adresinde görünecek:
`https://KULLANICIADI.github.io/annenin-yol-haritasi/`

> İpucu: Adresin kısa olsun istersen depo adını `KULLANICIADI.github.io` koy; adres `https://KULLANICIADI.github.io/` olur.

### Adım 2: Dosyaları GitHub'a yükle (GitHub Desktop ile, en kolayı)
1. https://desktop.github.com adresinden **GitHub Desktop**'ı indir, GitHub hesabınla giriş yap.
2. **File → Add local repository** → bu `blog` klasörünü seç → "create a repository" bağlantısına tıkla → **Create repository**.
   - Name: `annenin-yol-haritasi`
3. Sağ üstteki **Publish repository**'ye bas. **"Keep this code private" kutusunun işaretini kaldır.** (Ücretsiz GitHub Pages için depo herkese açık olmalı.)

> `node_modules` ve `_site` klasörleri otomatik olarak yüklenmez (`.gitignore` sayesinde). Bu doğru davranıştır.

### Adım 3: GitHub Pages'i aç
1. GitHub'da depona git → **Settings → Pages**.
2. **Source** kısmında **GitHub Actions**'ı seç.
3. **Actions** sekmesine geç: "Siteyi yayınla" işi 1–2 dakikada yeşil tik olur.
4. Blogun yayında: `https://KULLANICIADI.github.io/annenin-yol-haritasi/`

Bundan sonra her değişiklikte site **kendiliğinden** güncellenir.

---

## 2. Yazı ve fotoğraf ekleme (yönetim paneli: Pages CMS)

1. https://app.pagescms.org adresine git → **Sign in with GitHub**.
2. Pages CMS'in deponla çalışmasına izin ver (sadece bu depoyu seçebilirsin).
3. `annenin-yol-haritasi` deposunu seç. Sol menüde şunlar çıkar:
   - **Yazılar:** Yeni yazı ekle, düzenle, sil
   - **Site Ayarları:** E-posta, YouTube adresi, ana sayfa fotoğrafı vb.
   - **Sayfa — Hakkımızda / İş Birliği**
4. **Yazılar → Add an entry** ile yeni yazı aç:
   - **Başlık, Tarih, Kategori**
   - **Konum** ve **Harita koordinatı** (koordinat için Google Haritalar'da yere sağ tıkla, çıkan sayıları kopyala)
   - **Kapak fotoğrafı** ve **Fotoğraf galerisi:** "Upload" ile telefonundan/bilgisayarından yükle
   - **YouTube video kimliği:** `youtube.com/watch?v=ABC123xyz` → `ABC123xyz`
   - **Yazı:** Word gibi bir editörde yaz, istersen yazının içine de fotoğraf ekle
5. **Save** → 1–2 dakika sonra sitede.

> **Telefondan da çalışır.** Pages CMS'i telefon tarayıcısında açıp yolda yazı ve fotoğraf ekleyebilirsin.

### İlk yapılacaklar
- [ ] **Site Ayarları → İletişim e-postası** alanını doldur (İletişim sayfası otomatik güncellenir)
- [ ] **Site Ayarları → Ana sayfa büyük fotoğrafı:** Kendi aile fotoğrafını yükle
- [ ] **Hakkımızda** sayfasını kendi hikâyenle güncelle, "Düzenleme notu" kutusunu sil
- [ ] YouTube kanal adresin farklıysa **Site Ayarları → YouTube**'u düzelt
- [ ] **ÖRNEK YAZI: Kapadokya** taslağını incele, sonra sil (taslak olduğu için yayında görünmüyor)
- [ ] `src/images/ornek/` klasöründeki çizimler örnek amaçlıdır; kendi fotoğraflarınla değiştir

---

## 3. Fotoğraf ipuçları

- Fotoğrafları küçültmene gerek yok, site otomatik küçültür. Yine de **20 MB'tan küçük** tutmak yüklemeyi hızlandırır.
- Kapak fotoğrafı **yatay** olsun (16:10 ya da 3:2).
- **Çocuk güvenliği:** Okul logosu, ev numarası, araç plakası, otel oda numarası görünen fotoğrafları yükleme. Telefondaki konum bilgisi (EXIF) site tarafından oluşturulan küçük kopyalarda silinir, ama **orijinal dosya da depoda durur**. Bu yüzden telefonunun kamera ayarlarından "konumu kaydet" özelliğini kapatman en güvenlisi.

---

## 4. İsteğe bağlı eklentiler

### Yorumları açmak (giscus, ücretsiz)
1. Depoda **Settings → General → Features → Discussions**'ı aç.
2. https://github.com/apps/giscus adresinden uygulamayı depona kur.
3. https://giscus.app/tr sayfasında depo adını yaz; sayfa sana `repo-id`, `category` ve `category-id` değerlerini verir.
4. Bu değerleri Pages CMS → **Site Ayarları → Yorumlar** alanına yaz. Yorumlar tüm yazılarda görünür.

### Kendi alan adın (ör. anneninyolharitasi.com)
Alan adını bir firmadan aldıktan sonra **Settings → Pages → Custom domain** kısmına yaz ve firmanın DNS ayarlarına GitHub'ın verdiği kayıtları ekle.

### Google'da görünmek
https://search.google.com/search-console adresine siteni ekle, site haritası olarak `sitemap.xml` adresini gönder.

---

## 5. Bilgisayarda önizleme (isteğe bağlı, teknik)

[Node.js](https://nodejs.org) kuruluysa bu klasörde:

```powershell
npm install
```

```powershell
npm start
```

Tarayıcıda http://localhost:8080 açılır. Önizlemede **taslaklar da görünür** (sarı "Taslak" etiketiyle).

## Klasör yapısı

```
src/
  posts/            ← yazılar (her yazı bir .md dosyası)
  images/yuklemeler ← panelden yüklenen fotoğraflar
  images/marka/     ← logo, ikonlar, paylaşım görseli
  _data/site.json   ← site ayarları
  hakkimizda.md, is-birligi.md, iletisim.njk, gizlilik.md
  _includes/        ← tasarım şablonları
  assets/           ← CSS ve JavaScript
.pages.yml          ← yönetim paneli ayarları
.github/workflows/  ← otomatik yayınlama
```
