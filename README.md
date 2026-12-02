# SMAPATISPA LEARNING — Versi DEMO

Ini salinan **demo** aplikasi SMAPATISPA LEARNING (e-learning, tugas, presensi, dan ujian CBT).
Tampilannya sama dengan aplikasi asli, tetapi **tidak terhubung** ke server, Google Sheets, Google Drive, Supabase, email, atau WhatsApp sekolah.
Semua data contoh dibuat dan disimpan di browser pengunjung, jadi aman dicoba siapa saja.

---

## Akun demo

Semua akun memakai kata sandi **`demo123`**.

| Peran | Username | Keterangan |
|---|---|---|
| Admin | `admin` | Semua menu admin: pengguna, data akademik, jadwal, WhatsApp & Email, pengaturan, kapasitas data |
| Guru + Wali Kelas | `suwandi` | Guru Fisika, wali kelas XI-2 MIPA |
| Guru | `dewi` | Guru mata pelajaran |
| Siswa | `222310148` | Rina Lestari, XI-2 MIPA |
| Siswa | `222310142` | Ahmad Fauzi, XI-2 MIPA (punya nilai ujian sementara) |

Di halaman masuk ada tombol akun demo, jadi tidak perlu mengetik. Setelah masuk, tombol oranye **DEMO** di pojok kanan bawah membuka daftar akun (untuk berganti akun) dan tombol **Reset data demo**.

---

## Cara memasang di GitHub Pages (±10 menit, tanpa menulis kode)

1. Buat akun di https://github.com bila belum punya, lalu verifikasi email.
2. Buka https://github.com/new.
   - **Repository name**: misalnya `smapatispa-demo`.
   - Pilih **Public**.
   - **Jangan** centang "Add a README".
   - Klik **Create repository**.
3. Di halaman repository yang baru, klik tautan **uploading an existing file**.
4. Buka folder demo ini di komputer, pilih **isinya** (bukan folder induknya): `index.html`, `sw.js`, `favicon.svg`, `README.md`, `.nojekyll`, serta folder `css`, `js`, dan `templates`. Seret semuanya ke area unggah, lalu klik **Commit changes**.
5. File `.nojekyll` diawali titik dan sering tersembunyi di Windows. Bila tidak ikut terunggah: klik **Add file → Create new file**, isi nama `.nojekyll`, biarkan isinya kosong, lalu klik **Commit changes**.
6. Buka **Settings → Pages**. Pada **Source** pilih **Deploy from a branch**, branch **main**, folder **/ (root)**, lalu klik **Save**.
7. Tunggu 1–2 menit, lalu muat ulang halaman Settings → Pages. Alamat demo tampil di bagian atas, bentuknya:
   `https://NAMA-AKUN-GITHUB.github.io/smapatispa-demo/`

Repository ini terpisah dari repository aplikasi asli. Aplikasi asli di Vercel tidak terpengaruh.

### Memperbarui demo
Unggah ulang file yang berubah lewat **Add file → Upload files** (pilih **Replace** bila ditanya), lalu **Commit changes**. Bila versi aplikasi berubah, data demo di browser pengunjung otomatis dibuat ulang.

### Menjalankan di komputer sendiri (opsional)
Klik dua kali `index.html` **tidak bisa**. Buka terminal di folder ini, jalankan `python -m http.server 8000`, lalu buka `http://localhost:8000` di Chrome atau Edge.

---

## Hal yang bisa dicoba

- **Siswa** (`222310148`): lihat tugas & kumpulkan jawaban, kerjakan ujian CBT yang sedang dibuka, lihat nilai, jadwal, dan presensi.
- **Guru** (`suwandi`): buat tugas & ujian, nilai pengumpulan, koreksi esai, pantau ujian secara langsung, isi presensi kelas, kirim pengingat, lihat rekap wali kelas.
- **Admin** (`admin`): kelola pengguna & kelas, jadwal pelajaran, menu **WhatsApp & Email** (kirim massal, antrean, kontak, template pesan), **Pengaturan → Kapasitas Data**, arsip log, dan tampilan/logo sekolah.

---

## Batasan demo

- Data hanya tersimpan di **browser tempat demo dibuka**. Perangkat atau browser lain menampilkan data awal.
- Tidak terhubung ke database atau layanan asli sekolah.
- **WhatsApp dan email tidak benar-benar dikirim.** Statusnya hanya disimulasikan "terkirim".
- **Login Google tidak tersedia.** Gunakan akun demo.
- Berkas yang diunggah (gambar, PDF) hanya tersimpan di browser ini. Pratinjau berkas Word/Excel tidak tersedia.
- Pengingat harian otomatis dan pencadangan mingguan tidak berjalan di demo.
- **Jangan memasukkan data asli** (nama, nomor HP, atau nilai siswa sungguhan).
- Tombol **DEMO → Reset data demo** mengembalikan semua data ke kondisi awal.
