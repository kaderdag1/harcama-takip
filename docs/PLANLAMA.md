# Planlama Notu (Yapay zeka ile birlikte hazırlandı)

Bu not, yönergenin **4. adımı ("Yapay zeka ile planlama")** için hazırlandı.
Kodlamaya başlamadan önce Claude ile fikir, ekranlar ve veri modeli konuşuldu.

## 1. Fikir

**Cüzdanım**: Günlük harcamaları kaydedip nereye para gittiğini gösteren basit bir harcama takip uygulaması.

- **Sorun:** İnsanlar ay sonunda paranın nereye gittiğini bilmiyor.
- **Çözüm:** Her harcamayı 5 saniyede ekle, kategorilere göre renkli rozetlerle gör, üstte toplamı takip et.
- **Kapsam (MVP):** Ekle, düzenle, sil, kategoriye göre filtrele, ara, toplam ve kategori dağılımını gör.
- **Kapsam dışı:** Kullanıcı girişi, sunucu/veritabanı (veriler tarayıcıda LocalStorage'da kalır).

Fikrin çıkış noktası, yönergedeki örnek istem:
> "Vue 3 ve Bootstrap 5 ile harcama ekleme formu ve altında harcama tablosu tasarla. Kategorilere renkli rozetler ver, üstte toplam tutarı gösteren bir özet kartı olsun."

Vue yerine eğitimde işlenen **React (Vite ile)** seçildi; geri kalan istekler aynen uygulandı.

## 2. Ekranlar

Uygulama tek sayfalıktır (SPA). Sayfa 4 bölümden oluşur:

| Bölüm | İçerik | Bileşen |
|---|---|---|
| Başlık bandı | Uygulama adı, kısa açıklama, "Tümünü temizle" | `App.jsx` |
| Özet kartları | Toplam harcama, bu ayın toplamı, kategori dağılımı (ilerleme çubukları) | `OzetKarti.jsx` |
| Harcama formu | Açıklama, tutar, tarih, kategori; Ekle / Güncelle / Vazgeç | `HarcamaFormu.jsx` |
| Harcama tablosu | Arama kutusu, kategori filtresi, renkli rozetler, düzenle/sil, listelenen toplam | `HarcamaTablosu.jsx`, `KategoriRozeti.jsx` |

Kaba taslak (wireframe):

```
+-------------------------------------------------------------+
|  💰 Cüzdanım                               [Tümünü temizle] |
+-------------------------------------------------------------+
| [ Toplam ₺ ]   [ Bu ay ₺ ]   [ Kategori dağılımı ▓▓▓░░ ]    |
+--------------------+----------------------------------------+
| Yeni Harcama       | Harcamalar      [Ara...] [Kategori ▾]  |
| Açıklama [      ]  | Tarih | Açıklama | (Rozet) | Tutar | ✏️🗑️ |
| Tutar [  ] Tarih[] | ...                                    |
| Kategori [  ▾ ]    |                 Listelenen toplam: ₺   |
| [   Ekle   ]       |                                        |
+--------------------+----------------------------------------+
```

Mobilde bölümler alt alta dizilir (Bootstrap grid: `col-lg-4` / `col-lg-8`).

## 3. Veri modeli

Her harcama bir JavaScript nesnesidir:

```js
{
  id: "3f2a...",           // crypto.randomUUID() ile benzersiz kimlik
  aciklama: "Eczane",      // metin, boş olamaz
  tutar: 185.5,            // sayı, 0'dan büyük olmalı
  kategori: "Sağlık",      // KATEGORILER listesinden biri
  tarih: "2026-12-13"      // YYYY-AA-GG biçiminde metin
}
```

- Tüm harcamalar bir dizi (array) olarak tutulur.
- Dizi, LocalStorage'da **`harcamalar`** anahtarıyla JSON olarak saklanır (`useLocalStorage` hook'u).
- Kategoriler sabit bir listedir (`src/data/kategoriler.js`): ad + Bootstrap rengi + emoji.

| Kategori | Renk (Bootstrap) |
|---|---|
| 🛒 Market | success (yeşil) |
| 💡 Fatura | danger (kırmızı) |
| 🚌 Ulaşım | primary (mavi) |
| 🍽️ Yemek | warning (sarı) |
| 🎬 Eğlence | info (açık mavi) |
| 💊 Sağlık | secondary (gri) |
| 📦 Diğer | dark (siyah) |

## 4. Kullanılan istemler (prompt) — özet

Geliştirme sırasında yapay zekaya verilen başlıca istemler:

1. **Planlama:** "React + Vite + Bootstrap 5 ile LocalStorage kullanan bir harcama takip uygulaması yapacağım. Ekranları, bileşenleri ve veri modelini öner."
2. **Bileşen üretimi:** "Harcama ekleme formu yaz: açıklama, tutar, tarih, kategori alanları olsun; boş açıklama ve 0 veya negatif tutar için hata göstersin."
3. **Bileşen üretimi:** "Harcamaları tabloda göster, kategorilere renkli Bootstrap rozetleri ver, arama ve kategori filtresi ekle."
4. **LocalStorage:** "useState gibi çalışan ama veriyi LocalStorage'a kaydeden bir useLocalStorage hook'u yaz."
5. **Hata ayıklama:** Lint aracının verdiği "setState in effect" ve "impure function during render" uyarılarını yapay zekaya sorup çözdüm (ayrıntı README'de).
6. **Stil önerisi:** "Özet kartlarını daha modern göster: gölge, yuvarlak köşe, başlık bandının üstüne binsin."
7. **Dokümantasyon:** "Bu proje için Türkçe README taslağı hazırla: açıklama, kurulum, teknolojiler, yapay zeka kullanımı."
