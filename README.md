# Aplikasi Keuangan Musholla — SMP Negeri 2 Tumpang

Aplikasi pencatatan, validasi, dan pelaporan transparansi keuangan Musholla SMP Negeri 2 Tumpang berbasis **Google Apps Script**, **Google Spreadsheets**, **Google Drive**, dan **GitHub Pages**.

## Referensi Sumber Daya

- **Google Drive (Folder Bukti Transaksi)**: `1gRwGNGom7P39DeGvGilrk6nedZrI5465`
- **Google Spreadsheet (Database)**: `1KIeb6qIaYVxtvbwA0miArZ5txBRCgLp6bviJ0ztmaUU`
- **Google Apps Script Web App URL**: `https://script.google.com/macros/s/AKfycbzrtqtvCyqSQWQOwzJVqZx51ZNVXgAlkg-27b8daxuhnWgGLWBUHx0eeXotOsEhAnQL3Q/exec`
- **GitHub Repository**: `https://github.com/pingkipratiwi25-espero/keuangan-musholla`

---

## Langkah 1: Deploy Backend Google Apps Script

1. Buka proyek Google Apps Script yang terhubung dengan URL deploy Anda di [script.google.com](https://script.google.com).
2. Buka file `Code.gs` di editor Apps Script, lalu ganti seluruh isinya dengan kode dari file `gas/Code.gs` pada paket ini.
3. Simpan proyek (`Ctrl + S`).
4. Di bagian atas editor, pilih fungsi `initDatabase` lalu klik **Run / Jalankan** satu kali dan berikan izin akses ke Google Sheets & Google Drive.
   - Fungsi ini otomatis membuat 3 sheet di Spreadsheet Anda: `Transaksi`, `Pengguna`, dan `Pengaturan`.
5. Klik **Deploy → Manage deployments → Edit (ikon pensil) → Version: New version → Deploy**.
   - Pastikan **Execute as**: `Me` dan **Who has access**: `Anyone` (agar frontend GitHub Pages dapat mengakses API dan halaman Transparansi QR Publik dapat dibuka tanpa login).

---

## Langkah 2: Upload Frontend ke GitHub Pages

1. Buka repository `https://github.com/pingkipratiwi25-espero/keuangan-musholla`.
2. Unggah file `index.html`, `app.js`, dan `README.md` ke branch utama (`main`).
3. Masuk ke **Settings → Pages** pada repository GitHub:
   - **Source**: `Deploy from a branch`
   - **Branch**: `main` / `/ (root)` → klik **Save**.
4. Tunggu 1–2 menit hingga situs aktif di:
   `https://pingkipratiwi25-espero.github.io/keuangan-musholla/`

---

## Akun Login Awal (Default)

Setelah `initDatabase` dijalankan, tersedia 3 akun awal di sheet `Pengguna`:

| Peran | Email | Kata Sandi Awal | Hak Akses |
| :--- | :--- | :--- | :--- |
| Administrator | `bendahara@smpn2tumpang.sch.id` | `amanah2026` | Kelola penuh, validasi transaksi, pengguna, pengaturan |
| Administrator | `pembina@smpn2tumpang.sch.id` | `amanah2026` | Kelola penuh, validasi transaksi, pengguna, pengaturan |
| User | `petugas@smpn2tumpang.sch.id` | `amanah2026` | Catat transaksi, unggah bukti kwitansi, lihat buku kas |

> **Penting:** Segera ubah kata sandi default melalui menu **Pengguna** setelah login pertama kali.

## Halaman Transparansi QR Publik

Halaman publik baca-saja dapat diakses langsung tanpa login di:
`https://pingkipratiwi25-espero.github.io/keuangan-musholla/#/transparansi`
