# 💰 Cüzdanım — Harcama Takip Uygulaması

Harcamalarınızı kategoriye göre kaydedip toplamı ve dağılımı anında görebileceğiniz, **React (Vite) + Bootstrap 5** ile geliştirilmiş, verileri tarayıcının **LocalStorage**'ında saklayan tek sayfalık bir web uygulaması.

Bu proje, *"Web Geliştirme; Yapay Zeka Proje Yönergesi"* kapsamında yapay zeka (Claude) desteğiyle hazırlanmıştır.

🔗 **Canlı demo:** https://KENDI-SITE-ADINIZ.netlify.app  ← *(yayına aldıktan sonra kendi linkinizle değiştirin)*

![Uygulama ekran görüntüsü](docs/ekran-goruntusu.png)

## ✨ Özellikler

- ➕ Harcama ekleme (açıklama, tutar, tarih, kategori) ve form doğrulama
- ✏️ Harcamayı düzenleme, 🗑️ silme, tümünü temizleme
- 🏷️ Her kategori için **renkli rozet** (Market, Fatura, Ulaşım, Yemek, Eğlence, Sağlık, Diğer)
- 📊 Üstte **özet kartları**: toplam tutar, bu ayın toplamı, kategori dağılımı (yüzde çubukları)
- 🔍 Açıklamaya göre arama ve kategoriye göre filtreleme
- 💾 Veriler **LocalStorage**'da saklanır; sayfa yenilense de kaybolmaz
- 📱 Mobil uyumlu (Bootstrap grid)

| Masaüstü | Düzenleme modu | Mobil |
|---|---|---|
| ![](docs/ekran-goruntusu.png) | ![](docs/ekran-goruntusu-duzenleme.png) | ![](docs/ekran-goruntusu-mobil.png) |

## 🛠️ Kullanılan Teknolojiler

| Teknoloji | Ne için kullanıldı |
|---|---|
| [React 19](https://react.dev) | Arayüz bileşenleri, state yönetimi (`useState`, özel hook) |
| [Vite](https://vite.dev) | Proje kurulumu, geliştirme sunucusu ve derleme (`npm create vite@latest`) |
| [Bootstrap 5](https://getbootstrap.com) | Grid, kart, form, tablo, rozet (badge) ve ilerleme çubuğu stilleri |
| CSS | Başlık bandı, gölgeler ve küçük stil dokunuşları (`src/index.css`) |
| LocalStorage | Verilerin tarayıcıda kalıcı saklanması |
| Oxlint | Kod kalitesi kontrolü (`npm run lint`) |
| Netlify / GitHub Pages | Yayına alma (`netlify.toml`, `.github/workflows/deploy.yml`) |
| Claude (yapay zeka) | Planlama, bileşen üretimi, hata ayıklama, stil ve dokümantasyon |

## 🚀 Kurulum ve Çalıştırma

### Ön gereksinimler
- [Node.js](https://nodejs.org) 20 veya üzeri (npm ile birlikte gelir)
- VS Code gibi bir kod editörü (yapay zeka eklentisiyle: Claude, Copilot vb.)

### Adımlar

1. **Projeyi indirin:**
   ```bash
   git clone https://github.com/KULLANICI-ADINIZ/harcama-takip.git
   cd harcama-takip
   ```
2. **Bağımlılıkları yükleyin:**
   ```bash
   npm install
   ```
3. **Geliştirme sunucusunu başlatın:**
   ```bash
   npm run dev
   ```
   Tarayıcıda http://localhost:5173 adresini açın.
4. **Yayın için derleyin (isteğe bağlı):**
   ```bash
   npm run build     # dist/ klasörü oluşur
   npm run preview   # derlenmiş hali http://localhost:4173 adresinde dener
   ```

## 📁 Proje Yapısı

```
harcama-takip/
├── docs/                       # Ekran görüntüleri ve planlama notu
│   └── PLANLAMA.md             # Fikir, ekranlar, veri modeli, kullanılan istemler
├── public/favicon.svg
├── src/
│   ├── components/
│   │   ├── OzetKarti.jsx       # Toplam, bu ay, kategori dağılımı kartları
│   │   ├── HarcamaFormu.jsx    # Ekleme / düzenleme formu + doğrulama
│   │   ├── HarcamaTablosu.jsx  # Liste, arama, filtre, düzenle/sil
│   │   └── KategoriRozeti.jsx  # Renkli kategori rozeti
│   ├── data/
│   │   ├── kategoriler.js      # Kategori listesi + para/tarih biçimlendirme
│   │   └── ornekVeri.js        # İlk açılıştaki örnek kayıtlar
│   ├── hooks/
│   │   └── useLocalStorage.js  # State'i LocalStorage'a kaydeden özel hook
│   ├── App.jsx                 # Ana bileşen: ekle/düzenle/sil mantığı
│   ├── main.jsx                # Giriş noktası, Bootstrap CSS'i yükler
│   └── index.css
├── netlify.toml                # Netlify yayın ayarı
├── .github/workflows/deploy.yml# GitHub Pages yayın ayarı
└── vite.config.js
```

## 🤖 Yapay Zekanın Kullanıldığı Aşamalar

Geliştirme boyunca **Claude** yapay zeka asistanı kullanıldı. Üretilen her kod okunup, çalıştırılıp test edilerek projeye alındı.

| Aşama | Yapay zeka nasıl kullanıldı |
|---|---|
| **1. Teknoloji seçimi** | React, Vue ve Angular'ı karşılaştırıp yeni başlayan biri ve Netlify'da kolay yayın için React + Vite + Bootstrap 5 önerisi alındı. |
| **2. Planlama** | Fikir, ekranlar (wireframe), bileşen listesi ve veri modeli birlikte çıkarıldı → [`docs/PLANLAMA.md`](docs/PLANLAMA.md) |
| **3. Bileşen üretimi** | Form, tablo, özet kartı, kategori rozeti ve `useLocalStorage` hook'u için istemle ilk taslaklar üretildi, sonra elle düzenlendi. |
| **4. Hata ayıklama** | Lint aracının verdiği iki uyarı yapay zekaya soruldu ve çözüldü (aşağıda). Ayrıca saat dilimi kaynaklı tarih kayması fark edildi. |
| **5. Kod açıklama** | Her dosyadaki Türkçe yorum satırları, kodun ne yaptığını anlamak için yapay zekayla yazıldı. |
| **6. Stil önerisi** | Degrade başlık bandı, gölgeli kartlar, kartların banda binmesi ve mobilde tarih sütununun gizlenmesi önerildi. |
| **7. Dokümantasyon** | Bu README'nin ve planlama notunun taslağı yapay zekayla hazırlanıp düzenlendi. |
| **8. Test** | Tarayıcı otomasyonuyla ekleme, boş form hatası, filtreleme, düzenleme ve sayfa yenilemede verinin kalması denendi; ekran görüntüleri alındı. |

### Yapay zeka ile çözülen hatalar (örnekler)

1. **"Calling setState synchronously within an effect"** — Form, düzenlenecek kaydı `useEffect` içinde `setForm` ile dolduruyordu. Çözüm: `useEffect` kaldırıldı, forma `key={duzenlenen?.id}` verildi; böylece düzenlenen kayıt değişince form yeni değerlerle sıfırdan kuruluyor.
2. **"Cannot call impure function during render" (`new Date()`)** — Özet kartı her çizimde yeni tarih alıyordu. Çözüm: tarih `useState(() => new Date())` ile bir kez alınıp saklandı.
3. **Tarih kayması** — `toISOString()` UTC kullandığı için Türkiye saatiyle gece 00:00–03:00 arası "bugün" bir gün geri görünüyordu. Çözüm: yerel saate göre çalışan `bugunISO()` fonksiyonu yazıldı.

### Örnek istemler
> "useState gibi çalışan ama veriyi LocalStorage'a kaydeden bir useLocalStorage hook'u yaz. Bozuk veri olursa uygulama çökmesin."

> "Bootstrap 5 ile harcama tablosu yap; kategorilere renkli rozet ver, üstte toplam tutarı gösteren özet kartı olsun."

Tüm istemler için: [`docs/PLANLAMA.md`](docs/PLANLAMA.md#4-kullanılan-istemler-prompt--özet)

## 🌐 Yayına Alma

- **Netlify:** Repoyu Netlify'a bağlayın; `netlify.toml` sayesinde ayar gerekmez (build: `npm run build`, publish: `dist`).
- **Vercel:** Repoyu içe aktarın; Vite otomatik tanınır.
- **GitHub Pages:** Repo > Settings > Pages > Source: **GitHub Actions**. `deploy.yml` her push'ta siteyi günceller.

## 📄 Lisans

Eğitim amaçlı hazırlanmıştır. Serbestçe kullanabilirsiniz.
