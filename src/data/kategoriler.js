// Her kategori için bir Bootstrap renk sınıfı ve bir emoji tanımlıyoruz.
// Rozetler (badge) ve dağılım çubukları bu renkleri kullanır.
export const KATEGORILER = [
  { ad: 'Market', renk: 'success', ikon: '🛒' },
  { ad: 'Fatura', renk: 'danger', ikon: '💡' },
  { ad: 'Ulaşım', renk: 'primary', ikon: '🚌' },
  { ad: 'Yemek', renk: 'warning', ikon: '🍽️' },
  { ad: 'Eğlence', renk: 'info', ikon: '🎬' },
  { ad: 'Sağlık', renk: 'secondary', ikon: '💊' },
  { ad: 'Diğer', renk: 'dark', ikon: '📦' },
]

export function kategoriBul(ad) {
  return KATEGORILER.find((k) => k.ad === ad) ?? KATEGORILER[KATEGORILER.length - 1]
}

// Para birimini Türk usulü gösterir: 1.234,50 ₺
export function tlFormat(sayi) {
  return new Intl.NumberFormat('tr-TR', { style: 'currency', currency: 'TRY' }).format(sayi)
}

export function tarihFormat(isoTarih) {
  return new Date(isoTarih + 'T00:00:00').toLocaleDateString('tr-TR', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  })
}

// Yerel saate göre bugünün tarihi "YYYY-AA-GG" biçiminde
// (toISOString UTC kullandığı için gece yarısı civarı bir gün kayabilir)
export function bugunISO(tarih = new Date()) {
  const a = String(tarih.getMonth() + 1).padStart(2, '0')
  const g = String(tarih.getDate()).padStart(2, '0')
  return `${tarih.getFullYear()}-${a}-${g}`
}
