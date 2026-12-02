import { Link } from 'react-router-dom'
import useDetection from '../hooks/useDetection.js'
import Stepper from '../components/Stepper.jsx'
import UploadDropzone from '../components/UploadDropzone.jsx'
import ImageFrame from '../components/ImageFrame.jsx'
import ConfidenceBar from '../components/ConfidenceBar.jsx'
import ErrorAlert from '../components/ErrorAlert.jsx'
import Disclaimer from '../components/Disclaimer.jsx'
import Button from '../components/Button.jsx'

const TITLES = {
  idle: ['Unggah Foto', 'Pilih gambar sel darah dari perangkatmu, lalu lihat preview-nya sebelum diproses.'],
  selected: ['Unggah Foto', 'Pilih gambar sel darah dari perangkatmu, lalu lihat preview-nya sebelum diproses.'],
  loading: ['Gambar di Proses', 'Model CNN menganalisis pola pada gambar dan menentukan kelas dari sel tersebut.'],
  success: ['Hasil Deteksi', 'Hasil berupa Parasitized atau Uninfected, lengkap dengan confidence score.'],
}

const RESULT_TEXT = {
  Parasitized: 'Model mendeteksi terdapat sel darah yang terinfeksi oleh malaria',
  Uninfected: 'Model tidak mendeteksi adanya infeksi malaria pada sel darah ini', // TODO: teks final dari desainer
}

export default function Detection() {
  const d = useDetection()
  const [title, subtitle] = TITLES[d.status]

  return (
    <main className="px-4 pb-16 pt-8 md:px-8">
      <Stepper current={d.step} />

      <h1 className="mt-6 bg-linear-to-r from-brand-dark to-[#c0daaa] bg-clip-text text-center font-display text-[clamp(32px,4vw,43px)] leading-tight text-transparent">
        {title}
      </h1>
      <p className="mx-auto mt-2 max-w-[826px] text-center text-[13.5px] tracking-[2px] text-muted">
        {subtitle}
      </p>

      <section className="mx-auto mt-8 max-w-[963px] rounded-[25.7px] bg-white p-6 md:p-[33px]">
        {d.status === 'idle' && (
          <>
            <UploadDropzone onFile={d.selectFile} />
            <ErrorAlert message={d.error} />
            <div className="mt-6 flex justify-end">
              <Button disabled>Deteksi</Button>
            </div>
          </>
        )}

        {d.status === 'selected' && (
          <>
            <div className="flex flex-col items-center gap-6 md:flex-row md:gap-10">
              <ImageFrame src={d.previewUrl} alt="Preview sel darah" className="aspect-[324/279] w-full max-w-[324px] shrink-0" />
              <div className="min-w-0">
                <p className="break-words font-display text-[clamp(28px,3.4vw,43px)] text-brand-dark">
                  {d.file.name.replace(/\.[^.]+$/, '')}
                </p>
                <p className="mt-2 max-w-[407px] text-[13.5px] leading-relaxed tracking-[2px] text-muted">
                  Pastikan foto yang diunggah merupakan penampangan sel darah, foto jelas, dan tidak blur atau rusak
                </p>
              </div>
            </div>
            <ErrorAlert message={d.error} />
            <div className="mt-6 flex flex-wrap justify-end gap-4">
              <Button onClick={d.reset}>Ganti gambar</Button>
              <Button onClick={d.submit}>Deteksi</Button>
            </div>
          </>
        )}

        {d.status === 'loading' && (
          <div className="grid place-items-center py-2" aria-live="polite">
            <ImageFrame src={d.previewUrl} alt="Gambar sedang diproses" className="aspect-square w-full max-w-[355px]">
              <span className="animate-scan absolute left-0 h-1 w-full bg-brand shadow-[0_0_14px_3px_rgba(105,169,51,0.8)]" />
            </ImageFrame>
          </div>
        )}

        {d.status === 'success' && (
          <>
            <div className="flex flex-col gap-6 md:flex-row md:gap-10">
              <ImageFrame src={d.previewUrl} alt="Sel darah yang dianalisis" className="aspect-[324/279] w-full max-w-[324px] shrink-0 self-center md:self-start" />
              <div className="min-w-0 flex-1">
                <p
                  className={`font-display text-[clamp(32px,3.6vw,43px)] ${
                    d.result.label === 'Parasitized' ? 'text-danger' : 'text-brand-dark'
                  }`}
                >
                  {d.result.label}
                </p>
                <p className="mt-2 max-w-[476px] text-[13.5px] leading-relaxed tracking-[2px] text-muted">
                  {RESULT_TEXT[d.result.label]}
                </p>
                <p className="mb-3 mt-8 font-display text-[clamp(24px,2.6vw,32px)] text-brand-dark">Confidence Score</p>
                <ConfidenceBar value={d.result.confidence} />
              </div>
            </div>
            <div className="mt-6 flex justify-end">
              <Button as={Link} to="/">Beranda</Button>
            </div>
          </>
        )}
      </section>

      {d.status === 'success' && (
        <Disclaimer>
          Hasil prediksi bukan diagnosis tenaga medis harap konsultasi ke pihak medis untuk menindaklanjuti
        </Disclaimer>
      )}
      {d.status !== 'success' && (
        <Disclaimer>Hasil prediksi hanya untuk keperluan pembelajaran dan bukan pengganti diagnosis tenaga medis.</Disclaimer>
      )}
    </main>
  )
}
