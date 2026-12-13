import { useState } from 'react'
import HarcamaFormu from './components/HarcamaFormu'
import HarcamaTablosu from './components/HarcamaTablosu'
import OzetKarti from './components/OzetKarti'
import { ORNEK_HARCAMALAR } from './data/ornekVeri'
import { useLocalStorage } from './hooks/useLocalStorage'

export default function App() {
  // Tüm harcamalar LocalStorage'da "harcamalar" anahtarıyla saklanır
  const [harcamalar, setHarcamalar] = useLocalStorage('harcamalar', ORNEK_HARCAMALAR)
  const [duzenlenen, setDuzenlenen] = useState(null)
  const [filtre, setFiltre] = useState('Tümü')
  const [arama, setArama] = useState('')

  function kaydet(veri) {
    if (duzenlenen) {
      setHarcamalar(harcamalar.map((h) => (h.id === duzenlenen.id ? { ...veri, id: h.id } : h)))
      setDuzenlenen(null)
    } else {
      setHarcamalar([{ ...veri, id: crypto.randomUUID() }, ...harcamalar])
    }
  }

  function sil(id) {
    if (window.confirm('Bu harcama silinsin mi?')) {
      setHarcamalar(harcamalar.filter((h) => h.id !== id))
      if (duzenlenen?.id === id) setDuzenlenen(null)
    }
  }

  function hepsiniTemizle() {
    if (window.confirm('Tüm harcamalar silinecek. Emin misin?')) setHarcamalar([])
  }

  // Filtre + arama uygula, en yeni tarih en üstte olsun
  const gorunenler = harcamalar
    .filter((h) => filtre === 'Tümü' || h.kategori === filtre)
    .filter((h) => h.aciklama.toLowerCase().includes(arama.toLowerCase()))
    .sort((a, b) => b.tarih.localeCompare(a.tarih))

  return (
    <>
      <header className="baslik-bandi">
        <div className="container d-flex justify-content-between align-items-center">
          <div>
            <h1 className="h3 fw-bold mb-1">💰 Cüzdanım</h1>
            <p className="mb-0 opacity-75">Harcamalarını kaydet, nereye para gittiğini gör.</p>
          </div>
          {harcamalar.length > 0 && (
            <button className="btn btn-sm btn-outline-light" onClick={hepsiniTemizle}>Tümünü temizle</button>
          )}
        </div>
      </header>

      <main className="container pb-5">
        <OzetKarti harcamalar={harcamalar} />

        <div className="row g-3 mt-1">
          <div className="col-lg-4">
            <HarcamaFormu key={duzenlenen?.id ?? 'yeni'} onKaydet={kaydet} duzenlenen={duzenlenen} onIptal={() => setDuzenlenen(null)} />
          </div>
          <div className="col-lg-8">
            <HarcamaTablosu harcamalar={gorunenler} filtre={filtre} setFiltre={setFiltre}
              arama={arama} setArama={setArama} onSil={sil} onDuzenle={setDuzenlenen} />
          </div>
        </div>

        <footer className="text-center text-muted small mt-4">
          Veriler yalnızca bu tarayıcıda (LocalStorage) saklanır · React + Vite + Bootstrap 5
        </footer>
      </main>
    </>
  )
}
