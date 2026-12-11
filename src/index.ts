// Fondasi Bersama
// @ts-ignore
import * as readline from "readline";  //modul bawaan Node.js untuk membaca input dari terminal
declare const process: any; //mendeklarasikan objek process (dipakai untuk process.stdin dan process.exit)

//membuat antarmuka baca/tulis terminal
const rl = readline.createInterface({ 
    input: process.stdin, // sumber input: keyboard
    output: process.stdout, // tujuan output: layar terminal
});

// iterator baris: dipakai agar setiap pertanyaan bisa ditunggu dengan await
const iteratorBaris = rl[Symbol.asyncIterator]();

// struktur data satu menu
interface MenuItem {
    id: string;  // kode unik menu, contoh M001
    nama: string; // nama menu
    kategori: string; // Minuman / Makanan / Lainnya
    harga: number; // harga satuan dalam rupiah
    stok: number; // jumlah persediaan
    tersedia: boolean; // true bila menu aktif dijual
}

const PAJAK: number = 0.1;  // pajak 10% (nilai tetap, memakai const)
const MAKS_NAMA: number = 30; // panjang maksimal nama/teks (nilai tetap)

// data awal (seed) disimpan di array di dalam memori
const daftarMenu: MenuItem[] = [
    { id: "M001", nama: "Milktea", kategori: "Minuman", harga: 15000, stok: 20, tersedia: true },
    { id: "M002", nama: "Tea", kategori: "Minuman", harga: 10000, stok: 30, tersedia: true },
    { id: "M003", nama: "Americano", kategori: "Minuman", harga: 15000, stok: 25, tersedia: true },
    { id: "M004", nama: "Latte", kategori: "Minuman", harga: 16000, stok: 15, tersedia: true },
    { id: "M005", nama: "Donat", kategori: "Makanan", harga: 5000, stok: 40, tersedia: true },
    { id: "M006", nama: "Roti Bakar", kategori: "Makanan", harga: 12000, stok: 25, tersedia: true },
];

let nomorUrut: number = daftarMenu.length; // penghitung untuk membuat ID otomatis (berubah, memakai let)

// Fungsi: menampilkan pertanyaan lalu menunggu jawaban user (mengembalikan teks tanpa spasi tepi)
async function tanya(pertanyaan: string): Promise<string> {
    rl.setPrompt(pertanyaan); // mengatur teks pertanyaan
    rl.prompt(); // menampilkan pertanyaan di layar
    const hasil = await iteratorBaris.next();  // menunggu user menekan Enter

    // IF : jika input sudah berakhir (misal Ctrl+D), program dihentikan dengan rapi
    if (hasil.done) {
        console.log("\nInput berakhir. Program dihentikan."); // memberi tahu program berhenti
        process.exit(0); // keluar dari program
    }
    return String(hasil.value ?? "").trim(); // mengembalikan jawaban tanpa spasi di tepi
}

// Fungsi: mengubah angka menjadi format rupiah, contoh 15000 -> Rp15.000 (dibulatkan ke rupiah)
function formatRupiah(angka: number): string {
    // findIndex mencari elemen pertama yang ID-nya sama (huruf besar/kecil diabaikan)
    return "Rp" + angka.toLocaleString("id-ID");
}

// Fungsi: mencari posisi (indeks) menu berdasarkan ID, hasil -1 jika tidak ketemu
function cariIndeksById(id: string): number {
    // findIndex mencari elemen pertama yang ID-nya sama (huruf besar/kecil diabaikan)
    return daftarMenu.findIndex((menu) => menu.id === id.toUpperCase());
}

// Fungsi: membuat ID baru yang dijamin belum dipakai (pencegahan duplikasi ID)
function buatIdBaru(): string {
    let idBaru: string = ""; // menampung ID yang akan dibuat
    let ulangi: boolean = true; // penanda apakah pembuatan ID perlu diulang
    // WHILE : terus membuat ID sampai ketemu yang belum ada di daftar
    while (ulangi) {
        nomorUrut += 1; // compound: nomor urut naik 1
        idBaru = "M" + String(nomorUrut).padStart(3, "0"); // contoh: M007
        ulangi = cariIndeksById(idBaru) !== -1; // ulangi jika ID ternyata sudah ada
    }
    return idBaru; // mengembalikan ID unik
}

// Fungsi: membaca teks wajib isi (tidak boleh kosong). Jika nilaiLama diisi,
// menekan Enter tanpa mengetik berarti "pakai nilai lama" (dipakai saat Update)
async function bacaTeks(pertanyaan: string, nilaiLama: string = ""): Promise<string> {
    let hasil: string = ""; // menampung teks yang valid
    let valid: boolean = false; // penanda apakah input sudah valid
    // DO...WHILE : minta input minimal sekali, ulangi sampai valid
    do {
        const masukan: string = await tanya(pertanyaan); // membaca jawaban user
        // IF 1 : Enter kosong saat Update berarti memakai nilai lama
        if (masukan === "" && nilaiLama !== "") {
            hasil = nilaiLama; // memakai nilai lama sebagai hasil
            valid = true; // menandai input sudah valid
        } else if (masukan === "" || masukan.length > MAKS_NAMA) {
            // IF 2 (majemuk, operator ||) : tolak teks kosong atau terlalu panjang
            console.log("Input tidak boleh kosong dan maksimal " + MAKS_NAMA + " karakter.");
        } else {
            hasil = masukan; // input sudah benar
            valid = true;
        }
    } while (!valid); // operator logika ! : ulangi selama belum valid
    return hasil; // mengembalikan teks valid
}

// Fungsi: membaca angka bulat >= nilaiMin. Jika nilaiLama bukan null, Enter kosong
// berarti memakai nilai lama (dipakai saat Update)
async function bacaAngka(
    pertanyaan: string, // teks pertanyaan yang ditampilkan
    nilaiMin: number, // nilai terkecil yang diizinkan
    nilaiLama: number | null = null // nilai lama (null bila bukan sedang Update)
): Promise<number> {
    let hasil: number = 0; // menampung angka yang valid
    let valid: boolean = false; // penanda apakah input sudah valid
    // WHILE : ulangi pertanyaan sampai user memasukkan angka yang benar
    while (!valid) {
        const masukan: string = await tanya(pertanyaan); // membaca jawaban user
        // IF 3 : Enter kosong saat Update berarti memakai nilai lama
        if (masukan === "" && nilaiLama !== null) {
            return nilaiLama; // keluar dari fungsi dengan nilai lama
        }
        const angka: number = Number(masukan); // mengubah teks menjadi angka
        // IF 4 (rantai if/else if) : memeriksa angka tidak valid satu per satu
        if (masukan === "" || isNaN(angka)) {
            console.log("Input harus berupa angka."); // bukan angka / NaN
        } else if (angka < nilaiMin) {
            console.log("Nilai minimal adalah " + nilaiMin + "."); // terlalu kecil / negatif
        } else if (angka % 1 !== 0) {
            console.log("Input harus bilangan bulat (tanpa koma)."); // ada pecahan
        } else {
            hasil = angka; // angka sudah benar
            valid = true;
        }
    }
    return hasil; // mengembalikan angka valid
}

// Fungsi: membaca jawaban Y/N. Jika nilaiLama bukan null, Enter kosong = nilai lama
async function bacaYaTidak(pertanyaan: string, nilaiLama: boolean | null = null): Promise<boolean> {
    let hasil: boolean = false; // menampung jawaban (true = ya)
    let valid: boolean = false; // penanda apakah jawaban sudah valid
    // WHILE : ulangi sampai user menjawab y atau n
    while (!valid) {
        const masukan: string = (await tanya(pertanyaan)).toLowerCase(); // jawaban huruf kecil
        // IF 5 : Enter kosong memakai nilai lama (jika ada)
        if (masukan === "" && nilaiLama !== null) {
            hasil = nilaiLama; // memakai nilai lama sebagai hasil
            valid = true; // menandai input sudah valid
        } else if (masukan === "y") {
            hasil = true; // jawaban ya
            valid = true;
        } else if (masukan === "n") {
            hasil = false; // jawaban tidak
            valid = true;
        } else {
            console.log("Jawab dengan y (ya) atau n (tidak)."); // jawaban lain ditolak
        }
    }
    return hasil; // mengembalikan jawaban
}

// Fungsi: mengubah kode kategori (1-3) menjadi nama kategori
function ambilNamaKategori(kode: number): string {
    let nama: string = ""; // menampung nama kategori hasil pilihan
    // SWITCH 1 : memilih nama kategori sesuai kode yang dipilih user
    switch (kode) {
        case 1:
            nama = "Minuman"; // kode 1 = Minuman
            break; // keluar dari switch
        case 2:
            nama = "Makanan"; // kode 2 = Makanan
            break; // keluar dari switch
        case 3:
            nama = "Lainnya"; // kode 3 = Lainnya
            break; // keluar dari switch
        default:
            nama = "Lainnya"; // kode di luar 1-3 dianggap Lainnya
            break; // keluar dari switch
    }
    return nama; // mengembalikan nama kategori
}

// Fungsi: membaca pilihan kategori (1-3) dan mengembalikan nama kategorinya
async function bacaKategori(nilaiLama: string = ""): Promise<string> {
    console.log("Kategori: 1. Minuman  2. Makanan  3. Lainnya"); // menampilkan pilihan
    // meminta kode 1-3; Enter kosong dipakai saat Update untuk mempertahankan kategori lama
    const kode: number = await bacaAngka(
        "Pilih kategori (1-3)" + (nilaiLama !== "" ? " [Enter = " + nilaiLama + "]" : "") + ": ", // teks pertanyaan (disertai petunjuk Enter saat Update)
        1, // nilai kode minimal adalah 1
        nilaiLama !== "" ? 0 : null // 0 berarti Enter kosong diperbolehkan (Update)
    );
    // IF 6 : kode 0 berarti user menekan Enter (pakai kategori lama)
    if (kode === 0) {
        return nilaiLama; // mengembalikan kategori lama
    }
    // IF 7 : kode di atas 3 tidak ada pilihannya, dianggap kategori Lainnya
    if (kode > 3) {
        console.log("Kode di atas 3 dianggap kategori Lainnya."); // memberi tahu bahwa kode di atas 3 dianggap Lainnya
    }
    return ambilNamaKategori(kode); // mengubah kode menjadi nama kategori
}

// FONDASI PERHITUNGAN DAN FITUR KASIR (PENGEMBANGAN DARI UTS)

// Fungsi (mengembalikan nilai hitung): subtotal = harga satuan x jumlah
function hitungSubtotal(harga: number, jumlah: number): number {
    return harga * jumlah; // operator aritmatika *
}

// Fungsi (mengembalikan nilai hitung): besar diskon dalam rupiah.
// Diskon hanya untuk member, persentasenya ditentukan metode pembayaran.
function hitungDiskon(subtotal: number, jumlah: number, member: boolean, metode: number): number {
    let persen: number = 0; // persentase diskon, awalnya 0
    //  (tingkat 1) : diskon hanya berlaku untuk member
    if (member) {
        // SWITCH 2 (tingkat 2) : persentase diskon menurut metode pembayaran
        switch (metode) {
            case 1: // Cash
                // IF 22 (tingkat 3) : diskon 5% jika beli minimal 5
                if (jumlah >= 5) {
                    persen = 5; // menetapkan diskon 5%
                }
                break; // keluar dari switch
            case 2: // QRIS
                if (jumlah >= 5) {
                    persen = 6; // diskon 6% jika beli minimal 5
                }
                break; // keluar dari switch
            case 3: // Debit
                if (jumlah >= 5) {
                    persen = 7; // diskon 7% jika beli minimal 5
                }
                break; // keluar dari switch
            case 4: // Kartu Kredit
                if (jumlah >= 3) {
                    persen = 10; // diskon 10% jika beli minimal 3
                }
                break; // keluar dari switch
            default:
                persen = 0; // metode lain tidak mendapat diskon
                break; // keluar dari switch
        }
    }
    let potongan: number = subtotal; // mulai dari subtotal
    potongan *= persen; // compound *= : dikali persen
    potongan /= 100; // compound /= : dibagi 100 menjadi rupiah
    return potongan; // mengembalikan besar diskon
}

// Fungsi (mengembalikan nilai hitung): pajak 10% dari harga setelah diskon
function hitungPajak(subtotal: number, diskon: number): number {
    return (subtotal - diskon) * PAJAK; // operator aritmatika - dan *
}

// KASIR : menghitung pesanan memakai data menu, lalu mencetak struk
async function hitungPesanan(): Promise<void> {
    console.log("\n=== KASIR: HITUNG PESANAN ==="); // menampilkan judul fitur
    const menuTersedia: MenuItem[] = daftarMenu.filter((menu) => menu.tersedia && menu.stok > 0); // hanya menu siap jual
    // IF 23 : pesan jika tidak ada menu yang bisa dijual
    if (menuTersedia.length === 0) {
        console.log("Belum ada menu yang tersedia untuk dijual."); // memberi tahu bahwa tidak ada menu siap jual
        return;
    }
    const namaPembeli: string = await bacaTeks("Nama pembeli: "); // nama pembeli untuk struk
    console.log("Menu yang tersedia:");
    // forEach : mencetak satu baris untuk setiap menu yang tersedia
    menuTersedia.forEach((menu) => {
        console.log("  " + menu.id + " - " + menu.nama + " (" + formatRupiah(menu.harga) + ", stok " + menu.stok + ")"); // mencetak ID, nama, harga, dan stok menu
    });
    const id: string = await tanya("Masukkan ID menu yang dipesan: "); // membaca ID menu yang dipesan
    const menu: MenuItem | undefined = menuTersedia.find((item) => item.id === id.toUpperCase()); // mencari di menu siap jual
    // IF 24 : pesan jika ID tidak ada di daftar menu tersedia
    if (menu === undefined) {
        console.log("Menu tidak ditemukan atau sedang tidak tersedia."); // memberi tahu bahwa menu tidak ditemukan
        return;
    }
    const jumlah: number = await bacaAngka("Jumlah pesanan (minimal 1): ", 1); // jumlah beli
    // IF 25 : stok harus mencukupi
    if (jumlah > menu.stok) {
        console.log("Stok tidak cukup. Stok " + menu.nama + " tinggal " + menu.stok + "."); // memberi tahu bahwa stok kurang
        return;
    }
    const member: boolean = await bacaYaTidak("Apakah pembeli member? (y/n): "); // status member
    console.log("Metode pembayaran: 1. Cash  2. QRIS  3. Debit  4. Kartu Kredit");
    // metode pembayaran harus 1 sampai 4 (di atas 4 diulang)
    let metode: number = await bacaAngka("Pilih metode (1-4): ", 1);
    // WHILE : ulangi jika metode di atas 4 (tidak ada pilihan tersebut)
    while (metode > 4) {
        console.log("Metode hanya 1 sampai 4."); // memberi tahu bahwa metode tidak ada
        metode = await bacaAngka("Pilih metode (1-4): ", 1); // membaca ulang metode pembayaran
    }
    const subtotal: number = hitungSubtotal(menu.harga, jumlah); // harga x jumlah
    const diskon: number = hitungDiskon(subtotal, jumlah, member, metode); // diskon member
    const pajak: number = hitungPajak(subtotal, diskon); // pajak 10%
    let total: number = subtotal; // total dimulai dari subtotal
    total -= diskon; // compound -= : dikurangi diskon
    total += pajak; // compound += : ditambah pajak
    total = Math.round(total); // pembulatan ke rupiah terdekat
    console.log("Total belanja: " + formatRupiah(total));
    const uangBayar: number = await bacaAngka("Uang yang dibayar: ", 0); // uang dari pembeli
    // IF 26 : jika uang kurang, transaksi dibatalkan dan stok tidak berubah
    if (uangBayar < total) {
        console.log("Uang Anda kurang " + formatRupiah(total - uangBayar) + ". Transaksi dibatalkan."); // memberi tahu kekurangan uang
        return;
    }
    const garis: string = "=".repeat(43); // garis pemisah struk
    console.log("\n" + garis);
    console.log("           STRUK PEMBELIAN CAFE"); // judul struk
    console.log(garis); // garis struk
    console.log("Nama     : " + namaPembeli); // mencetak nama pembeli
    console.log("Menu     : " + menu.nama); // mencetak nama menu
    console.log("Jumlah   : " + jumlah); // mencetak jumlah
    console.log("Subtotal : " + formatRupiah(subtotal)); // mencetak subtotal
    console.log("Diskon   : " + formatRupiah(diskon)); // mencetak diskon
    console.log("Pajak    : " + formatRupiah(pajak)); // mencetak pajak
    console.log("Total    : " + formatRupiah(total)); // mencetak total
    const hargaPerItem: number = total / jumlah; // operator aritmatika / : harga rata-rata per item
    console.log("Per item : " + formatRupiah(Math.round(hargaPerItem))); // mencetak harga per item (dibulatkan)
    console.log("Dibayar  : " + formatRupiah(uangBayar)); // mencetak uang dibayar
    console.log("Kembalian: " + formatRupiah(uangBayar - total)); // uang berlebih dikembalikan
    console.log(garis);
    console.log("Terima kasih telah berbelanja di cafe kami!"); // ucapan terima kasih
    menu.stok -= jumlah; // compound -= : stok berkurang sesuai jumlah terjual
    // IF 27 : jika stok habis, status menu otomatis menjadi tidak tersedia
    if (menu.stok === 0) {
        menu.tersedia = false; // mengubah status menu menjadi tidak tersedia
    }
}
// FITUR READ (PROGRESS 4)
// Fungsi: memeriksa apakah data menu masih kosong
function cekDataKosong(): boolean {
    return daftarMenu.length === 0; // operator perbandingan === : true jika array tidak berisi data
}
// Fungsi: menentukan teks status sebuah menu
function ambilStatusMenu(menu: MenuItem): string {
    let status: string = ""; // menampung teks status hasil pengecekan
    // IF 8 (rantai if/else if/else dengan operator !) : urutan dari kondisi paling berat
    if (!menu.tersedia) {
        status = "Nonaktif"; // menu dimatikan oleh admin
    } else if (menu.stok === 0) {
        status = "Habis"; // menu aktif tetapi stok nol
    } else if (menu.stok <= 5) {
        status = "Hampir habis"; // stok tinggal sedikit
    } else {
        status = "Tersedia"; // stok aman
    }
    return status; // mengembalikan teks status
}
// Fungsi (mengembalikan nilai hitung): menghitung jumlah menu yang siap dijual
function hitungJumlahTersedia(): number {
    let jumlah: number = 0; // penghitung menu siap jual
    // FOR...OF : menelusuri setiap menu pada array tanpa memakai indeks
    for (const menu of daftarMenu) {
        // IF 9 (majemuk, operator &&) : siap jual jika aktif dan stok masih ada
        if (menu.tersedia && menu.stok > 0) {
            jumlah += 1; // compound += : tambah satu menu siap jual
        }
    }
    return jumlah; // mengembalikan jumlah menu siap jual
}
// Fungsi (mengembalikan nilai hitung): total nilai persediaan seluruh menu (harga x stok)
function hitungTotalNilaiStok(): number {
    let total: number = 0; // penampung total nilai persediaan
    // FOR...OF : menjumlahkan nilai stok tiap menu
    for (const menu of daftarMenu) {
        total += hitungSubtotal(menu.harga, menu.stok); // compound += : memakai fungsi hitungSubtotal
    }
    return total; // mengembalikan total nilai persediaan
}
// Fungsi (void): mencetak ringkasan data menu di bawah tabel
function cetakRingkasanMenu(): void {
    const jumlahSemua: number = daftarMenu.length; // jumlah seluruh menu
    const jumlahSiap: number = hitungJumlahTersedia(); // jumlah menu siap jual
    console.log("Total menu       : " + jumlahSemua + " item"); // mencetak jumlah seluruh menu
    console.log("Siap dijual      : " + jumlahSiap + " item"); // mencetak jumlah menu siap jual
    console.log("Tidak siap dijual: " + (jumlahSemua - jumlahSiap) + " item"); // operator aritmatika - : sisanya
    console.log("Total nilai stok : " + formatRupiah(hitungTotalNilaiStok())); // mencetak total nilai persediaan
}
// Fungsi: merapikan teks agar selalu selebar kolom tertentu (rata kiri, dipotong bila terlalu panjang)
function padKanan(teks: string, lebar: number): string {
    // IF 10 : potong teks jika melebihi lebar kolom
    if (teks.length >= lebar) {
        return teks.substring(0, lebar); // memotong teks sesuai lebar
    }
    return teks + " ".repeat(lebar - teks.length); // menambah spasi di kanan
}
// Fungsi: merapikan teks agar selalu selebar kolom tertentu (rata kanan, dipakai untuk angka)
function padKiri(teks: string, lebar: number): string {
    return teks.padStart(lebar, " "); // menambah spasi di kiri sampai selebar kolom
}
// Fungsi (void): mencetak tabel rapi untuk daftar menu apa pun (dipakai fitur Read semua data dan Search)
function cetakTabelMenu(daftar: MenuItem[]): void {
    const garis: string = "-".repeat(88); // garis pemisah tabel
    console.log(garis);
    console.log(
        padKanan("No", 3) + " " + padKanan("ID", 6) + " " + padKanan("Nama", MAKS_NAMA) + " " +
        padKanan("Kategori", 9) + " " + padKiri("Harga", 10) + " " + padKiri("Stok", 5) + "  " + "Status"
    ); // mencetak judul kolom tabel
    console.log(garis);
    // FOR : menelusuri array dengan indeks supaya nomor urut bisa dicetak
    for (let i = 0; i < daftar.length; i++) {
        const menu: MenuItem = daftar[i]; // mengambil menu pada posisi ke-i
        console.log(
            padKanan(String(i + 1), 3) + " " + padKanan(menu.id, 6) + " " + padKanan(menu.nama, MAKS_NAMA) + " " +
            padKanan(menu.kategori, 9) + " " + padKiri(formatRupiah(menu.harga), 10) + " " +
            padKiri(String(menu.stok), 5) + "  " + ambilStatusMenu(menu)
        ); // mencetak satu baris data menu
    }
    console.log(garis);
}
// READ (semua data): menampilkan seluruh menu dalam bentuk tabel rapi
function tampilkanSemuaMenu(): void {
    console.log("\n=== DAFTAR SEMUA MENU ==="); // menampilkan judul fitur
    // IF 11 : pesan khusus jika data masih kosong (kasus tepi)
    if (cekDataKosong()) {
        console.log("Data menu masih kosong. Tambahkan menu lebih dulu lewat pilihan 1."); // memberi tahu data kosong
        return; // keluar dari fungsi
    }
    cetakTabelMenu(daftarMenu); // mencetak seluruh data dengan fungsi tabel yang bisa dipakai ulang
    cetakRingkasanMenu(); // memanggil fungsi ringkasan
}
// READ (detail by ID): menampilkan seluruh informasi satu menu berdasarkan ID
async function tampilkanDetailMenu(): Promise<void> {
    console.log("\n=== DETAIL MENU BERDASARKAN ID ==="); // menampilkan judul fitur
    // IF 12 : pesan khusus jika data masih kosong (kasus tepi)
    if (cekDataKosong()) {
        console.log("Data menu masih kosong. Tambahkan menu lebih dulu lewat pilihan 1."); // memberi tahu data kosong
        return; // keluar dari fungsi
    }
    const id: string = (await tanya("Masukkan ID menu: ")).toUpperCase(); // membaca ID, dijadikan huruf besar
    // IF 13 : ID tidak boleh kosong
    if (id === "") {
        console.log("ID tidak boleh kosong."); // pesan validasi input kosong
        return; // keluar dari fungsi
    }
    const indeks: number = cariIndeksById(id); // findIndex : mencari posisi menu, -1 jika tidak ada
    // IF 14 : pesan khusus jika ID tidak ditemukan (kasus tepi)
    if (indeks === -1) {
        console.log("Menu dengan ID " + id + " tidak ditemukan."); // memberi tahu ID tidak ada
        return; // keluar dari fungsi
    }
    const menu: MenuItem = daftarMenu[indeks]; // mengambil data menu pada posisi yang ditemukan
    let hargaPlusPajak: number = menu.harga; // mulai dari harga satuan
    hargaPlusPajak += menu.harga * PAJAK; // compound += : ditambah pajak 10%
    const garis: string = "=".repeat(43); // garis pemisah tampilan detail
    console.log(garis);
    console.log("ID            : " + menu.id); // mencetak ID menu
    console.log("Nama          : " + menu.nama); // mencetak nama menu
    console.log("Kategori      : " + menu.kategori); // mencetak kategori menu
    console.log("Harga         : " + formatRupiah(menu.harga)); // mencetak harga satuan
    console.log("Harga + pajak : " + formatRupiah(Math.round(hargaPlusPajak))); // mencetak harga setelah pajak
    console.log("Stok          : " + menu.stok); // mencetak stok
    console.log("Nilai stok    : " + formatRupiah(hitungSubtotal(menu.harga, menu.stok))); // harga x stok
    console.log("Status        : " + ambilStatusMenu(menu)); // memakai fungsi ambilStatusMenu
    console.log(garis);
}

// FITUR CREATE / TAMBAH MENU (PROGRESS 3)

// Fungsi: membaca ID menu baru. Enter = ID dibuat otomatis, atau user boleh mengetik ID sendiri.
// ID yang diketik divalidasi: hanya huruf/angka, maksimal 10 karakter, dan tidak boleh kembar.
async function bacaIdBaru(): Promise<string> {
    let idHasil: string = ""; // menampung ID yang sudah valid
    let valid: boolean = false; // penanda apakah ID sudah valid
    // WHILE : ulangi pertanyaan sampai ID yang dimasukkan valid
    while (!valid) {
        const masukan: string = (await tanya("ID menu (Enter = otomatis): ")).toUpperCase(); // membaca ID, dijadikan huruf besar
        // IF 33 : Enter kosong berarti ID dibuat otomatis (dijamin unik oleh buatIdBaru)
        if (masukan === "") {
            idHasil = buatIdBaru(); // membuat ID otomatis yang belum dipakai
            valid = true; // menandai ID sudah valid
        } else if (masukan.length > 10 || !/^[A-Z0-9]+$/.test(masukan)) {
            // IF 34 (majemuk, operator || dan !) : tolak ID terlalu panjang atau berisi spasi/simbol
            console.log("ID hanya boleh huruf dan angka tanpa spasi, maksimal 10 karakter."); // pesan format ID salah
        } else if (cariIndeksById(masukan) !== -1) {
            // IF 35 : tolak ID yang sudah dipakai menu lain (pencegahan duplikasi ID)
            console.log("ID " + masukan + " sudah dipakai menu lain. Gunakan ID yang berbeda."); // pesan ID kembar
        } else {
            idHasil = masukan; // ID yang diketik sudah benar dan belum dipakai
            valid = true; // menandai ID sudah valid
        }
    }
    return idHasil; // mengembalikan ID yang valid
}
// CREATE : menambah menu baru ke array daftarMenu
async function tambahMenu(): Promise<void> {
    console.log("\n=== TAMBAH MENU BARU ==="); // menampilkan judul fitur
    const nama: string = await bacaTeks("Nama menu: "); // nama wajib diisi (tidak kosong, maksimal 30 karakter)
    // some : memeriksa apakah sudah ada menu dengan nama yang sama (huruf besar/kecil diabaikan)
    const namaKembar: boolean = daftarMenu.some((menu) => menu.nama.toLowerCase() === nama.toLowerCase());
    // IF 36 : menolak nama yang sudah dipakai menu lain
    if (namaKembar) {
        console.log("Gagal: menu dengan nama tersebut sudah ada."); // pesan nama kembar
        return; // batal menambah data
    }
    const id: string = await bacaIdBaru(); // ID unik (otomatis atau diketik user), ditanya setelah nama lolos
    const kategori: string = await bacaKategori(); // memilih kategori 1-3
    const harga: number = await bacaAngka("Harga (Rp, minimal 1): ", 1); // harga tidak boleh 0/negatif/pecahan
    const stok: number = await bacaAngka("Stok awal (minimal 0): ", 0); // stok boleh 0 tapi tidak negatif
    const tersedia: boolean = await bacaYaTidak("Menu tersedia untuk dijual? (y/n): "); // status menu
       // membuat objek menu baru sesuai bentuk MenuItem
    const menuBaru: MenuItem = { id: id, nama: nama, kategori: kategori, harga: harga, stok: stok, tersedia: tersedia };
    daftarMenu.push(menuBaru); // push : menambah menu baru ke akhir array
    console.log("Berhasil menambah menu dengan ID " + menuBaru.id + "."); // memberi tahu bahwa data tersimpan
    console.log("  " + menuBaru.id + " - " + menuBaru.nama + " (" + menuBaru.kategori + ", " + formatRupiah(menuBaru.harga) + ", stok " + menuBaru.stok + ")"); // ringkasan data yang baru ditambahkan
}
// FITUR UPDATE & DELETE (PROGRESS 5)
// Fungsi (void): mencetak seluruh isi satu menu (dipakai untuk "nilai lama" dan konfirmasi hapus)
function cetakDetailMenu(menu: MenuItem): void {
    console.log("  ID       : " + menu.id); // mencetak ID
    console.log("  Nama     : " + menu.nama); // mencetak nama
    console.log("  Kategori : " + menu.kategori); // mencetak kategori
    console.log("  Harga    : " + formatRupiah(menu.harga)); // mencetak harga
    console.log("  Stok     : " + menu.stok); // mencetak stok
    console.log("  Dijual   : " + (menu.tersedia ? "Ya" : "Tidak")); // mencetak pilihan tersedia
    console.log("  Status   : " + ambilStatusMenu(menu)); // memakai fungsi status milik Progress 4
}

// Fungsi (mengembalikan nilai hitung): menampilkan daftar ID, meminta ID, lalu mengembalikan
// posisi menu di array. Hasil -1 berarti proses harus dibatalkan (data kosong / ID salah).
async function pilihIndeksMenu(judul: string): Promise<number> {
    console.log("\n=== " + judul + " ==="); // menampilkan judul fitur
    // IF 15 : pesan khusus jika data masih kosong (kasus tepi)
    if (cekDataKosong()) {
        console.log("Data menu masih kosong. Tambahkan menu lebih dulu lewat pilihan 1."); // memberi tahu data kosong
        return -1; // sinyal batal
    }
    console.log("Daftar menu:");
    // forEach : mencetak ID dan nama tiap menu agar user mudah memilih
    daftarMenu.forEach((menu) => {
        console.log("  " + menu.id + " - " + menu.nama); // mencetak satu baris pilihan
    });
    const id: string = (await tanya("Masukkan ID menu: ")).toUpperCase(); // membaca ID, dijadikan huruf besar
    // IF 16 : ID tidak boleh kosong
    if (id === "") {
        console.log("ID tidak boleh kosong."); // pesan validasi input kosong
        return -1; // sinyal batal
    }
    const indeks: number = cariIndeksById(id); // findIndex : mencari posisi menu, -1 jika tidak ada
    // IF 17 : pesan khusus jika ID tidak ditemukan
    if (indeks === -1) {
        console.log("Menu dengan ID " + id + " tidak ditemukan."); // memberi tahu ID tidak ada
    }
    return indeks; // mengembalikan posisi menu (atau -1)
}
// UPDATE : mengubah data menu berdasarkan ID. Enter = kolom tidak diubah (nilai lama dipakai).
// Data baru disimpan setelah SEMUA input valid, jadi jika dibatalkan data tetap utuh.
async function ubahMenu(): Promise<void> {
    const indeks: number = await pilihIndeksMenu("UBAH MENU"); // mendapat posisi menu yang akan diubah
    // IF 18 : batal jika data kosong / ID tidak ditemukan / ID kosong
    if (indeks === -1) {
        return; // keluar dari fungsi
    }
    const menu: MenuItem = daftarMenu[indeks]; // mengambil objek menu yang akan diubah
    console.log("Data saat ini:"); // judul nilai lama
    cetakDetailMenu(menu); // menampilkan nilai lama terlebih dahulu
    console.log("Tekan Enter pada kolom yang tidak ingin diubah."); // petunjuk melewati kolom

    const namaBaru: string = await bacaTeks("Nama baru [" + menu.nama + "]: ", menu.nama); // Enter = nama lama
    // some : cek nama kembar dengan menu lain (menu yang sedang diubah tidak ikut dibandingkan)
    const namaKembar: boolean = daftarMenu.some(
        (item, i) => i !== indeks && item.nama.toLowerCase() === namaBaru.toLowerCase()
    );
    // IF 19 (majemuk di dalam some) : menolak nama yang sudah dipakai menu lain
    if (namaKembar) {
        console.log("Gagal: menu lain dengan nama tersebut sudah ada. Data tidak berubah."); // pesan nama kembar
        return; // batal mengubah data
    }
    const kategoriBaru: string = await bacaKategori(menu.kategori); // Enter = kategori lama
    const hargaBaru: number = await bacaAngka("Harga baru [" + menu.harga + "] (minimal 1): ", 1, menu.harga); // Enter = harga lama
    const stokBaru: number = await bacaAngka("Stok baru [" + menu.stok + "] (minimal 0): ", 0, menu.stok); // Enter = stok lama
    const tersediaBaru: boolean = await bacaYaTidak(
        "Tersedia untuk dijual? (y/n) [" + (menu.tersedia ? "y" : "n") + "]: ", menu.tersedia
    ); // Enter = status lama

    // IF 20 (majemuk, operator &&) : jika tidak ada satu pun nilai yang berbeda, tidak perlu menyimpan
    if (
        namaBaru === menu.nama && kategoriBaru === menu.kategori && hargaBaru === menu.harga &&
        stokBaru === menu.stok && tersediaBaru === menu.tersedia
    ) {
        console.log("Tidak ada perubahan. Data tetap seperti semula."); // pesan tanpa perubahan
        return; // keluar dari fungsi
    }
    menu.nama = namaBaru; // menyimpan nama baru
    menu.kategori = kategoriBaru; // menyimpan kategori baru
    menu.harga = hargaBaru; // menyimpan harga baru
    menu.stok = stokBaru; // menyimpan stok baru
    menu.tersedia = tersediaBaru; // menyimpan status baru
    console.log("Berhasil mengubah menu " + menu.id + ". Data terbaru:"); // memberi tahu data tersimpan
    cetakDetailMenu(menu); // menampilkan data setelah diubah
}
// DELETE : menghapus menu berdasarkan ID, dengan konfirmasi y/n
async function hapusMenu(): Promise<void> {
    const indeks: number = await pilihIndeksMenu("HAPUS MENU"); // mendapat posisi menu yang akan dihapus
    // IF 28 : batal jika data kosong / ID tidak ditemukan / ID kosong
    if (indeks === -1) {
        return; // keluar dari fungsi
    }
    const menu: MenuItem = daftarMenu[indeks]; // mengambil objek menu yang akan dihapus
    console.log("Data yang akan dihapus:"); // judul data yang dipilih
    cetakDetailMenu(menu); // menampilkan data agar user yakin
    const yakin: boolean = await bacaYaTidak("Yakin menghapus menu ini? (y/n): "); // konfirmasi y/n
    // IF 29 (operator !) : jika user menjawab n, data tidak dihapus
    if (!yakin) {
        console.log("Penghapusan dibatalkan. Data tidak berubah."); // pesan batal
        return; // keluar dari fungsi
    }
    const dihapus: MenuItem[] = daftarMenu.splice(indeks, 1); // splice : membuang 1 elemen pada posisi indeks, array tetap rapat
    console.log("Berhasil menghapus menu " + dihapus[0].id + " - " + dihapus[0].nama + "."); // memberi tahu data terhapus
    console.log("Sisa menu: " + daftarMenu.length + " item."); // menunjukkan jumlah data sekarang
}
// FITUR SEARCH (PROGRESS 6)

// Fungsi (mengembalikan array): mencari menu yang nama atau ID-nya memuat kata kunci (tidak sensitif huruf besar/kecil)
function cariByKataKunci(kunci: string): MenuItem[] {
    const kataKunci: string = kunci.trim().toLowerCase(); // kata kunci dijadikan huruf kecil agar tidak sensitif huruf besar/kecil
    // filter : menyimpan menu yang nama atau ID-nya (juga dijadikan huruf kecil) memuat kata kunci
    return daftarMenu.filter(
        (menu) => menu.nama.toLowerCase().includes(kataKunci) || menu.id.toLowerCase().includes(kataKunci)
    );
}
// Fungsi (mengembalikan array): menyaring daftar menu berdasarkan kategori
function filterByKategori(daftar: MenuItem[], kategori: string): MenuItem[] {
    return daftar.filter((menu) => menu.kategori === kategori); // filter : hanya menu dengan kategori yang sama
}
// Fungsi (mengembalikan array): menyaring daftar menu berdasarkan rentang harga (batas bawah dan atas ikut dihitung)
function filterByHarga(daftar: MenuItem[], hargaMin: number, hargaMaks: number): MenuItem[] {
    return daftar.filter((menu) => menu.harga >= hargaMin && menu.harga <= hargaMaks); // filter : harga berada di dalam rentang
}
// Fungsi (mengembalikan array): menyaring daftar menu berdasarkan status siap dijual (aktif dan stok lebih dari 0)
function filterBySiapJual(daftar: MenuItem[], siapJual: boolean): MenuItem[] {
    // filter : membandingkan status siap jual setiap menu dengan pilihan user
    return daftar.filter((menu) => (menu.tersedia && menu.stok > 0) === siapJual);
}
// Fungsi (mengembalikan nilai): membaca pilihan filter tambahan 1-4 (angka di atas 4 diulang)
async function bacaPilihanFilter(): Promise<number> {
    console.log("Filter tambahan: 1. Tanpa filter  2. Kategori  3. Rentang harga  4. Status siap jual"); // menampilkan pilihan filter
    let pilihan: number = await bacaAngka("Pilih filter (1-4): ", 1); // pilihan minimal 1
    // WHILE : ulangi jika pilihan di atas 4 (tidak ada pilihan tersebut)
    while (pilihan > 4) {
        console.log("Pilihan filter hanya 1 sampai 4."); // memberi tahu pilihan tidak ada
        pilihan = await bacaAngka("Pilih filter (1-4): ", 1); // membaca ulang pilihan filter
    }
    return pilihan; // mengembalikan pilihan yang valid
}
// Fungsi (mengembalikan array): membaca rentang harga dari user lalu menyaring daftar menu
async function filterHargaDariInput(daftar: MenuItem[]): Promise<MenuItem[]> {
    const hargaMin: number = await bacaAngka("Harga minimum (Rp, minimal 0): ", 0); // batas bawah harga
    let hargaMaks: number = await bacaAngka("Harga maksimum (Rp, minimal 0): ", 0); // batas atas harga
    // WHILE : ulangi jika harga maksimum lebih kecil dari harga minimum
    while (hargaMaks < hargaMin) {
        console.log("Harga maksimum tidak boleh lebih kecil dari harga minimum."); // pesan rentang terbalik
        hargaMaks = await bacaAngka("Harga maksimum (Rp, minimal 0): ", 0); // membaca ulang batas atas
    }
    console.log("Filter aktif: harga " + formatRupiah(hargaMin) + " sampai " + formatRupiah(hargaMaks)); // menampilkan filter yang dipakai
    return filterByHarga(daftar, hargaMin, hargaMaks); // menyaring dengan fungsi penyaring harga
}
// Fungsi (mengembalikan array): menjalankan filter tambahan sesuai pilihan user pada hasil pencarian kata kunci
async function terapkanFilterTambahan(daftar: MenuItem[]): Promise<MenuItem[]> {
    const pilihan: number = await bacaPilihanFilter(); // membaca jenis filter (1-4)
    let hasil: MenuItem[] = daftar; // awalnya tanpa filter
    // SWITCH 3 : memilih jenis filter sesuai pilihan user (3 case + default)
    switch (pilihan) {
        case 2: {
            const kategori: string = await bacaKategori(); // memilih kategori 1-3
            console.log("Filter aktif: kategori " + kategori); // menampilkan filter yang dipakai
            hasil = filterByKategori(daftar, kategori); // menyaring berdasarkan kategori
            break; // keluar dari switch
        }
        case 3:
            hasil = await filterHargaDariInput(daftar); // menyaring berdasarkan rentang harga
            break; // keluar dari switch
        case 4: {
            const siapJual: boolean = await bacaYaTidak("Tampilkan hanya menu yang siap dijual? (y/n): "); // pilihan status
            console.log("Filter aktif: " + (siapJual ? "siap dijual" : "tidak siap dijual")); // menampilkan filter yang dipakai
            hasil = filterBySiapJual(daftar, siapJual); // menyaring berdasarkan status siap jual
            break; // keluar dari switch
        }
        default:
            console.log("Filter aktif: tanpa filter tambahan"); // pilihan 1 : hasil kata kunci dipakai apa adanya
            break; // keluar dari switch
    }
    return hasil; // mengembalikan daftar menu hasil penyaringan
}
// SEARCH : mencari menu berdasarkan kata kunci (tidak sensitif huruf besar/kecil) dan 1 filter tambahan
async function cariMenu(): Promise<void> {
    console.log("\n=== CARI MENU ==="); // menampilkan judul fitur
    // IF 30 : pesan khusus jika data masih kosong (kasus tepi)
    if (cekDataKosong()) {
        console.log("Data menu masih kosong. Tambahkan menu lebih dulu lewat pilihan 1."); // memberi tahu data kosong
        return; // keluar dari fungsi
    }
    const kunci: string = await bacaTeks("Kata kunci (nama atau ID menu): "); // kata kunci wajib diisi
    const hasilKunci: MenuItem[] = cariByKataKunci(kunci); // menu yang cocok dengan kata kunci
    // IF 31 : pesan jika tidak ada menu yang memuat kata kunci (filter tidak perlu ditanyakan)
    if (hasilKunci.length === 0) {
        console.log("Tidak ada menu yang cocok dengan kata kunci '" + kunci + "'."); // memberi tahu hasil nihil
        return; // keluar dari fungsi
    }
    const hasilAkhir: MenuItem[] = await terapkanFilterTambahan(hasilKunci); // menyaring hasil kata kunci dengan filter tambahan
    console.log("\nHasil pencarian '" + kunci + "': " + hasilAkhir.length + " dari " + daftarMenu.length + " menu."); // menampilkan jumlah hasil
    // IF 32 : pesan jika semua hasil kata kunci tersaring habis oleh filter tambahan
    if (hasilAkhir.length === 0) {
        console.log("Tidak ada menu yang cocok dengan kata kunci dan filter yang dipilih."); // memberi tahu hasil nihil
        return; // keluar dari fungsi
    }
    cetakTabelMenu(hasilAkhir); // menampilkan hasil dalam tabel rapi
}

// Fungsi (void, tanpa parameter): mencetak tampilan menu utama
function tampilkanMenuUtama(): void {
    console.log("\n=============================="); // garis atas menu
    console.log("        KASIR CAFE"); // judul aplikasi
    console.log("=============================="); // garis bawah judul
    console.log("1. Tambah menu      (Create)"); // pilihan 1
    console.log("2. Lihat semua menu (Read)"); // pilihan 2
    console.log("3. Detail menu / ID (Read)"); // pilihan 3
    console.log("4. Ubah menu        (Update)"); // pilihan 4
    console.log("5. Hapus menu       (Delete)"); // pilihan 5 
    console.log("6. Cari menu        (Search)"); // pilihan 6
    console.log("7. Kasir / hitung pesanan"); // pilihan 7
    console.log("0. Keluar"); // pilihan keluar
    console.log("==============================");  // garis penutup menu
}

// Fungsi utama: mengulang menu sampai pengguna memilih keluar (0)
async function main(): Promise<void> {
    let berjalan: boolean = true; // penanda program masih berjalan
    // WHILE : menu terus ditampilkan selama berjalan bernilai true
    while (berjalan) {
        tampilkanMenuUtama(); // menampilkan menu utama
        const pilihan: string = await tanya("Pilih menu (0-7): "); // membaca pilihan menu
        // SWITCH 4 : memanggil fitur sesuai pilihan (7 case + default untuk input tidak valid)
        switch (pilihan) {
            case "1":
                await tambahMenu(); // fitur Create
                break; // keluar dari switch
            case "2":
                await tampilkanSemuaMenu(); // fitur Read semua data
                break; // keluar dari switch
            case "3":
                await tampilkanDetailMenu(); // fitur Read detail by ID
                break; // keluar dari switch
            case "4":
                await ubahMenu(); // fitur Update
                break; // keluar dari switch
            case "5":
                await hapusMenu(); // fitur Delete
                break; // keluar dari switch
            case "6":
                await cariMenu(); // fitur Search
                break; // keluar dari switch
            case "7":
                await hitungPesanan(); // fitur kasir
                break; // keluar dari switch
            case "0":
                berjalan = false; // menghentikan perulangan menu
                console.log("Terima kasih. Program selesai.");
                break;
            default:
                console.log("Pilihan tidak valid. Masukkan angka 0 sampai 7."); // input menu tidak valid ditangani
                break; // keluar dari switch
        }
    }
    rl.close(); // menutup antarmuka terminal
}

main(); // menjalankan program

