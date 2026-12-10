  

# LOGBOOK PROGRESS PROYEK PEMROSISTEM INFORMASI

  

- Nama Tim / Kelompok : Kelompok 1

- Judul Proyek : Sistem Informasi Aspirasi Mahasiswa Berbasis Web

- Tautan Repositori : https://github.com/lebwasblue/sistem-aspirasi-mahasiswa.git

- Tautan Live Demo : Belum deploy

- Pertemuan Ke- : 13

- Periode Tanggal : 4/11/2026 - 10/12/2026]

  

---

  

### A. Target Sprint Minggu Ini

Target yang direncanakan untuk diselesaikan pada minggu ini:

1.   Membersihkan file, kode CSS, serta aset gambar/ikon bawaan template Vite yang tidak diperlukan.

2.   Menyusun struktur folder aplikasi (`components`, `pages/mahasiswa`, `pages/admin`) agar kode lebih terorganisasi dan mudah dikembangkan.

3.   Membuat layout utama website **PolinusVoice**  menggunakan navbar atas responsif dengan tema gradasi biru dan putih.

4.   Membuat halaman tampilan awal Dashboard Mahasiswa dan Dashboard Admin secara terpisah.

5.   Memastikan aplikasi dapat dijalankan dan di-build dengan struktur serta tampilan baru tanpa mengalami error.

 
---



### B. Hasil Pengerjaan & Status Fitur (Progress Output)

| No | Modul / Fitur | Rincian Task Teknis | PIC / Penanggung Jawab | Status (Selesai / On Progress / Tertunda) | Tautan Bukti (Commit Hash / Screenshot / Demo Link) |
| :--: |---|---|---|:---:|---|
| 1 | Pembersihan Template | Membersihkan kode template bawaan Vite pada `index.html`, `index.css`, `App.css`, `App.jsx` dan menghapus aset demo (`src/assets/*`, `public/icons.svg`) | Andi Muhammad Alif Maulana | Selesai | [https://github.com/lebwasblue/sistem-aspirasi-mahasiswa/commit/57311b8b777025e22e00e79376eacfef2030cb1e] |
| 2 | Struktur Folder Aplikasi | Membuat struktur direktori `src/components`, `src/pages/mahasiswa`, dan `src/pages/admin` serta menata penamaan komponen | Andi Muhammad Alif Maulana | Selesai | [same commit] |
| 3 | Layout Utama Website | Membuat komponen `Navbar.jsx` atas responsif dengan identitas **PolinusVoice**, tema gradasi biru-putih, serta navigasi halaman | Andi Muhammad Alif Maulana | Selesai | [same commit] |
| 4 | Komponen Reusable UI | Membuat komponen `StatusBadge.jsx` untuk menampilkan status aspirasi (`Menunggu`, `Diproses`, `Selesai`, `Ditolak`) secara seragam | Andi Muhammad Alif Maulana | Selesai | [same commit] |
| 5 | Dashboard Mahasiswa | Membuat tampilan `DashboardMahasiswa.jsx` berisi banner sambutan, ringkasan statistik, dan daftar aspirasi terbaru | Andi Muhammad Alif Maulana | Selesai | [same commit] |
| 6 | Dashboard Admin | Membuat tampilan `DashboardAdmin.jsx` terpisah dengan ringkasan jumlah aspirasi serta filter kategori dan status | Andi Muhammad Alif Maulana | Selesai | [same commit] |
| 7 | Pengujian Aplikasi | Menguji tampilan lokal menggunakan `npm run dev` serta memverifikasi kelolosan `npm run lint` dan `npm run build` tanpa error | Andi Muhammad Alif Maulana | Selesai | [https://drive.google.com/drive/folders/1IspF-Pp8dHfm8qexiXJR6xGjDJxd5Mrl?usp=drive_link] |

---

  

### C. Kendala Teknis & Solusi (Blockers & Mitigation)

### C. Kendala Teknis & Solusi

**Kendala / Masalah yang Dihadapi:**

-   
    

**Solusi / Solusi Alternatif yang Diambil:**

-   

  

---

  

### D. Rencana Target Sprint Minggu Berikutnya

1.   Membuat halaman dan fitur registrasi akun mahasiswa menggunakan Supabase Auth yang tersinkronisasi otomatis ke tabel `profiles`.

2.   Membuat halaman dan fitur login serta logout untuk mahasiswa dan admin BEM/MAPERWA.

3.   Membuat halaman Profil Mahasiswa untuk menampilkan informasi data pengguna (`nama`, `email`, `nim`, `program_studi`, `kelas`) dari database.

4.   Menerapkan pembatasan akses halaman sesuai `role`  pengguna (`mahasiswa`  atau `admin`) di tabel `profiles`, menggantikan tombol preview mode sementara.

5.   Menguji proses registrasi, login, logout, dan keamanan akses antar peran dengan Supabase.

  

---

  

### E. Lembar Catatan Asistensi & Review Dosen Pengampu

*(Diisi saat sesi asistensi di kelas)*

  

-  **Catatan / Evaluasi Dosen:**

....................................................................................................

....................................................................................................

-  **Status Approval Progress:** [ ] Memenuhi Target [ ] Perlu Revisi Minor [ ] Tertinggal Target

-  **Tanda Tangan / Paraf Dosen:** _______________

