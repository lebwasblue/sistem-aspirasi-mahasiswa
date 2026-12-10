function Navbar({ peranAktif, halamanAktif, onPilihHalaman, onGantiPeran }) {
  const menuMahasiswa = [
    { id: 'dashboard', label: 'Dashboard' },
    { id: 'ajukan', label: 'Kirim Aspirasi' },
    { id: 'riwayat', label: 'Riwayat' },
    { id: 'profil', label: 'Profil' },
  ]

  const menuAdmin = [{ id: 'admin-dashboard', label: 'Dashboard Admin' }]

  const daftarMenu = peranAktif === 'admin' ? menuAdmin : menuMahasiswa

  return (
    <header className="navbar">
      <div className="navbar-isi">
        <div className="navbar-brand">
          <span className="brand-ikon" aria-hidden="true">
            PV
          </span>
          <div>
            <span className="brand-nama">PolinusVoice</span>
            <span className="brand-sub">Aspirasi Mahasiswa</span>
          </div>
        </div>

        <nav className="navbar-menu" aria-label="Navigasi utama">
          {daftarMenu.map((menu) => (
            <button
              key={menu.id}
              type="button"
              className={`nav-tombol ${halamanAktif === menu.id ? 'aktif' : ''}`}
              onClick={() => onPilihHalaman(menu.id)}
            >
              {menu.label}
            </button>
          ))}
        </nav>

        <div className="navbar-aksi">
          <span className="badge-peran">
            {peranAktif === 'admin' ? 'Admin BEM/MAPERWA' : 'Mahasiswa'}
          </span>
          <button
            type="button"
            className="tombol-preview"
            onClick={onGantiPeran}
            title="Sementara untuk melihat tampilan sebelum fitur login di Tahap 4"
          >
            {peranAktif === 'admin' ? 'Mode Mahasiswa' : 'Mode Admin'}
          </button>
        </div>
      </div>
    </header>
  )
}

export default Navbar