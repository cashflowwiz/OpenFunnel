---
source: 4dfbef1117
slug: upsell-sekali-klik
title: Upsell sekali klik, gratis dan open source | OpenFunnel
h1: Upsell sekali klik, di website Anda sendiri.
description: Tampilkan satu penawaran lagi tepat setelah pembayaran. Pembeli menerima dengan sekali klik, dari kartu yang baru dipakai. Gratis dan open source, lewat Stripe atau Whop.
alt: Pesanan di OpenFunnel dengan produk, order bump, dan upsell-nya
---

Tepat setelah pembayaran, tampilkan satu penawaran lagi. Pembeli cukup klik sekali, dan tagihannya masuk ke kartu yang baru saja dipakai, tanpa mengisi formulir lagi. Kalau ia menolak, Anda bisa menampilkan penawaran yang lebih kecil.

> - **Sekali klik**, dengan kartu yang dipakai untuk pesanan.
> - **Bisa dengan Stripe maupun Whop**, untuk harga sekali bayar, langganan, dan cicilan.
> - **Jawaban ya dan tidak menuju halaman berbeda**: penolakan bisa membuka downsell.
> - **Tidak pernah ditagih dua kali**, meski pembeli klik ganda, memuat ulang halaman, atau kembali ke halaman sebelumnya.

## Cara kerjanya

1. Pembeli membayar di [checkout](/features/checkout-order-bumps). Formulirnya memberi tahu bahwa kartu disimpan untuk penawaran berikutnya, dan tidak ada tagihan lain kecuali mereka setuju.
2. Halaman upsell terbuka, dengan teks, video, dan hitung mundur kalau Anda mau. Halaman ini Anda buat di [editor halaman](/features/landing-page-builder).
3. Kalau pembeli mengeklik "ya", kartunya ditagih dan halaman berikutnya terbuka. Kalau mengeklik "tidak", ia melihat downsell Anda, atau halaman terima kasih.
4. Di akhir, satu bukti pembayaran merinci seluruh pesanan.

Kalau pembeli menutup halaman di tengah jalan, bukti pembayaran dikirim 15 menit setelah pembelian terakhirnya.

## Saat bank meminta konfirmasi

Sebagian bank, terutama di Eropa, meminta pembeli mengonfirmasi pembayaran. Halaman akan menampilkan langkah dari bank itu, lalu kembali ke funnel. Penjualan Anda tidak hilang, dan pembeli tidak ditagih dua kali.

## Yang Anda tentukan

- Tulisan di kedua tombol, dan ke mana masing-masing jawaban mengarah.
- Berapa lama penawaran terbuka setelah pesanan: 15 menit, 30 menit, 1 jam, 3 jam, atau 24 jam.
- Penawarannya sendiri, dengan harga, akses yang dibuka, dan [komisi afiliasi](/features/affiliate-program) tersendiri.

## Follow-up setelah jawaban "tidak"

Penolakan tercatat di [kontak](/features/contacts). Sebuah [otomatisasi](/features/marketing-automation) bisa dimulai dari situ, dan satu sudah siap pakai: "Follow-up upsell yang ditolak".

## Tanya jawab

### Berapa upsell yang bisa dipasang berurutan?

Sebanyak yang Anda mau. Setiap upsell adalah satu tahap di funnel, dan Anda yang memilih apa yang muncul setelah jawaban ya dan setelah jawaban tidak.

### Apakah upsell bisa berupa langganan?

Bisa, begitu juga cicilan. Jadwal tagihannya tersendiri, terpisah dari isi pesanan yang lain.

### Bagaimana kalau kartunya ditolak?

Pembeli melihat alasannya, dan bisa memakai kartu lain tanpa mengulang pesanan dari awal.

### Benar-benar gratis?

Software-nya, ya. Stripe atau Whop tetap memotong biaya transaksinya, sama seperti di pembayaran lain. Di platform berbayar, tergantung paketnya: upsell di [SamCart](/compare/samcart) mulai $199 per bulan, dan paket gratis [systeme.io](/compare/systeme-io) hanya mengizinkan satu.
