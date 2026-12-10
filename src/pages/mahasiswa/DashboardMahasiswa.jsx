import StatusBadge from '../../components/StatusBadge'

// Data contoh sementara untuk Tahap 3 (akan diganti data Supabase di Tahap 5)
const CONTOH_ASPIRASI = [
  {
    id: '1',
    judul: 'Perbaikan AC Ruang Kuliah Gedung B Lantai 2',
    kategori: 'Fasilitas',
    status: 'Diproses',
    tanggal: '08 Des 2026',
  },
  {
    id: '2',
    judul: 'Penambahan Jadwal Layanan Akademik di Sore Hari',
    kategori: 'Pelayanan',
    status: 'Menunggu',
    tanggal: '06 Des 2026',
  },
  {
    id: '3',
    judul: 'Pengadaan Tempat Sampah Terpilah di Area Kantin',
    kategori: 'Lingkungan Kampus',
    status: 'Selesai',
    tanggal: '01 Des 2026',
  },
]

function DashboardMahasiswa({ onPindahHalaman }) {
  const ringkasan = [
    { label: 'Total Aspirasi', nilai: 3 },
    { label: 'Menunggu', nilai: 1 },
    { label: 'Diproses', nilai: 1 },
    { label: 'Selesai', nilai: 1 },
  ]

  return (
    <div className="halaman-stack">
      <section className="banner-sambutan">
        <div>
          <p className="banner-label">Portal Aspirasi Mahasiswa</p>
          <h1>Halo, Mahasiswa Polinus!</h1>
          <p className="banner-teks">
            Sampaikan aspirasi, kritik membangun, dan masukan untuk kampus secara
            terstruktur kepada BEM dan MAPERWA.
          </p>
        </div>
        <button
          type="button"
          className="tombol-utama-putih"
          onClick={() => onPindahHalaman('ajukan')}
        >
          + Kirim Aspirasi
        </button>
      </section>

      <section className="grid-statistik" aria-label="Ringkasan status aspirasi">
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
            <h2>Aspirasi Terbaru Kamu</h2>
            <p className="teks-desk-kecil">
              Pantau perkembangan status pengajuan aspirasi terakhirmu.
            </p>
          </div>
          <button
            type="button"
            className="tombol-tautan"
            onClick={() => onPindahHalaman('riwayat')}
          >
            Lihat Semua Riwayat →
          </button>
        </div>

        <div className="daftar-aspirasi">
          {CONTOH_ASPIRASI.map((item) => (
            <article key={item.id} className="item-aspirasi">
              <div className="item-info">
                <span className="tag-kategori">{item.kategori}</span>
                <h3>{item.judul}</h3>
                <p className="item-tanggal">Dikirim pada {item.tanggal}</p>
              </div>
              <div className="item-aksi">
                <StatusBadge status={item.status} />
                <button
                  type="button"
                  className="tombol-sekunder"
                  onClick={() => onPindahHalaman('detail')}
                >
                  Lihat Detail
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  )
}

export default DashboardMahasiswa