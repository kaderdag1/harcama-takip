import { KATEGORILER, tarihFormat, tlFormat } from '../data/kategoriler'
import KategoriRozeti from './KategoriRozeti'

// Harcamaların listelendiği tablo; arama ve kategori filtresi içerir
export default function HarcamaTablosu({ harcamalar, filtre, setFiltre, arama, setArama, onSil, onDuzenle }) {
  const filtreliToplam = harcamalar.reduce((t, h) => t + h.tutar, 0)

  return (
    <div className="card kart-golge">
      <div className="card-body">
        <div className="d-flex flex-wrap gap-2 align-items-center mb-3">
          <h5 className="card-title mb-0 me-auto">📋 Harcamalar</h5>
          <input className="form-control form-control-sm" style={{ maxWidth: 200 }} placeholder="🔍 Ara..."
            value={arama} onChange={(e) => setArama(e.target.value)} aria-label="Harcama ara" />
          <select className="form-select form-select-sm" style={{ maxWidth: 170 }} value={filtre}
            onChange={(e) => setFiltre(e.target.value)} aria-label="Kategori filtresi">
            <option value="Tümü">Tüm kategoriler</option>
            {KATEGORILER.map((k) => (
              <option key={k.ad} value={k.ad}>{k.ikon} {k.ad}</option>
            ))}
          </select>
        </div>

        {harcamalar.length === 0 ? (
          <div className="bos-durum">
            <div className="fs-1">🪙</div>
            Gösterilecek harcama yok. Soldaki formdan ilk harcamanı ekle!
          </div>
        ) : (
          <div className="table-responsive">
            <table className="table table-hover mb-0">
              <thead className="table-light">
                <tr>
                  <th className="d-none d-sm-table-cell">Tarih</th>
                  <th>Açıklama</th>
                  <th>Kategori</th>
                  <th className="text-end">Tutar</th>
                  <th className="text-end">İşlem</th>
                </tr>
              </thead>
              <tbody>
                {harcamalar.map((h) => (
                  <tr key={h.id} className="tablo-satir">
                    <td className="d-none d-sm-table-cell text-nowrap text-muted small">{tarihFormat(h.tarih)}</td>
                    <td>{h.aciklama}</td>
                    <td><KategoriRozeti kategori={h.kategori} /></td>
                    <td className="text-end fw-semibold text-nowrap">{tlFormat(h.tutar)}</td>
                    <td className="text-end text-nowrap">
                      <button className="btn btn-sm btn-outline-primary me-1" onClick={() => onDuzenle(h)}
                        title="Düzenle">✏️</button>
                      <button className="btn btn-sm btn-outline-danger" onClick={() => onSil(h.id)}
                        title="Sil">🗑️</button>
                    </td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr>
                  <td className="d-none d-sm-table-cell" />
                  <td colSpan={2} className="text-end text-muted">Listelenen toplam</td>
                  <td className="text-end fw-bold">{tlFormat(filtreliToplam)}</td>
                  <td />
                </tr>
              </tfoot>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}
