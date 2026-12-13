import { kategoriBul } from '../data/kategoriler'

// Her kategoriyi kendi renginde küçük bir rozet olarak gösterir
export default function KategoriRozeti({ kategori }) {
  const k = kategoriBul(kategori)
  const yaziRengi = ['warning', 'info'].includes(k.renk) ? 'text-dark' : ''
  return (
    <span className={`badge rounded-pill kategori-rozet text-bg-${k.renk} ${yaziRengi}`}>
      {k.ikon} {k.ad}
    </span>
  )
}
