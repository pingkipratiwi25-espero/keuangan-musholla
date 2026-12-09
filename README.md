# Sistem Keuangan Musholla An-Nur — SMP Negeri 2 Tumpang

Aplikasi web pencatatan, pengelolaan, dan transparansi publik keuangan **Musholla An-Nur (SMP Negeri 2 Tumpang)** yang dirancang terpisah penuh dari Dana BOS Sekolah. Dibangun menggunakan arsitektur *serverless* berbasis **GitHub Pages** (frontend), **Google Apps Script** (backend API), **Google Spreadsheet** (database), dan **Google Drive** (penyimpanan bukti kwitansi).

* **Aplikasi & Dashboard**: https://pingkipratiwi25-espero.github.io/keuangan-musholla/
* **Situs Transparansi Publik**: https://pingkipratiwi25-espero.github.io/keuangan-musholla/#/transparansi
* **Repositori**: https://github.com/pingkipratiwi25-espero/keuangan-musholla

---

## Fitur Utama

1. **Ringkasan Kas (Dashboard)**
   * Menampilkan **Total Saldo**, **Total Pemasukan**, dan **Total Pengeluaran** beserta rincian saldo per akun kas (**Operasional Rutin**, **Perawatan**, **Sosial**, dan **Pembangunan**).
   * Grafik distribusi arus kas per kategori pada bulan berjalan dengan filter *Semua / Pemasukan / Pengeluaran*.
   * Papan QR Transparansi Publik lengkap dengan penghitung jumlah pemindaian (*scan*).
2. **Buku Kas & Penampil Kwitansi**
   * Pencatatan dan pencarian transaksi dengan filter teks, bulan, akun kas, jenis, dan status validasi.
   * Paginasi **10 data per halaman** untuk navigasi daftar transaksi yang rapi.
   * Panel pratinjau kwitansi gambar (dengan fitur *zoom*) dan berkas PDF langsung dari Google Drive.
   * Fitur **Edit / Revisi** transaksi, **Validasi** (khusus Administrator), serta **Hapus** transaksi.
   * **Export Excel (`.xlsx`)** dan **Export PDF** ber-KOP resmi sekolah, dengan urutan transaksi kronologis dari tanggal terlama ke terbaru.
3. **Catat Transaksi & Unggah Bukti**
   * Pemisahan otomatis daftar **Akun Kas** dan **Kategori** berdasarkan jenis transaksi (**Pemasukan** vs **Pengeluaran**).
   * Mendukung pengambilan foto langsung dari kamera maupun unggah gambar/PDF, dengan kompresi foto otomatis di sisi browser sebelum disimpan ke Google Drive.
4. **Situs Publik (`#/transparansi`)**
   * Halaman baca-saja (*read-only*) tanpa login untuk siswa, guru, wali murid, dan warga sekolah.
   * Hanya menampilkan transaksi yang telah berstatus **Tervalidasi**, dilengkapi rekap bulanan / 7 hari terakhir serta tombol unduh laporan Excel dan PDF.
5. **Manajemen Pengguna & Keamanan**
   * Dua tingkat hak akses: **Administrator** (akses penuh, validasi, manajemen pengguna, dan pengaturan) dan **User** (input transaksi dan lihat buku kas).
   * Kata sandi di-hash menggunakan **SHA-256 + salt** dan sesi login dikelola melalui `CacheService` (masa berlaku 24 jam).
6. **Pengaturan Sekolah & Tema Tampilan Dinamis**
   * Pengaturan identitas sekolah/musholla dan nama penandatangan laporan (Kepala Sekolah & Bendahara Musholla).
   * **10 Pilihan Tema Warna** (termasuk *Musholla Amanah*, *Skydash Blue*, *Pollux UI*, *Azia Aquamarine*, *Corona Dark Mode*, dan lainnya) dengan pratinjau langsung dan penyimpanan permanen di Google Spreadsheet.

---

## Teknologi yang Digunakan

| Lapisan | Teknologi |
| :--- | :--- |
| **Frontend** | HTML5, Tailwind CSS (CDN + CSS Custom Properties), Vanilla JavaScript (SPA Hash Router) |
| **Pustaka Client** | `qrcodejs`, `SheetJS (xlsx)`, `jsPDF` & `jspdf-autotable`, Material Symbols Outlined |
| **Backend API** | Google Apps Script (`gas/Code.gs`) |
| **Database** | Google Spreadsheet (Sheet `Transaksi`, `Pengguna`, `Pengaturan`) |
| **Penyimpanan Berkas** | Google Drive (Folder Bukti Transaksi) |
| **Hosting Frontend** | GitHub Pages |

---

## Struktur Berkas

```text
keuangan-musholla/
├── index.html        # Halaman utama SPA & konfigurasi tema CSS dinamis
├── app.js            # Logika antarmuka, routing, tema, ekspor Excel/PDF, & API client
├── logo-annur.webp   # Logo Musholla An-Nur (favicon, header, login, & KOP PDF)
├── login-bg.jpg      # Gambar latar halaman login
├── gas/
│   └── Code.gs       # Backend Google Apps Script (API, autentikasi, CRUD, & Drive upload)
└── README.md         # Dokumentasi repositori
```

---

## Panduan Pemasangan & Deploy

### 1. Siapkan Google Spreadsheet & Google Drive

1. Buat atau buka **Google Spreadsheet** sebagai database dan salin **Spreadsheet ID** dari URL-nya.
2. Buat atau buka folder **Google Drive** untuk menyimpan foto/PDF kwitansi dan salin **Folder ID** dari URL-nya.

### 2. Deploy Backend (Google Apps Script)

1. Buka **Extensions → Apps Script** dari Spreadsheet Anda (atau buat proyek Apps Script baru).
2. Salin seluruh isi berkas `gas/Code.gs` ke editor Apps Script.
3. Pastikan nilai `CONFIG.SPREADSHEET_ID` dan `CONFIG.DRIVE_FOLDER_ID` di bagian atas `Code.gs` sudah sesuai dengan ID milik Anda.
4. Jalankan fungsi `initDatabase` satu kali dari editor Apps Script untuk membuat sheet `Transaksi`, `Pengguna`, dan `Pengaturan` secara otomatis.
5. Klik **Deploy → New deployment**:
   * **Type**: *Web app*
   * **Execute as**: *Me*
   * **Who has access**: *Anyone*
6. Salin URL Web App (`.../exec`) yang dihasilkan.

### 3. Konfigurasi & Publikasi Frontend (GitHub Pages)

1. Buka `app.js` dan pastikan konstanta `GAS_URL` serta `PUBLIC_BASE_URL` mengarah ke URL Web App Apps Script dan URL GitHub Pages Anda.
2. Unggah `index.html`, `app.js`, `logo-annur.webp`, `login-bg.jpg`, dan `README.md` ke repositori GitHub.
3. Aktifkan **Settings → Pages → Deploy from a branch** (`main` / root) pada repositori GitHub.

---

## Akun Bawaan (Default)

Saat inisialisasi pertama kali, sistem membuat tiga akun awal pada sheet `Pengguna`:

| Nama | Email | Level | Kata Sandi Awal |
| :--- | :--- | :--- | :--- |
| Bendahara Musholla | `bendahara@smpn2tumpang.sch.id` | `admin` | `amanah2026` |
| Pembina Musholla | `pembina@smpn2tumpang.sch.id` | `admin` | `amanah2026` |
| Petugas Piket Musholla | `petugas@smpn2tumpang.sch.id` | `user` | `amanah2026` |

> **Penting:** Segera ubah kata sandi bawaan melalui menu **Pengguna** setelah berhasil login pertama kali.

---

## Lisensi & Hak Cipta

© 2026 **opit_espero**. Hak Cipta Dilindungi Undang-undang.