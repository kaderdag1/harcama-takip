import { useEffect, useState } from 'react'

/**
 * useState gibi çalışır ama değeri tarayıcının LocalStorage'ına da yazar.
 * Sayfa yenilense bile veriler kaybolmaz.
 */
export function useLocalStorage(anahtar, baslangicDegeri) {
  const [deger, setDeger] = useState(() => {
    try {
      const kayitli = localStorage.getItem(anahtar)
      return kayitli ? JSON.parse(kayitli) : baslangicDegeri
    } catch {
      // Bozuk veri varsa uygulama çökmesin, başlangıç değeriyle devam etsin
      return baslangicDegeri
    }
  })

  useEffect(() => {
    localStorage.setItem(anahtar, JSON.stringify(deger))
  }, [anahtar, deger])

  return [deger, setDeger]
}
