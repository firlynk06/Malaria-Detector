import { Link } from 'react-router-dom'
import Button from '../components/Button.jsx'

// Placeholder: halaman ini dikerjakan setelah alur deteksi.
// Section id sudah disiapkan supaya anchor navbar langsung jalan.
export default function Home() {
  return (
    <main>
      <section className="mx-auto max-w-[1300px] px-6 py-20 md:px-[72px]">
        <p className="inline-block rounded-lg bg-nav px-4 py-2 text-lg">Klasifikasi Malaria berbasis CNN</p>
        <h1 className="mt-6 max-w-[752px] font-display text-5xl text-brand-dark md:text-7xl">
          Deteksi Malaria dari Citra Sel Darah dengan AI
        </h1>
        <p className="mt-6 max-w-[631px] text-xl text-muted">
          Unggah gambar sel darah, lalu model CNN akan mengklasifikasikannya sebagai Parasitized atau Uninfected
        </p>
        <div className="mt-8 flex flex-wrap gap-4">
          <Button as={Link} to="/deteksi">Mulai Deteksi</Button>
          <Button as={Link} to={{ pathname: '/', hash: '#cara-kerja' }} className="bg-white !text-ink">Lihat Cara Kerja</Button>
        </div>
      </section>

      <section id="cara-kerja" className="scroll-mt-32 min-h-[60vh] px-6 py-20 md:px-[72px]">
        <h2 className="font-display text-4xl text-brand-dark">Cara Kerja</h2>
        {/* TODO: 3 StepCard (01 Unggah gambar, 02 Gambar di proses, 03 Lihat hasil) */}
      </section>

      <section id="tentang-model" className="scroll-mt-32 min-h-[60vh] px-6 py-20 md:px-[72px]">
        <h2 className="font-display text-4xl text-brand-dark">Bagaimana Model Bekerja?</h2>
        {/* TODO: StatCard (96.30%, 27.558, 2 kelas), Disclaimer, Footer */}
      </section>
    </main>
  )
}
