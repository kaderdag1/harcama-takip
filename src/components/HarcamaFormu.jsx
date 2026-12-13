import { useState } from 'react'
import { KATEGORILER, bugunISO as bugun } from '../data/kategoriler'

const BOS_FORM = { aciklama: '', tutar: '', kategori: 'Market', tarih: bugun() }

// Yeni harcama ekleme / var olanı düzenleme formu
export default function HarcamaFormu({ onKaydet, duzenlenen, onIptal }) {
  // Düzenleme modundaysa form o kaydın bilgileriyle başlar.
  // (App bu bileşene "key" verdiği için düzenlenen kayıt değişince form yeniden kurulur.)
  const [form, setForm] = useState(() =>
    duzenlenen ? { ...duzenlenen, tutar: String(duzenlenen.tutar) } : { ...BOS_FORM, tarih: bugun() },
  )
  const [hata, setHata] = useState('')

  function degistir(e) {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  function gonder(e) {
    e.preventDefault()
    const tutar = parseFloat(String(form.tutar).replace(',', '.'))

    if (!form.aciklama.trim()) return setHata('Lütfen bir açıklama yazın.')
    if (isNaN(tutar) || tutar <= 0) return setHata("Tutar 0'dan büyük bir sayı olmalı.")

    onKaydet({ ...form, aciklama: form.aciklama.trim(), tutar })
    setHata('')
    setForm({ ...BOS_FORM, tarih: bugun(), kategori: form.kategori })
  }

  return (
    <div className="card kart-golge">
      <div className="card-body">
        <h5 className="card-title mb-3">{duzenlenen ? '✏️ Harcamayı Düzenle' : '➕ Yeni Harcama'}</h5>
        <form onSubmit={gonder} noValidate>
          <div className="mb-3">
            <label className="form-label" htmlFor="aciklama">Açıklama</label>
            <input id="aciklama" name="aciklama" className="form-control" placeholder="ör. Haftalık market alışverişi"
              value={form.aciklama} onChange={degistir} />
          </div>
          <div className="row g-2 mb-3">
            <div className="col-6">
              <label className="form-label" htmlFor="tutar">Tutar (₺)</label>
              <input id="tutar" name="tutar" type="number" min="0" step="0.01" className="form-control"
                placeholder="0,00" value={form.tutar} onChange={degistir} />
            </div>
            <div className="col-6">
              <label className="form-label" htmlFor="tarih">Tarih</label>
              <input id="tarih" name="tarih" type="date" className="form-control" value={form.tarih} onChange={degistir} />
            </div>
          </div>
          <div className="mb-3">
            <label className="form-label" htmlFor="kategori">Kategori</label>
            <select id="kategori" name="kategori" className="form-select" value={form.kategori} onChange={degistir}>
              {KATEGORILER.map((k) => (
                <option key={k.ad} value={k.ad}>{k.ikon} {k.ad}</option>
              ))}
            </select>
          </div>

          {hata && <div className="alert alert-danger py-2 small">{hata}</div>}

          <div className="d-flex gap-2">
            <button type="submit" className="btn btn-primary flex-grow-1">
              {duzenlenen ? 'Güncelle' : 'Ekle'}
            </button>
            {duzenlenen && (
              <button type="button" className="btn btn-outline-secondary" onClick={onIptal}>Vazgeç</button>
            )}
          </div>
        </form>
      </div>
    </div>
  )
}
