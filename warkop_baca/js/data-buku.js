/**
 * DATA KOLEKSI BUKU — Warkop Baca
 * -----------------------------------------------------------
 * Ini adalah "database sederhana" koleksi buku dalam bentuk JS.
 * Untuk MENAMBAH / MENGUBAH / MENGHAPUS buku, cukup edit array
 * di bawah ini — TIDAK perlu menyentuh file HTML apa pun.
 *
 * Field:
 *  - judul   : judul buku
 *  - penulis : nama penulis ("Segera dilengkapi" jika belum pasti)
 *  - genre   : salah satu dari GENRE_LIST di bawah
 *  - cover   : nama file cover di folder assets/img/
 *
 * CATATAN PENGEMBANGAN LANJUTAN:
 * Struktur ini didesain agar mudah dipindah ke Google Sheets.
 * Lihat README.md bagian "Menghubungkan ke Google Sheets" untuk
 * panduan mengganti array statis ini dengan data live dari Sheets.
 * -----------------------------------------------------------
 */

const GENRE_LIST = [
  "Pengembangan Diri",
  "Fiksi & Sastra",
  "Sosial, Budaya & Sejarah"
];

const DAFTAR_BUKU = [
  { judul: "The 5 AM Club", penulis: "Robin Sharma", genre: "Pengembangan Diri", cover: "cover-the-5-am-club.jpg" },
  { judul: "When Things Don't Go Your Way", penulis: "Haenim Sunim", genre: "Pengembangan Diri", cover: "cover-when-things-dont-go-your-way.jpg" },
  { judul: "Life's Greatest Lessons", penulis: "Hal Urban", genre: "Pengembangan Diri", cover: "cover-lifes-greatest-lessons.jpg" },
  { judul: "Sebuah Seni Untuk Bersikap Bodo Amat", penulis: "Mark Manson", genre: "Pengembangan Diri", cover: "cover-seni-bersikap-bodo-amat.jpg" },
  { judul: "Chinese Wisdom", penulis: "Andri Wang", genre: "Pengembangan Diri", cover: "cover-chinese-wisdom.jpg" },
  { judul: "Petunjuk Menikmati Hidup dan Pekerjaan", penulis: "Dale Carnegie", genre: "Pengembangan Diri", cover: "cover-petunjuk-menikmati-hidup-dan-pekerjaan.jpg" },
  { judul: "Buat Apa Susah?", penulis: "Malti Bhojwani", genre: "Pengembangan Diri", cover: "cover-buat-apa-susah.jpg" },
  { judul: "Small Steps, Big Changes", penulis: "Yanuar Arifin", genre: "Pengembangan Diri", cover: "cover-small-steps-big-changes.jpg" },
  { judul: "A Guide Book to be Stoic", penulis: "Tri Utami", genre: "Pengembangan Diri", cover: "cover-guide-book-to-be-stoic.jpg" },

  { judul: "Kematian Pendeta Felix", penulis: "Sidik Nugroho", genre: "Fiksi & Sastra", cover: "cover-kematian-pendeta-felix.jpg" },
  { judul: "Kang Sejo Melihat Tuhan", penulis: "Mohamad Sobary", genre: "Fiksi & Sastra", cover: "cover-kang-sejo-melihat-tuhan.jpg" },
  { judul: "Anak Semua Bangsa", penulis: "Pramoedya Ananta Toer", genre: "Fiksi & Sastra", cover: "cover-anak-semua-bangsa.jpg" },

  { judul: "Monolog Politik", penulis: "Putu Fajar Arcana", genre: "Sosial, Budaya & Sejarah", cover: "cover-monolog-politik.jpg" },
  { judul: "Panggil Aku Kartini Saja", penulis: "Pramoedya Ananta Toer", genre: "Sosial, Budaya & Sejarah", cover: "cover-panggil-aku-kartini-saja.jpg" },
  { judul: "Temanggung Yogyakarta", penulis: "Arie Saptaji", genre: "Sosial, Budaya & Sejarah", cover: "cover-temanggung-yogyakarta.jpg" }
];
