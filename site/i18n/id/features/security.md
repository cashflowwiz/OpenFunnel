---
source: f6f61f04f1
slug: keamanan-website
title: Keamanan website dan data pembeli Anda | OpenFunnel
h1: Enam lapis keamanan, dari kartu pembeli sampai server Anda.
description: Cara OpenFunnel melindungi bisnis Anda: nomor kartu tidak pernah sampai ke website, login tanpa password, kunci API dienkripsi, dan database yang hanya milik Anda.
alt: Halaman login sebuah website OpenFunnel, yang meminta kode enam digit dari email
---

Website Anda menyimpan data pelanggan, kursus, dan kunci API akun pembayaran Anda. Berikut enam lapis keamanan website yang melindungi semua itu, dan apa yang tetap Anda urus sendiri.

> - **Nomor kartu tidak pernah sampai ke website Anda.** Stripe, Whop, atau SquidLane yang menerimanya.
> - **Tidak ada password yang bisa dicuri.** Orang login dengan kode yang dikirim lewat email.
> - **Setiap orang hanya melihat yang menjadi haknya**, dan server Anda memeriksanya setiap kali.
> - **Kunci API Anda dienkripsi**, dan database-nya hanya milik Anda.

## Lapis 1: pembayaran

Pembeli mengetik nomor kartunya di halaman Stripe atau SquidLane, atau di formulir Whop. Website Anda tidak pernah melihat nomor itu. Untuk perpanjangan dan penawaran sekali klik, website Anda menyimpan kode referensi yang hanya berfungsi dengan akun Anda sendiri.

- **Harga tidak bisa diakali.** Untuk setiap pesanan, server Anda mengecek lagi penawaran dan diskonnya, lalu menghitung ulang totalnya.
- **Pembayaran tidak bisa dipalsukan.** Notifikasi dari Stripe, Whop, dan SquidLane punya tanda tangan digital, dan website Anda mengecek langsung ke mereka sebelum membuka akses kursus.
- **Tidak ada yang membayar dua kali tanpa sengaja.** Klik ganda, atau notifikasi yang terkirim dua kali, hanya dihitung sekali.

## Lapis 2: login

Tidak ada password yang bisa ditebak, dipakai lagi di tempat lain, atau terlupa. Orang mengetik alamat emailnya, lalu menerima link dan kode enam digit.

- **Kodenya sekali pakai, dan berlaku 15 menit.** Setelah lima kali salah, kode itu hangus, dan setiap alamat email dijatah sepuluh percobaan per hari. Link di email selamat datang juga sekali pakai, dan berlaku tiga hari.
- **Halaman login tidak membocorkan siapa yang terdaftar.** Jawabannya sama untuk semua alamat email, dikenal atau tidak.
- **Sesi login berakhir sendiri**, setelah 30 hari untuk member dan 7 hari untuk admin. Cukup satu tombol untuk logout dari semua perangkat.
- **Website baru menunggu Anda.** Tanpa kode setup yang Anda terima saat peluncuran, tidak ada yang bisa mengambil alihnya.

## Lapis 3: siapa melihat apa

Di setiap halaman dan untuk setiap tindakan, server Anda memeriksa siapa yang memintanya.

- **Kursus.** Materi yang terkunci hanya mengirim judulnya. Tidak ada video atau teks tersembunyi yang bisa dikorek dari halamannya.
- **Halaman admin.** Hanya admin yang bisa membukanya. Kalau member mencobanya, yang muncul hanya "tidak ditemukan".
- **Member.** Alamat email mereka tidak pernah terlihat oleh member lain. Postingan yang berisi link, video, atau file menunggu persetujuan Anda, dan komentar tidak bisa berisi link.
- **Aplikasi AI.** Kalau MCP dinyalakan, member bisa mengizinkan sebuah aplikasi membaca kursusnya, dan tidak ada yang lain. Aplikasi kehilangan akses bersamaan dengan member, dan Anda bisa memutusnya untuk satu member atau untuk semua.
- **Afiliator.** Yang mereka lihat adalah penjualan dan komisinya, bukan siapa pembelinya.

## Lapis 4: kunci API Anda

Kunci API yang Anda tempel, dari Stripe, Whop, SquidLane, Twilio, atau systeme.io, dienkripsi sebelum disimpan.

- **Kode pembukanya tidak ada di database.** Kode itu disimpan di pengaturan server Anda, jadi orang yang mencuri salinan database tidak bisa membaca kunci API Anda.
- **Kunci API tidak pernah ditampilkan lagi**, bahkan kepada Anda. Di layar hanya tertulis bahwa kuncinya sudah terpasang.
- **Kunci dengan hak terbatas sudah cukup.** Di Stripe, Anda bisa membuat kunci yang hanya punya hak yang diperlukan. Daftar haknya ada di [panduan setup](https://github.com/goulagglobal/OpenFunnel#6-connect-your-services).

## Lapis 5: serangan ke halaman Anda

Halaman Anda dikirim dalam keadaan terenkripsi (HTTPS), dan untuk setiap jenis serangan yang umum, ada penghalangnya.

- **Kode yang diselipkan ke halaman tidak berjalan.** Browser hanya menjalankan script yang membawa tanda khusus, dan tanda itu diacak ulang di setiap kunjungan.
- **Teks tetap teks.** Tulisan pengunjung dan member tidak pernah diperlakukan sebagai kode, dan file yang mereka kirim tidak bisa menjalankan apa pun.
- **Website Anda tidak bisa ditampilkan di dalam website orang lain** untuk menjebak orang supaya salah klik.
- **Bot dihambat.** Jumlah percobaan dibatasi untuk login, formulir pendaftaran, pesanan, kode diskon, komentar, dan pesan.
- **Pixel iklan tidak masuk ke halaman sensitif.** Pixel Google, Meta, dan TikTok tidak dimuat di halaman login, undangan, dan unsubscribe, karena alamatnya bisa berupa link pribadi. Di member area, pixel tetap dimuat.

## Lapis 6: hosting Anda sendiri

OpenFunnel bukan layanan yang dipakai bersama. Website Anda berjalan di akun Anda sendiri, dengan database-nya sendiri.

- **Tidak ada bisnis lain di dalamnya.** Kalau ada pembobolan di tempat lain, pelanggan Anda tidak ikut terdampak.
- **Kami tidak bisa masuk.** Tidak ada akun OpenFunnel, dan website Anda tidak mengirim apa pun kepada kami.
- **Siapa pun bisa memeriksanya.** [Kodenya terbuka untuk umum](https://github.com/goulagglobal/OpenFunnel), begitu juga tes otomatis untuk pembayaran dan akses.

## Yang tetap Anda urus sendiri

- **Akun email Anda.** Siapa pun yang bisa membaca email Anda bisa login ke website Anda. Aktifkan verifikasi dua langkah di akun email itu, juga di akun hosting Anda.
- **Kode setup Anda.** Selama website Anda belum bisa mengirim email, kode itu dan alamat email Anda sudah cukup untuk login sebagai admin. Jangan bagikan ke siapa pun.
- **Pembaruan.** Perbaikan hanya sampai ke website Anda kalau Anda memperbaruinya, lewat [halaman peluncuran](/launch#update). Konten dan member Anda tetap ada.
- **Backup.** ExtraOrbital membuatnya di paket berbayar, tidak di paket gratis. Di server sendiri, Anda yang mengaturnya.
- **Tim Anda.** Setiap admin bisa mengubah semuanya, jadi tambahkan hanya orang yang Anda percaya.

## Yang belum ada

- **Peran untuk anggota tim**, yang hanya punya sebagian hak admin.
- **Langkah kedua saat login**, misalnya lewat aplikasi authenticator.
- **Banner cookie** untuk pixel iklan Anda.
- **Audit dari pihak luar.** Belum ada perusahaan yang memeriksa kodenya, dan OpenFunnel tidak punya sertifikasi apa pun.

## Tanya jawab

### Apa yang didapat pencuri dari salinan database saya?

Nama, data kontak, pesanan, isi pesan, dan teks kursus Anda. Tidak ada nomor kartu, tidak ada password, dan tidak ada cara untuk membaca kunci API Anda.

### Apakah software open source kurang aman?

Siapa pun bisa membaca kodenya: yang mencari celah, dan yang menutupnya. Yang penting adalah memakai versi terbaru, jadi perbarui website Anda setiap kali ada versi baru. [Daftar pembaruan](/#updates) menjelaskan apa yang berubah.

### Apakah OpenFunnel membantu soal GDPR, aturan privasi Eropa?

OpenFunnel menyimpan bukti setiap persetujuan, memasang link unsubscribe di email Anda, bisa mengekspor kontak Anda, dan memungkinkan Anda menghapus kontak yang memintanya. Akun member belum bisa dihapus dari halaman admin. Kebijakan privasinya tetap Anda tulis sendiri, dan kalau memakai pixel iklan, Anda juga yang meminta persetujuannya.

### Apa yang dilakukan halaman peluncuran dengan akun ExtraOrbital saya?

Membuat website Anda atau memperbaruinya, tidak lebih dari itu. Akses yang Anda berikan berlaku paling lama satu jam. Kami tidak menyimpannya: akses itu tetap terenkripsi di browser Anda sendiri, dan dihapus begitu website Anda online.
