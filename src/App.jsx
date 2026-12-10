import { useState } from 'react'
import Navbar from './components/Navbar'
import DashboardMahasiswa from './pages/mahasiswa/DashboardMahasiswa'
import DashboardAdmin from './pages/admin/DashboardAdmin'
import './App.css'

const JUDUL_HALAMAN = {
  ajukan: 'Form Pengajuan Aspirasi',
  riwayat: 'Riwayat Aspirasi',
  detail: 'Detail & Progres Aspirasi',
  profil: 'Profil Mahasiswa',
}

function App() {
  const [peranAktif, setPeranAktif] = useState('mahasiswa')
  const [halamanAktif, setHalamanAktif] = useState('dashboard')

  function handleGantiPeran() {
    if (peranAktif === 'mahasiswa') {
      setPeranAktif('admin')
      setHalamanAktif('admin-dashboard')
    } else {
      setPeranAktif('mahasiswa')
      setHalamanAktif('dashboard')
    }
  }

  function renderHalaman() {
    if (halamanAktif === 'dashboard') {
      return <DashboardMahasiswa onPindahHalaman={setHalamanAktif} />
    }

    if (halamanAktif === 'admin-dashboard') {
      return <DashboardAdmin />
    }

    return (
      <section className="kartu-utama">
        <p className="label-bagian">Tahap 3 — Kerangka Halaman</p>
        <h1>{JUDUL_HALAMAN[halamanAktif]}</h1>
        <p className="teks-desk">
          Halaman <strong>{JUDUL_HALAMAN[halamanAktif]}</strong> akan dibangun pada
          tahap berikutnya bersama integrasi Supabase.
        </p>
      </section>
    )
  }

  return (
    <div className="aplikasi">
      <Navbar
        peranAktif={peranAktif}
        halamanAktif={halamanAktif}
        onPilihHalaman={setHalamanAktif}
        onGantiPeran={handleGantiPeran}
      />

      <main className="kontainer-utama">{renderHalaman()}</main>
    </div>
  )
}

export default App