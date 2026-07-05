# Website Warkop Baca

Website profil untuk Warkop Baca — warung kopi sederhana yang berfokus pada penyediaan buku dan ruang membaca untuk masyarakat umum.

Website ini dibangun sebagai **static website** (HTML/CSS/JS murni), sehingga bisa langsung dibuka di browser tanpa instalasi apa pun, dan mudah di-hosting gratis.

---

## 1. Struktur Folder

```
warkop-baca/
├── index.html            → Beranda
├── tentang-kami.html
├── koleksi-buku.html
├── galeri.html
├── donasi-buku.html
├── lokasi.html
├── kontak.html
├── css/
│   └── style.css         → semua styling & warna tema
├── js/
│   ├── main.js            → navigasi mobile
│   ├── data-buku.js        → DATA KOLEKSI BUKU (edit di sini!)
│   ├── data-galeri.js      → DATA GALERI FOTO (edit di sini!)
│   ├── koleksi.js          → logika tampil & filter buku
│   └── galeri.js           → logika tampil & lightbox galeri
└── assets/img/            → semua foto & logo
```

## 2. Cara Melihat Website di Komputer Sendiri

Cukup klik dua kali file `index.html`, atau buka lewat browser (Chrome/Firefox).
Untuk hasil terbaik (agar semua fitur JS berjalan normal), disarankan menjalankannya lewat server lokal sederhana, misalnya:

```bash
# Dari dalam folder warkop-baca
python3 -m http.server 8000
```

Lalu buka `http://localhost:8000` di browser.

---

## 3. Mengganti Foto (PENTING — Langkah Pertama)

Semua foto saat ini masih berupa **placeholder** bertuliskan nama file yang harus diganti (contoh: `hero-beranda.jpg`).

**Cara mengganti:** cukup timpa (replace) file di folder `assets/img/` dengan foto asli Anda, **gunakan nama file yang persis sama**. Karena nama filenya sama, Anda tidak perlu mengubah kode HTML sama sekali.

Daftar lengkap nama file yang perlu diganti ada di dokumen FSD, bagian "Aset yang Perlu Disiapkan". Ringkasannya:

| Nama File | Untuk Halaman |
|---|---|
| `hero-beranda.jpg` | Beranda (foto utama) |
| `profil-pendiri.jpg` | Tentang Kami |
| `suasana-tentang-1.jpg` | Tentang Kami / Beranda |
| `lokasi-depan.jpg` | Lokasi |
| `galeri-suasana-01.jpg` s/d `06.jpg` | Galeri |
| `galeri-membaca-01.jpg` s/d `06.jpg` | Galeri |
| `cover-[judul-buku].jpg` | Koleksi Buku |
| `logo-warkop-baca.svg` | Semua halaman (header) |

> Tips: kompres foto terlebih dahulu (misalnya lewat [squoosh.app](https://squoosh.app)) agar ukuran file kecil dan website tetap cepat diakses.

---

## 4. Mengedit Teks/Konten

Karena ini website statis, edit teks langsung di file `.html` yang sesuai menggunakan text editor apa pun (Notepad, VS Code, dll). Semua teks placeholder ditandai dengan `[Placeholder — mohon lengkapi ...]` agar mudah ditemukan.

Yang **wajib dilengkapi** sebelum publish:
1. Alamat lengkap & jam buka (`lokasi.html`)
2. Nomor WhatsApp resmi (ganti `62xxxxxxxxxx` di `donasi-buku.html` dan `kontak.html`)
3. Cerita lengkap berdirinya Warkop Baca (`tentang-kami.html`)
4. Cerita profil pendiri (`tentang-kami.html`)
5. Nama penulis buku yang masih tertulis "Segera dilengkapi" (`js/data-buku.js`)
6. Link Google Maps di `lokasi.html` (ganti query `Warkop+Baca` dengan nama/alamat asli agar peta akurat)

---

## 5. Menambah / Mengedit Koleksi Buku

Buka file `js/data-buku.js`. Tambahkan buku baru dengan format:

```js
{ judul: "Judul Buku Baru", penulis: "Nama Penulis", genre: "Pengembangan Diri", cover: "cover-judul-buku-baru.jpg" }
```

Lalu taruh foto covernya (jika ada) di `assets/img/` dengan nama file yang sama. Kolom `genre` harus salah satu dari yang terdaftar di `GENRE_LIST` pada file yang sama (atau tambahkan genre baru ke daftar tersebut).

## 6. Menambah / Mengedit Galeri

Buka file `js/data-galeri.js`, tambahkan baris baru:

```js
{ file: "galeri-suasana-07.jpg", kategori: "Suasana Tempat", alt: "Deskripsi singkat foto" }
```

---

## 7. Hosting Gratis (Rekomendasi)

Karena website ini statis, Anda bisa meng-hostingnya **gratis** lewat salah satu platform berikut:

### Opsi A — Netlify (Termudah)
1. Buat akun gratis di [netlify.com](https://www.netlify.com).
2. Pilih menu "Add new site" → "Deploy manually".
3. Seret (drag-and-drop) seluruh folder `warkop-baca` ke halaman tersebut.
4. Website langsung online dengan alamat seperti `namaanda.netlify.app`.

### Opsi B — Vercel
1. Buat akun gratis di [vercel.com](https://vercel.com).
2. Upload folder project atau hubungkan lewat GitHub.
3. Deploy otomatis, dapat alamat `namaanda.vercel.app`.

### Opsi C — GitHub Pages
1. Upload folder ini ke repository GitHub.
2. Aktifkan GitHub Pages di Settings repository.
3. Website online di `namaanda.github.io/nama-repo`.

Setelah mantap dan ingin domain resmi, beli domain `.my.id` (murah, ±Rp15–50rb/tahun) atau `.com` lewat Niagahoster/Domainesia/Rumahweb, lalu arahkan (connect) ke hosting di atas — semua platform tersebut mendukung custom domain gratis.

---

## 8. Menghubungkan ke Google Sheets (Opsional, Tahap Lanjutan)

Saat ini data buku & galeri disimpan statis di `js/data-buku.js` dan `js/data-galeri.js`. Ini sudah cukup untuk kebutuhan awal karena Anda tinggal edit file tersebut secara manual.

Jika ke depannya Anda ingin update katalog **tanpa membuka kode sama sekali** (cukup lewat Google Sheets di HP), berikut gambaran langkahnya:

1. Buat Google Sheets baru dengan kolom: `judul, penulis, genre, cover`.
2. Publish sheet tersebut ke web dalam format CSV (menu File → Share → Publish to web → pilih format CSV).
3. Ganti isi `js/data-buku.js` dengan kode yang mengambil data dari CSV tersebut, contoh:

```js
let DAFTAR_BUKU = [];
let GENRE_LIST = [];

fetch("URL_CSV_GOOGLE_SHEETS_ANDA")
  .then(res => res.text())
  .then(csvText => {
    const rows = csvText.trim().split("\n").slice(1); // lewati header
    DAFTAR_BUKU = rows.map(row => {
      const [judul, penulis, genre, cover] = row.split(",");
      return { judul, penulis, genre, cover };
    });
    GENRE_LIST = [...new Set(DAFTAR_BUKU.map(b => b.genre))];
    document.dispatchEvent(new Event("dataBukuSiap"));
  });
```

4. Sesuaikan `js/koleksi.js` agar menunggu event `dataBukuSiap` sebelum merender tampilan.

Langkah yang sama juga berlaku untuk galeri (`js/data-galeri.js`).

> Catatan: pendekatan ini opsional. Untuk skala Warkop Baca saat ini, mengedit file `.js` secara manual (Bab 5 & 6 di atas) sudah lebih dari cukup dan lebih sederhana.

---

## 9. Checklist Sebelum Publish

- [ ] Semua foto placeholder sudah diganti foto asli
- [ ] Alamat & jam buka sudah diisi sesuai kondisi sebenarnya
- [ ] Nomor WhatsApp sudah benar di semua halaman
- [ ] Link Google Maps sudah mengarah ke lokasi yang tepat
- [ ] Nama penulis buku yang masih "Segera dilengkapi" sudah diisi
- [ ] Cerita di halaman Tentang Kami sudah menggunakan cerita asli (bukan placeholder)
- [ ] Sudah dicoba dibuka di HP (tampilan mobile) dan terlihat rapi

Selamat! Website Warkop Baca siap membantu lebih banyak orang menemukan tempat ini. 📖☕
