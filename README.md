# Kasir Café (Console TypeScript)

# Aplikasi Kasir Café (CLI)

- **Kelas / Kelompok:** T1B / Kelompok-4
- **Link Repository:** https://github.com/alghifarii17/UASPemdas
- **Mata Kuliah:** Pemrograman Dasar
- **Dosen Pengampu:** Salnan Ratih Asriningtias, ST., MT.
- **Program Studi:** Teknologi Informasi, Fakultas Vokasi, Universitas Brawijaya
- **Tahun Akademik:** 2026/2027

---

## Deskripsi Aplikasi

Aplikasi berbasis console (terminal) yang dibuat dengan **TypeScript** untuk membantu admin atau kasir sebuah café kecil mengelola daftar menu dan melayani transaksi pembeli. Aplikasi ini merupakan pengembangan dari proyek UTS Aplikasi Kasir Cafe.

**Masalah yang diselesaikan:** pencatatan menu, harga, dan stok secara manual di buku membuat data mudah tercecer, harga dan stok sering tidak sama, pencarian menu lambat, serta perhitungan transaksi (diskon member, pajak, total) rawan salah hitung. Pada proyek UTS, aplikasi hanya menghitung satu transaksi lalu berhenti dan daftar menu tertanam tetap di dalam kode.

**Solusi:** data menu disimpan di memori sebagai *array of object* dan dapat ditambah, ditampilkan, diubah, dihapus, dan dicari (**CRUD + Search**), serta transaksi kasir dihitung otomatis lengkap dengan struk.

> Catatan: data hanya tersimpan di memori selama program berjalan (tanpa database), sehingga kembali ke 6 data awal setiap program dijalankan ulang.

---

## Daftar Fitur

| Menu | Fitur | Penjelasan Singkat |
|------|-------|--------------------|
| `1` | **Create** (tambah menu) | Input nama, ID (otomatis atau diketik), kategori, harga, stok, dan status. Nama dan ID kembar ditolak. |
| `2` | **Read** semua menu | Tabel rapi (No, ID, Nama, Kategori, Harga, Stok, Status) beserta ringkasan total menu, menu siap dijual, dan total nilai stok. Ada pesan jika data kosong. |
| `3` | **Read** detail berdasarkan ID | Menampilkan seluruh informasi satu menu, termasuk harga + pajak dan nilai stok. Ada pesan jika ID kosong atau tidak ditemukan. |
| `4` | **Update** (ubah menu) | Menampilkan nilai lama terlebih dahulu. Tekan **Enter** untuk melewati kolom yang tidak ingin diubah. Validasi tetap berlaku. |
| `5` | **Delete** (hapus menu) | Menampilkan data yang akan dihapus lalu meminta konfirmasi **y/n**. Penghapusan memakai `splice`. |
| `6` | **Search** (cari menu) | Kata kunci nama atau ID (tidak sensitif huruf besar/kecil) dengan filter tambahan: kategori, rentang harga, atau status siap jual. |
| `7` | **Kasir** | Satu transaksi dapat berisi beberapa menu, diskon member menurut metode bayar, pajak 10%, cetak struk, dan stok berkurang otomatis. |
| `0` | Keluar | Menghentikan program. |

**Aturan diskon member (fitur Kasir):**

| Metode pembayaran | Syarat | Diskon |
|-------------------|--------|--------|
| Cash | minimal 5 porsi | 5% |
| QRIS | minimal 5 porsi | 6% |
| Debit | minimal 5 porsi | 7% |
| Kartu Kredit | minimal 3 porsi | 10% |

Diskon hanya berlaku untuk member. Pajak 10% dihitung dari harga setelah diskon.

**Validasi input:**

- Teks tidak boleh kosong dan maksimal 30 karakter.
- Angka harus bilangan bulat dan tidak boleh di bawah nilai minimal.
- Jawaban konfirmasi hanya `y` atau `n`.
- ID hanya huruf dan angka tanpa spasi (maksimal 10 karakter) dan tidak boleh kembar.
- Pilihan menu, filter, dan metode pembayaran di luar rentang ditolak.
- Harga maksimum pada filter tidak boleh lebih kecil dari harga minimum.

---

## Teknologi

- **TypeScript** (dijalankan langsung dengan `tsx`)
- **Node.js** dan **npm**
- Modul bawaan Node.js `readline` untuk input terminal
- **Git & GitHub** untuk kolaborasi (branch, Pull Request, review)

## Struktur Folder

```
UASPemdas/
├── src/
│   └── index.ts          # seluruh kode program
├── docs/
│   └── screenshots/      # tangkapan layar hasil pengujian
├── package.json
├── package-lock.json
├── tsconfig.json
└── README.md
```

---

## Cara Instal

**Prasyarat:** [Node.js](https://nodejs.org/) (disarankan versi LTS terbaru), npm, dan Git.

```bash
# 1. Clone repository
git clone https://github.com/alghifarii17/UASPemdas.git

# 2. Masuk ke folder proyek
cd UASPemdas

# 3. Pasang dependensi
npm install
```

## Cara Menjalankan

```bash
npx tsx src/index.ts
```

Setelah program berjalan, menu utama tampil di terminal. Ketik angka **0 sampai 7** lalu tekan **Enter**.

```
==============================
        KASIR CAFE
==============================
1. Tambah menu      (Create)
2. Lihat semua menu (Read)
3. Detail menu / ID (Read)
4. Ubah menu        (Update)
5. Hapus menu       (Delete)
6. Cari menu        (Search)
7. Kasir / hitung pesanan
0. Keluar
==============================
Pilih menu (0-7):
```

**Data awal (seed):**

| ID | Nama | Kategori | Harga | Stok |
|----|------|----------|-------|------|
| M001 | Milktea | Minuman | Rp15.000 | 20 |
| M002 | Tea | Minuman | Rp10.000 | 30 |
| M003 | Americano | Minuman | Rp15.000 | 25 |
| M004 | Latte | Minuman | Rp16.000 | 15 |
| M005 | Donat | Makanan | Rp5.000 | 40 |
| M006 | Roti Bakar | Makanan | Rp12.000 | 25 |

---

## A. Daftar Anggota & Pembagian Tugas

| No. | Nama Anggota | NIM | Akun GitHub | Tugas dan Tanggung Jawab |
|---|---|---|---|---|
| 1 | Mochavy Amadeo Alghifari  | `263140700111054` | `@alghifarii17` | Bertanggung jawab dalam setup repository (`.gitignore`, `tsconfig.json`, `package.json`), struktur data `Menu` dan seed, fungsi input/validasi, menu utama (loop), serta pengembangan fitur **Read** (semua data dan detail by ID). Laporan: Sampul, 1.1 Deskripsi Masalah, 1.5 Algorithmic Thinking, 3.1 Pemetaan Ketentuan, 3.2  Tabel Kontribusi Anggota Tim (Bukti GitHub). Branch: `feature/validasi-v2`, `feature/create-simpan`, `feature/read-kasus-tepi`, `feature/update-delete-helper`. |
| 2 | Najwan Azhim M | `263140700111042` | `@NajwanAzhimM` | Bertanggung jawab dalam pengembangan readme, pengembangan fitur **Create** dan fitur **Update**, dan fungsi tampilan tabel. Laporan: Bab II Flowchart, 3.2  Tabel Kontribusi Anggota Tim (Bukti GitHub), 3.3 Screenshot Hasil Pengujian Program (Create & READ). Branch: `fondasi-dan-menu-utama`, `feature/create-menu`, `feature/read-detail-id`, `feature/update-menu`. |
| 3 | Yudhistira Prasetyo Aji Padantyo | `263140700111050` | `@yudhistira2207-collab` | Bertanggung jawab dalam pengembangan fitur **Delete** (konfirmasi Y/N), fitur **Search** (kata kunci + filter), dan fitur **Transaksi Kasir**. Laporan: 1.2 Decomposition 1.3 Pattern Recognition, 1.4 Abstraction, 3.2  Tabel Kontribusi Anggota Tim (Bukti GitHub) dan 3.3  Screenshot Hasil Pengujian Program (Menu Utama, UPDATE & DELETE). Branch: `feature/kasir`, `feature/create-input`, `feature/read-semua-data`, `feature/delete-menu`. |

Setiap anggota juga me-review Pull Request anggota lain. Tabel ini diperbarui pada setiap progress.

---

## B. Proposal & Analisis Awal

### 1. Tema & Deskripsi Masalah
* **Tema:** Aplikasi Kasir & Manajemen Menu Café Berbasis Console (TypeScript).
* **Deskripsi Masalah:** Café membutuhkan aplikasi berbasis teks (*command-line*) yang praktis untuk mengelola data menu secara terstruktur (**Create, Read, Update, Delete, Search**) sekaligus memproses transaksi kasir, meliputi diskon member, pajak 10%, pencetakan struk, dan pengurangan stok otomatis. Data disimpan di memori menggunakan *array of object*.

### 2. Identifikasi Entitas & Properti Data
**Entitas Utama: `MenuItem`** (sesuai `interface MenuItem` di `src/index.ts`)
* `id`: `string` — ID unik, contoh `M001` (dibuat otomatis atau diketik pengguna)
* `nama`: `string` — Nama menu (maksimal 30 karakter)
* `kategori`: `string` — Kategori menu (Minuman, Makanan, atau Lainnya)
* `harga`: `number` — Harga satuan dalam rupiah
* `stok`: `number` — Jumlah stok (berkurang saat transaksi)
* `tersedia`: `boolean` — Status menu dijual atau tidak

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
- [ ] **Najwan:** Fitur Create + validasi, 3.3 Screenshot Hasil Pengujian Program (Fitur Create), README (Update), Branch : feature/create-menu.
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
- [ ] **Alghi:** Integrasi dan pengecekan syarat materi.
- [ ] **Najwan:** Review PR.
- [ ] **Yudhistira:** Fitur Search.

### Progress 7 — 11 Des 2026
- [ ] **Alghi:** Finalisasi kode dan README.
- [ ] **Najwan:** Finalisasi flowchart dan laporan.
- [ ] **Yudhistira:** Fitur Transaksi, screenshot, laporan final.

---

## E. Bukti Kontribusi (Pull Request Utama)

| Anggota | Pull Request Utama |
|---------|--------------------|
| **Mochavy Amadeo Alghifari** (@alghifarii17) | [#3](https://github.com/alghifarii17/UASPemdas/pull/3), [#11](https://github.com/alghifarii17/UASPemdas/pull/11), [#16](https://github.com/alghifarii17/UASPemdas/pull/16), [#17](https://github.com/alghifarii17/UASPemdas/pull/17), [#21](https://github.com/alghifarii17/UASPemdas/pull/21), [#27](https://github.com/alghifarii17/UASPemdas/pull/27) |
| **Najwan Azhim Muntazhar** (@NajwanAzhimM) | [#6](https://github.com/alghifarii17/UASPemdas/pull/6), [#13](https://github.com/alghifarii17/UASPemdas/pull/13), [#20](https://github.com/alghifarii17/UASPemdas/pull/20), [#22](https://github.com/alghifarii17/UASPemdas/pull/22), [#26](https://github.com/alghifarii17/UASPemdas/pull/26) |
| **Yudhistira Prasetyo Aji Padantyo** (@yudhistira2207-collab) | [#2](https://github.com/alghifarii17/UASPemdas/pull/2), [#12](https://github.com/alghifarii17/UASPemdas/pull/12), [#15](https://github.com/alghifarii17/UASPemdas/pull/15), [#18](https://github.com/alghifarii17/UASPemdas/pull/18), [#23](https://github.com/alghifarii17/UASPemdas/pull/23), [#25](https://github.com/alghifarii17/UASPemdas/pull/25) |

Riwayat lengkap dapat dilihat pada halaman [Commits](https://github.com/alghifarii17/UASPemdas/commits/main), [Pull Requests](https://github.com/alghifarii17/UASPemdas/pulls?q=is%3Apr), dan **Insights > Contributors** di repository ini.

---

## F. Screenshot Hasil Pengujian

### Flowchart alur menu utama

![Flowchart menu utama](docs/screenshots/00-flowchart-menu-utama.png)

### Menu utama, Kasir, dan keluar program

Kasir saat menu tidak tersedia atau ID tidak ditemukan:

![Kasir menu tidak tersedia](docs/screenshots/01-menu-utama-kasir-menu-tidak-tersedia.png)

Transaksi Kasir dan struk pembelian:

![Struk pembelian](docs/screenshots/02-kasir-struk-pembelian.png)

Keluar dari program:

![Keluar program](docs/screenshots/03-keluar-program.png)

### Create (tambah menu dan validasi)

Berhasil menambah menu:

![Create berhasil](docs/screenshots/04-create-berhasil.png)

Ditolak karena nama menu sudah ada:

![Create nama kembar](docs/screenshots/05-create-nama-kembar.png)

### Read (tampil semua data dan detail by ID)

Tabel seluruh menu beserta ringkasan:

![Read semua data](docs/screenshots/06-read-semua-data.png)

Detail satu menu berdasarkan ID:

![Read detail ID](docs/screenshots/07-read-detail-id.png)

ID tidak ditemukan:

![Read ID tidak ditemukan](docs/screenshots/08-read-id-tidak-ditemukan.png)

### Update (ubah menu)

![Update menu](docs/screenshots/09-update-menu.png)

### Delete (hapus menu dengan konfirmasi y/n)

![Delete menu](docs/screenshots/10-delete-menu.png)

### Search (kata kunci dan filter tambahan)

Tanpa filter tambahan:

![Search tanpa filter](docs/screenshots/11-search-tanpa-filter.png)

Filter kategori:

![Search kategori](docs/screenshots/12-search-filter-kategori.png)

Filter rentang harga:

![Search harga](docs/screenshots/13-search-filter-harga.png)

Filter status siap jual:

![Search status](docs/screenshots/14-search-filter-status.png)

---

## Dokumentasi

Laporan lengkap (Computational Thinking, flowchart, pemetaan ketentuan project, dan tabel kontribusi) tersedia pada berkas **Laporan UAS Pemrograman Dasar Kelompok 4 T1B**.