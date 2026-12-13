// İlk açılışta tablo boş görünmesin diye birkaç örnek kayıt.
// Tarihler bu aya göre otomatik ayarlanır.
import { bugunISO } from './kategoriler'

const ay = bugunISO().slice(0, 7)
const gun = (g) => `${ay}-${String(Math.min(g, new Date().getDate())).padStart(2, '0')}`

export const ORNEK_HARCAMALAR = [
  { id: 'ornek-1', aciklama: 'Haftalık market alışverişi', tutar: 1250.4, kategori: 'Market', tarih: gun(2) },
  { id: 'ornek-2', aciklama: 'Elektrik faturası', tutar: 640, kategori: 'Fatura', tarih: gun(5) },
  { id: 'ornek-3', aciklama: 'İstanbulkart yükleme', tutar: 300, kategori: 'Ulaşım', tarih: gun(6) },
  { id: 'ornek-4', aciklama: 'Arkadaşlarla akşam yemeği', tutar: 820, kategori: 'Yemek', tarih: gun(8) },
  { id: 'ornek-5', aciklama: 'Sinema bileti', tutar: 260, kategori: 'Eğlence', tarih: gun(10) },
]
