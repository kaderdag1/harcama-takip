import { useState } from 'react'
import { KATEGORILER, bugunISO, tlFormat } from '../data/kategoriler'

// Üstteki özet alanı: toplam tutar, bu ayın toplamı ve kategori dağılımı
export default function OzetKarti({ harcamalar }) {
  const toplam = harcamalar.reduce((t, h) => t + h.tutar, 0)

  // Bugünün tarihini bir kez alıp saklıyoruz (her çizimde değişmesin)
  const [bugun] = useState(() => new Date())
  const buAy = bugunISO(bugun).slice(0, 7) // ör. "2026-12"
  const buAyToplam = harcamalar
    .filter((h) => h.tarih.startsWith(buAy))
    .reduce((t, h) => t + h.tutar, 0)

  const dagilim = KATEGORILER.map((k) => ({
    ...k,
    tutar: harcamalar.filter((h) => h.kategori === k.ad).reduce((t, h) => t + h.tutar, 0),
  }))
    .filter((k) => k.tutar > 0)
    .sort((a, b) => b.tutar - a.tutar)

  return (
    <div className="row g-3 ozet-alani">
      <div className="col-md-4">
        <div className="card kart-golge h-100">
          <div className="card-body">
            <div className="text-muted small text-uppercase fw-semibold">Toplam Harcama</div>
            <div className="toplam-tutar text-primary">{tlFormat(toplam)}</div>
            <div className="small text-muted">{harcamalar.length} kayıt</div>
          </div>
        </div>
      </div>
      <div className="col-md-4">
        <div className="card kart-golge h-100">
          <div className="card-body">
            <div className="text-muted small text-uppercase fw-semibold">Bu Ay</div>
            <div className="toplam-tutar text-success">{tlFormat(buAyToplam)}</div>
            <div className="small text-muted">
              {bugun.toLocaleDateString('tr-TR', { month: 'long', year: 'numeric' })}
            </div>
          </div>
        </div>
      </div>
      <div className="col-md-4">
        <div className="card kart-golge h-100">
          <div className="card-body">
            <div className="text-muted small text-uppercase fw-semibold mb-2">Kategori Dağılımı</div>
            {dagilim.length === 0 && <div className="small text-muted">Henüz veri yok</div>}
            {dagilim.slice(0, 4).map((k) => {
              const yuzde = Math.round((k.tutar / toplam) * 100)
              return (
                <div key={k.ad} className="mb-2">
                  <div className="d-flex justify-content-between small">
                    <span>
                      {k.ikon} {k.ad}
                    </span>
                    <span className="fw-semibold">%{yuzde}</span>
                  </div>
                  <div className="progress dagilim-cubugu">
                    <div className={`progress-bar bg-${k.renk}`} style={{ width: `${yuzde}%` }} />
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}
