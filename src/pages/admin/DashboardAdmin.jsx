import { useState } from 'react'
import StatusBadge from '../../components/StatusBadge'

const DAFTAR_KATEGORI = [
  'Semua',
  'Akademik',
  'Fasilitas',
  'Pelayanan',
  'Kemahasiswaan',
  'Organisasi',
  'Lingkungan Kampus',
]

const DAFTAR_STATUS = ['Semua', 'Menunggu', 'Diproses', 'Selesai', 'Ditolak']

// Data contoh sementara untuk Tahap 3 (akan diganti data Supabase di Tahap 6)
const CONTOH_ASPIRASI_ADMIN = [
  {
    id: '1',
    judul: 'Perbaikan AC Ruang Kuliah Gedung B Lantai 2',
    pengirim: 'Rina Putri',
    nim: '2310114001',
    kategori: 'Fasilitas',
    status: 'Diproses',
    tanggal: '08 Des 2026',
  },
  {
    id: '2',
    judul: 'Penambahan Jadwal Layanan Akademik di Sore Hari',
    pengirim: 'Budi Santoso',
    nim: '2310114018',
    kategori: 'Pelayanan',
    status: 'Menunggu',
    tanggal: '06 Des 2026',
  },
  {
    id: '3',
    judul: 'Transparansi Dana Kegiatan UKM Semester Genap',
    pengirim: 'Sari Dewi',
    nim: '2210114042',
    kategori: 'Organisasi',
    status: 'Menunggu',
    tanggal: '05 Des 2026',
  },
  {
    id: '4',
    judul: 'Pengadaan Tempat Sampah Terpilah di Area Kantin',
    pengirim: 'Ahmad Fauzi',
    nim: '2410114009',
    kategori: 'Lingkungan Kampus',
    status: 'Selesai',
    tanggal: '01 Des 2026',
  },
]

function DashboardAdmin() {
  const [filterKategori, setFilterKategori] = useState('Semua')
  const [filterStatus, setFilterStatus] = useState('Semua')
  const [infoPreview, setInfoPreview] = useState('')

  const aspirasiTersaring = CONTOH_ASPIRASI_ADMIN.filter((item) => {
    const cocokKategori =
      filterKategori === 'Semua' || item.kategori === filterKategori
    const cocokStatus = filterStatus === 'Semua' || item.status === filterStatus
    return cocokKategori && cocokStatus
  })

  const ringkasan = [
    { label: 'Total Masuk', nilai: CONTOH_ASPIRASI_ADMIN.length },
    {
      label: 'Menunggu',
      nilai: CONTOH_ASPIRASI_ADMIN.filter((i) => i.status === 'Menunggu').length,
    },
    {
      label: 'Diproses',
      nilai: CONTOH_ASPIRASI_ADMIN.filter((i) => i.status === 'Diproses').length,
    },
    {
      label: 'Selesai',
      nilai: CONTOH_ASPIRASI_ADMIN.filter((i) => i.status === 'Selesai').length,
    },
  ]

  return (
    <div className="halaman-stack">
      <section className="banner-admin">
        <p className="banner-label">Panel Pengelola BEM / MAPERWA</p>
        <h1>Dashboard Admin Aspirasi</h1>
        <p className="banner-teks">
          Pantau seluruh aspirasi mahasiswa, saring berdasarkan kategori atau status,
          dan siapkan tindak lanjut secara terstruktur.
        </p>
      </section>

      <section className="grid-statistik" aria-label="Ringkasan aspirasi admin">
        {ringkasan.map((item) => (
          <div key={item.label} className="kartu-statistik">
            <span className="statistik-label">{item.label}</span>
            <strong className="statistik-angka">{item.nilai}</strong>
          </div>
        ))}
      </section>

      <section className="kartu-utama">
        <div className="kepala-bagian">
          <div>
            <h2>Daftar Seluruh Aspirasi</h2>
            <p className="teks-desk-kecil">
              Menampilkan {aspirasiTersaring.length} dari{' '}
              {CONTOH_ASPIRASI_ADMIN.length} aspirasi.
            </p>
          </div>

          <div className="grup-filter">
            <select
              aria-label="Filter kategori"
              className="input-filter"
              value={filterKategori}
              onChange={(e) => setFilterKategori(e.target.value)}
            >
              {DAFTAR_KATEGORI.map((kat) => (
                <option key={kat} value={kat}>
                  Kategori: {kat}
                </option>
              ))}
            </select>

            <select
              aria-label="Filter status"
              className="input-filter"
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
            >
              {DAFTAR_STATUS.map((st) => (
                <option key={st} value={st}>
                  Status: {st}
                </option>
              ))}
            </select>
          </div>
        </div>

        {infoPreview && <p className="catatan-preview">{infoPreview}</p>}

        {aspirasiTersaring.length === 0 ? (
          <p className="teks-kosong">
            Tidak ada aspirasi yang cocok dengan filter yang dipilih.
          </p>
        ) : (
          <div className="daftar-aspirasi">
            {aspirasiTersaring.map((item) => (
              <article key={item.id} className="item-aspirasi">
                <div className="item-info">
                  <span className="tag-kategori">{item.kategori}</span>
                  <h3>{item.judul}</h3>
                  <p className="item-tanggal">
                    Oleh <strong>{item.pengirim}</strong> ({item.nim}) • {item.tanggal}
                  </p>
                </div>
                <div className="item-aksi">
                  <StatusBadge status={item.status} />
                  <button
                    type="button"
                    className="tombol-sekunder"
                    onClick={() =>
                      setInfoPreview(
                        `Dipilih: "${item.judul}". Fitur ubah status & tanggapan resmi akan dihubungkan ke Supabase pada Tahap 6.`
                      )
                    }
                  >
                    Kelola
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  )
}

export default DashboardAdmin