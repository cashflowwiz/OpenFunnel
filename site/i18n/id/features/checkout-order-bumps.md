---
source: f6af7200be
slug: halaman-checkout-order-bump
title: Halaman checkout dengan order bump, open source | OpenFunnel
h1: Halaman checkout dengan order bump.
description: Tambahkan order bump ke halaman checkout, gratis. Pilihan harga, produk tambahan, dan kode diskon ada di satu halaman, lewat akun Stripe atau Whop Anda sendiri.
alt: Halaman checkout OpenFunnel, dengan dua cara bayar dan satu order bump
---

Order bump adalah produk tambahan kecil yang tinggal dicentang pembeli, tepat sebelum membayar. OpenFunnel menaruhnya di checkout satu halaman, bersama pilihan harga, kode diskon, dan satu pembayaran untuk semuanya.

> - **Order bump** berupa kotak centang di formulir, dibayar bersama pesanan. Sampai sepuluh dalam satu checkout.
> - **Pilihan harga**, misalnya sekali bayar atau tiga kali cicilan, di halaman yang sama.
> - **Satu pembayaran, satu bukti pembayaran**, meski dalam satu pesanan ada langganan dan produk sekali bayar.
> - **Tanpa biaya transaksi tambahan.** Stripe atau Whop memotong biayanya seperti biasa, dan sisanya masuk ke akun Anda.

## Yang dilihat pembeli

- Harga yang Anda tawarkan, dengan harga pertama sudah terpilih.
- Order bump Anda, masing-masing dengan teks dan harganya sendiri.
- Kolom untuk kode diskon.
- Jumlah yang dibayar hari ini, dan yang akan dibayar nanti kalau ada langganan atau cicilan.
- Alamat pengiriman, hanya kalau produknya dikirim.

Dengan Stripe, nomor kartu diisi di halaman pembayaran milik Stripe. Dengan Whop, formulir kartunya tampil di website Anda, lengkap dengan Apple Pay dan Google Pay. Nomor kartu tidak pernah melewati server Anda.

## Kode diskon

Kode diskon memotong harga dalam persen atau nominal. Anda yang menentukan apakah kode itu berlaku untuk pembayaran pertama saja atau juga untuk perpanjangan, berapa kali boleh dipakai, sampai tanggal berapa, dan untuk penawaran mana saja.

## Dirancang supaya tidak ada yang membayar dua kali

- Pesanan yang terkirim dua kali, karena klik ganda atau koneksi lambat, tetap menjadi satu pembayaran.
- Totalnya dihitung ulang di server. Kalau harga berubah saat halaman masih terbuka, pembeli melihat harga barunya sebelum membayar.
- Kalau kuota penawarannya terbatas, satu slot ditahan untuk pembeli selama ia membayar.
- Kode atau penawaran yang berakhir semenit lalu sudah tidak berlaku, bahkan di halaman yang dibuka sebelumnya.

## Setelah pembayaran

Pembeli melihat [upsell sekali klik](/features/one-click-upsells) kalau Anda memasangnya, lalu bukti pembayaran yang merinci semuanya. Akses ke [kursus](/features/online-courses) dan file, tag, serta email menyusul otomatis. Kalau sebuah item di-refund penuh, akses yang dibukanya ikut ditutup.

## Yang belum ada

- **PayPal.**
- **Pajak penjualan dan PPN (VAT)**, atau invoice atas nama perusahaan Anda.
- **Kotak persetujuan syarat dan ketentuan** sebelum membayar.
- **Ongkos kirim, dan beberapa unit dalam satu pesanan.** Checkout menanyakan alamatnya, dan ongkos kirim harus sudah masuk ke harga Anda.
- **Pengingat** untuk orang yang sudah mengetik email lalu pergi.
- **Tampilan dalam bahasa lain.** Tulisan bawaan yang dilihat pelanggan Anda untuk saat ini berbahasa Inggris.

## Tanya jawab

### Apa beda order bump dan upsell?

Order bump ada di halaman checkout, sebelum pembayaran. [Upsell](/features/one-click-upsells) punya halaman sendiri yang muncul tepat setelah pembayaran, dan pembeli menerimanya dengan sekali klik.

### Apakah order bump bisa berupa langganan?

Bisa. Semua [penawaran](/features/subscriptions-payment-plans) Anda bisa dijadikan order bump, dan masing-masing tetap punya tanggal perpanjangan sendiri.

### Bagaimana cara mengetesnya tanpa membayar?

Sebagai admin, Anda mendapat beberapa kartu tes di halaman checkout, termasuk satu yang pasti ditolak. Tidak ada uang yang ditagih, dan pesanan tes tidak masuk ke statistik Anda.

### Tool mana yang mengenakan biaya untuk order bump?

Di SamCart, order bump baru ada mulai paket $199 per bulan, seperti terlihat di [perbandingannya](/compare/samcart). ClickFunnels menyertakannya mulai $97 per bulan. Di OpenFunnel, order bump sudah termasuk, dan software-nya gratis.
