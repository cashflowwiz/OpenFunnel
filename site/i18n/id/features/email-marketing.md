---
source: 471bb9b0ca
slug: email-marketing-open-source
title: Software email marketing open source, self-hosted | OpenFunnel
h1: Email marketing tanpa bayar per kontak.
description: Broadcast dan sequence di server Anda sendiri, dikirim lewat Amazon SES, Resend, atau ExtraOrbital. Kontak tanpa batas, mulai $0,10 per 1.000 email.
alt: Email sequence di OpenFunnel, dengan jumlah yang membuka dan mengeklik setiap pesan
---

Kebanyakan tool email marketing makin mahal seiring bertambahnya kontak, bahkan di bulan saat Anda tidak mengirim apa pun. OpenFunnel gratis dan open source: hubungkan layanan email, dan Anda hanya membayar email yang terkirim.

> - **Tanpa batas kontak**, broadcast, maupun sequence.
> - **$0,10 per 1.000 email** dengan Amazon SES, menurut [halaman harganya](https://aws.amazon.com/ses/pricing/).
> - **Sequence berhenti begitu orangnya membeli**, jadi tidak ada yang menerima email promosi untuk produk yang sudah dimilikinya.
> - **Email dan SMS dalam sequence yang sama**, dengan jeda, hari, dan jam yang Anda tentukan.

## Biaya mengirim email

| Email per bulan | Amazon SES | Resend |
| --- | --- | --- |
| 3.000 | $0,30 | Gratis, maksimal 100 per hari |
| 50.000 | $5 | $20 |
| 100.000 | $10 | $65 |

Amazon mengenakan $0,10 per 1.000 email. Paket $20 dari [Resend](https://resend.com/pricing) mencakup 50.000 email, lalu $0,90 untuk setiap tambahan 1.000 email. Kedua halaman harga dicek pada 19 Desember 2026.

## Broadcast

Tulis sekali, lalu kirim ke semua orang atau ke orang dengan tag tertentu, tanpa menyertakan tag yang Anda kecualikan. Sebelum dikirim, Anda melihat jumlah pasti penerimanya, dan Anda bisa mengirimnya sekarang atau pada waktu yang ditentukan. Hasilnya menunjukkan siapa yang membuka, siapa yang mengeklik, dan siapa yang unsubscribe.

## Sequence

Sequence adalah rangkaian email otomatis: pesan Anda dikirim satu per satu, dihitung sejak hari seseorang masuk. Orang bisa masuk lewat [formulir](/features/sales-funnel-builder), [penawaran](/features/subscriptions-payment-plans), [otomatisasi](/features/marketing-automation), atau Anda tambahkan sendiri.

- Setiap pesan menunggu jeda yang Anda atur, lalu hari dan jam yang diizinkan.
- Sequence bisa berhenti saat ada pembelian apa pun, atau hanya saat penawaran tertentu dibeli.
- Kalau nanti Anda menambahkan pesan, pesan itu bisa dikirim juga ke orang yang sudah sampai di akhir.

## Supaya Anda tidak kena masalah

- **Unsubscribe sekali klik**, di dalam email dan di tombol yang ditampilkan Gmail dan Apple Mail.
- **Alamat pos Anda** di bagian bawah setiap email marketing, seperti yang diwajibkan undang-undang.
- **Konfirmasi pendaftaran**, kalau Anda ingin orang mengeklik link dulu sebelum menerima apa pun.
- **Email tes ke diri sendiri**, dan pratinjau di mode gelap, sebelum Anda mengirim.
- **Data pribadi dengan teks cadangan**: `{{first_name|there}}` menulis "there" kalau Anda tidak tahu namanya.

## Yang belum ada

- **Pembersihan bounce otomatis.** Layanan email Anda menampilkan email yang bounce dan laporan spam, tapi OpenFunnel belum membacanya.
- **A/B testing** untuk subjek email.
- **Koleksi desain email.** Email berupa teks dengan judul, gambar, dan tombol, dalam warna brand Anda.

## Tanya jawab

### Perlu punya akun di layanan email?

Kalau Anda memakai hosting ExtraOrbital dan menghubungkan domain Anda, pengiriman email sudah disiapkan. Di tempat lain, hubungkan Amazon SES atau Resend dengan kunci API.

### Apakah email saya akan masuk spam?

Tidak ada yang bisa menjanjikan semuanya masuk inbox. Email Anda dikirim dari domain sendiri lewat layanan yang dikenal, dengan unsubscribe sekali klik. Selebihnya tergantung daftar Anda dan apa yang Anda tulis.

### Bisa memindahkan daftar dari Mailchimp, systeme.io, atau Kajabi?

Bisa, dengan file CSV. Orang yang sudah unsubscribe tetap unsubscribe kalau itu tercantum di filenya. Daftar kolomnya ada di halaman [kontak](/features/contacts). Dari [systeme.io](/compare/systeme-io), Anda cukup menempelkan kunci API, dan kampanye Anda ikut pindah.

### Apakah lebih murah dari platform all-in-one?

Tergantung daftar Anda. Dengan 1.000 kontak, paket gratis [systeme.io](/compare/systeme-io) sulit dikalahkan. Dengan 25.000 kontak, [ClickFunnels](/compare/clickfunnels) seharga $197 per bulan, [Kajabi](/compare/kajabi) $249, dan [Kartra](/compare/kartra) $549. OpenFunnel sekitar $50, sudah termasuk hosting dan email.
