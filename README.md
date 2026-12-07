# Kasir Café (Console TypeScript)

# Aplikasi Kasir Café (CLI)

*Kelas / Kelompok:* T1B / Kelompok-4
*Link Repository:* https://github.com/alghifarii17/UASPemdas
*Mata Kuliah:* Pemrograman Dasar  
*Tahun Akademik:* 2026/2027  

---

## A. Daftar Anggota & Pembagian Tugas

| No. | Nama Anggota | NIM | Akun GitHub | Tugas dan Tanggung Jawab |
|---|---|---|---|---|
| 1 | Mochavy Amadeo Alghifari  | `263140700111054` | `@alghifarii17` | Bertanggung jawab dalam setup repository (`.gitignore`, `tsconfig.json`, `package.json`), struktur data `Menu` dan seed, fungsi input/validasi, menu utama (loop), serta pengembangan fitur **Read** (semua data dan detail by ID). Laporan: Sampul, 1.1 Deskripsi Masalah, 1.5 Algorithmic Thinking, 3.1 Pemetaan Ketentuan, 3.2  Tabel Kontribusi Anggota Tim (Bukti GitHub). Branch: `feature/validasi-v2`, `feature/create-simpan`, `feature/read-kasus-tepi`, `feature/update-delete-helper`, `feature/search-alur`.
| 2 | Najwan Azhim M | `263140700111042` | `@NajwanAzhimM` | Bertanggung jawab dalam pengembangan readme, pengembangan fitur **Create** dan fitur**Update**, dan fungsi tampilan tabel. Laporan: , Bab II Flowchart, 3.2  Tabel Kontribusi Anggota Tim (Bukti GitHub), 3.3 Screenshot Hasil Pengujian Program (Create, Read & Search). Branch: `fondasi-dan-menu-utama`, `feature/create-menu`, `feature/read-detail-id`, `feature/update-menu`, `feature/search-filter`.
| 3 | Yudhistira Prasetyo Aji Padantyo | `263140700111050` | `@yudhistira2207-collab` | Bertanggung jawab dalam pengembangan fitur **Delete** (konfirmasi Y/N), fitur **Search** (kata kunci + filter), dan fitur **Transaksi Kasir**. Laporan: 1.2 Decomposition 1.3 Pattern Recognition, 1.4 Abstraction, 3.2  Tabel Kontribusi Anggota Tim (Bukti GitHub) dan 3.3  Screenshot Hasil Pengujian Program (Menu Utama, Update & Delete). Branch: `feature/kasir`, `feature/create-input`, `feature/read-semua-data`, `feature/delete-menu`, `feature/search-penyaring`.

Setiap anggota juga me-review Pull Request anggota lain. Tabel ini diperbarui pada setiap progress.

---

## B. Proposal & Analisis Awal

### 1. Tema & Deskripsi Masalah
* **Tema:** Aplikasi Kasir & Manajemen Menu Café Berbasis Console (TypeScript).
* **Deskripsi Masalah:** Café membutuhkan aplikasi berbasis teks (*command-line*) yang praktis untuk mengelola data menu secara terstruktur (**Create, Read, Update, Delete, Search**) sekaligus memproses transaksi kasir, meliputi diskon member, pajak 10%, pencetakan struk, dan pengurangan stok otomatis. Data disimpan di memori menggunakan *array of object*.

### 2. Identifikasi Entitas & Properti Data
**Entitas Utama: `Menu`**
* `id`: `number` — ID unik, dibuat otomatis
* `nama`: `string` — Nama menu
* `kategori`: `string` — Kategori menu
* `harga`: `number` — Harga menu
* `stok`: `number` — Jumlah stok (berkurang saat transaksi)
* `status`: `string` — Status ketersediaan menu

> Catatan: properti di atas disusun dari fitur yang tercantum; sesuaikan dengan `interface Menu` di `src/index.ts`.

### 3. Daftar Fitur Utama (CRUD + Search + Transaksi) & Decomposition Awal
1. **Create (Tambah Menu):**
   * Menerima input data menu dengan validasi, membuat ID unik otomatis, lalu menyimpan ke array.
2. **Read (Lihat Semua Menu & Detail by ID):**
   * Menampilkan seluruh menu dalam tabel rapi, dengan pesan jika data kosong.
   * Menampilkan detail menu berdasarkan ID, dengan pesan jika ID tidak ditemukan.
3. **Update (Ubah Menu):**
   * Menampilkan nilai lama, kasir dapat menekan Enter untuk melewati kolom yang tidak diubah.
4. **Delete (Hapus Menu):**
   * Menghapus menu berdasarkan ID disertai konfirmasi Y/N.
5. **Search (Cari Menu):**
   * Pencarian kata kunci tidak sensitif huruf besar/kecil, dengan filter **kategori**, **harga**, dan **status**.
6. **Transaksi Kasir:**
   * Menghitung total dengan diskon member dan pajak 10%, mencetak struk, serta mengurangi stok.

---

## C. Rencana Pengembangan Project
Pengembangan project dilakukan melalui beberapa tahapan:
1. Persiapan repository public dan konfigurasi awal TypeScript (`.gitignore`, `tsconfig.json`, `package.json`, `src/index.ts`).
2. Penyusunan proposal, analisis permasalahan, serta draft awal laporan di folder `docs/`.
3. Perancangan struktur data `Menu` dan alur logika program (*decomposition*, flowchart).
4. Implementasi fitur CRUD + Search + Transaksi Kasir.
5. Integrasi, pengujian, dan evaluasi program pada seluruh skenario input dan validasi.
6. Penyusunan dokumentasi akhir dan laporan UAS.

**Alur Git:** Branch `main` (selalu bisa dijalankan), `develop` (integrasi), dan `feature/<nama-fitur>`. Fitur digabung ke `develop` lewat Pull Request yang di-review minimal satu anggota lain; `develop` digabung ke `main` pada setiap batas progress. Format commit: `tipe: deskripsi singkat` (contoh: `feat: tambah fitur hapus data`).

---

## D. Progress Pengerjaan

### Progress 1 — 23 Nov 2026
<<<<<<< HEAD
- [ ] **Alghi:** Buat repo Public, setup proyek, 1.1 Deskripsi Masalah awal, 3.2 Tabel Kontribusi Anggota Tim
- [ ] **Najwan:** README, 3.2 Tabel Kontribusi Anggota Tim
- [ ] **Yudhistira:** 1.2 Decomposition awal, 3.2 Tabel Kontribusi Anggota Tim
- [ ] **Laporan Bagian A:**  https://docs.google.com/document/d/1ZSiANPVnZ-gwTdt_7nFMwkVfFWXIWJ5dIw8u6_Key00/edit?usp=sharing


### Progress 2 — 27 Nov 2026
- [ ] **Alghi:** Struktur data, fondasi materi UTS, kerangka menu, 1.5  Algorithmic Thinking (Menu Utama), Branch : feature/validasi-v2, 3.1 Pemetaan Pemenuhan Ketentuan Project.
- [ ] **Najwan:** 2.1 Flowchart Alur Menu Utama, 2.2 Keterangan Alur Flowchart, README (Update), Branch :fondasi Dan Menu Utama
- [ ] **Yudhistira:**  1.3 Pattern Recognition, 1.4 Abstraction, Transaksi Kasir, 3.3 Screenshot Hasil Pengujian Program, Branch :  feature/kasir.

### Progress 3 — 30 Nov 2026
- [ ] **Alghi:** 1.5 Algorithmic Thinking (Fitur Create), 3.1 Pemetaan Pemenuhan Ketentuan Project (Update), Branch : feature/create-simpan
- [ ] **Najwan:** Fitur Create + validasi, 3.3 Screenshot Hasil Pengujian Program (Fitur Create), README (Update) Branch : feature/create-menu.
- [ ] **Yudhistira:** Review PR, 3.2 Tabel Kontribusi Anggota Tim (Update), Branch : feature/create-input.

### Progress 4 — 2 Des 2026
- [ ] **Alghi:** Review PR, Fitur READ, 3.1 Pemetaan Pemenuhan Ketentuan Project (Update), 3.2 Tabel Kontribusi Anggota Tim (Update), Branch : feature/read-kasus-tepi.
- [ ] **Najwan:** 3.3 Screenshot Hasil Pengujian Program (Fitur READ), 3.2 Tabel Kontribusi Anggota Tim (Update), README (Update), Branch : feature/read-detail-id.
- [ ] **Yudhistira:**  1.5 Algorithmic Thinking (Fitur READ), 3.2 Tabel Kontribusi Anggota Tim (Update), Branch : feature/read-semua-data.

### Progress 5 — 4 Des 2026
- [ ] **Alghi:** Review PR, 1.5 Algorithmic Thinking (Fitur Delete), 3.1 Pemetaan Pemenuhan Ketentuan Project (Update), 3.2 Tabel Kontribusi Anggota Tim (Update), Branch : feature/update-delete-helper.
- [ ] **Najwan:** Fitur Update, 1.5 Algorithmic Thinking (Fitur Update), README (Update), 3.2 Tabel Kontribusi Anggota Tim (Update), Branch : feature/update-menu.
- [ ] **Yudhistira:** Fitur Delete, 3.3 Screenshot Hasil Pengujian Program (Fitur Update & Delete), 3.2 Tabel Kontribusi Anggota Tim (Update), Branch : feature/delete-menu.

### Progress 6 — 7 Des 2026
- [ ] **Alghi:** Integrasi dan pengecekan syarat materi, 3.1 Pemetaan Pemenuhan Ketentuan Project (Update), 3.2 Tabel Kontribusi Anggota Tim (Update), Branch : feature/search-alur
- [ ] **Najwan:** Review PR, 3.3 Screenshot Hasil Pengujian Program (Fitur Search), README (Update), 3.2 Tabel Kontribusi Anggota Tim (Update), Branch : feature/search-filter.
- [ ] **Yudhistira:** Fitur Search, 1.5 Algorithmic Thinking (Fitur Search), 3.2 Tabel Kontribusi Anggota Tim (Update), Branch : feature/search-penyaring.

### Progress 7 — 11 Des 2026
- [ ] **Alghi:** Finalisasi kode dan README.
- [ ] **Najwan:** Finalisasi flowchart dan laporan.
- [ ] **Yudhistira:** Fitur Transaksi, screenshot, laporan final.

---

