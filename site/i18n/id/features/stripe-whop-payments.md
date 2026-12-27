---
source: 7c0d0f5ae1
slug: pembayaran-stripe-whop
title: Jualan dengan akun Stripe atau Whop sendiri | OpenFunnel
h1: Akun Stripe atau Whop Anda sendiri, tanpa biaya transaksi tambahan.
description: Hubungkan akun Stripe atau Whop Anda: uangnya langsung masuk ke Anda. Refund, sengketa, dan pembayaran gagal sudah diurus, dan akses menyesuaikan sendiri.
alt: Dashboard OpenFunnel, dengan pendapatan, pesanan, dan langganan
---

OpenFunnel tidak pernah memegang uang Anda. Hubungkan akun Stripe atau Whop Anda sendiri, pembeli membayar ke sana, dan software-nya tidak mengambil apa pun dari penjualan Anda.

> - **Uang langsung masuk ke akun Anda**, sesuai jadwal pencairan Anda di Stripe atau Whop.
> - **Biaya tambahan 0%**, di setiap penjualan dan setiap perpanjangan.
> - **Refund, sengketa, dan kartu ditolak sudah diurus**, dan akses ke kursus Anda ikut menyesuaikan.
> - **Coba semuanya dulu** dengan kartu tes bawaan, sebelum menghubungkan akun.

## Pilih yang mana

| | Stripe | Whop |
| --- | --- | --- |
| Biaya untuk kartu Amerika Serikat | 2,9% + $0,30 | 2,7% + $0,30 |
| Tambahan untuk langganan | 0,7% | 0,5% dengan sistem penagihan milik Whop, yang tidak dibutuhkan OpenFunnel |
| Tempat mengisi kartu | Di halaman pembayaran Stripe | Di website Anda sendiri |
| Upsell sekali klik | Ya | Ya |
| Percobaan ulang kartu yang ditolak | Sesuai jadwal yang diatur di Stripe | Setelah 1, 3, 5, dan 7 hari |

Biaya dicek di halaman harga [Stripe](https://stripe.com/pricing) dan [Whop](https://docs.whop.com/fees) pada 19 Desember 2026.

## SquidLane, untuk pembayaran sekali bayar

Anda juga bisa menghubungkan SquidLane. Pembeli membayar di halamannya, dalam euro, dolar, atau pound, mulai dari 3, termasuk order bump. Penawaran sekali klik membuka halaman itu lagi dengan kartu yang baru dipakai, dan bank bisa meminta konfirmasi.

Langganan, uji coba gratis, dan cicilan di funnel Anda memerlukan Stripe atau Whop. Langganan yang dijual langsung di SquidLane tetap bisa membuka [kursus](/features/online-courses).

## Yang sudah diurus untuk Anda

- **Refund.** Kembalikan seluruh atau sebagian dana pesanan dari OpenFunnel, atau dari Stripe maupun Whop. Dari mana pun Anda melakukannya, pesanan, akses, dan [komisi afiliasi](/features/affiliate-program) ikut disesuaikan.
- **Sengketa (dispute).** Akses ditutup saat sengketa dibuka. Kalau Anda menang, aksesnya dibuka lagi. Kalau kalah, pembayarannya dihitung sebagai refund dan langganannya berakhir. Selama bank belum memutuskan, pembayaran berikutnya tetap ditagih, kecuali Anda mengakhiri langganannya.
- **Pembayaran ditolak.** Pelanggan menerima link untuk mengganti kartu, dan pembayarannya dicoba lagi.
- **Notifikasi yang terlambat.** Stripe dan Whop kadang mengirim notifikasi yang sama dua kali, atau dengan urutan yang salah. Tidak ada yang dihitung atau dibuka dua kali.

## Di mana kunci API Anda disimpan

Kunci yang Anda tempel dienkripsi di database Anda sendiri. Nomor kartu tidak pernah sampai ke server Anda: pembeli mengetiknya di halaman Stripe atau di formulir Whop. Setiap notifikasi dari Stripe atau Whop diperiksa dulu sebelum mengubah apa pun.

## Sudah jualan dengan Stripe?

Masukkan ID produk atau ID harga Stripe di sebuah kursus, dan langganan yang sudah berjalan di akun Anda akan membuka [kursus](/features/online-courses) itu mulai pembayaran berikutnya. Kalau ingin mereka masuk lebih cepat, kirim link undangan. Pelanggan login dengan email yang dipakai saat membayar.

## Yang belum ada

- **PayPal.**
- **Pajak penjualan dan PPN (VAT)**, atau invoice atas nama perusahaan Anda.

## Tanya jawab

### Apakah OpenFunnel mengambil komisi?

Tidak, dan tidak ada versi berbayar yang mengambilnya. Beberapa platform memungutnya di paket kecil mereka: 5% di [Podia](/compare/podia), 7,5% di [Teachable](/compare/teachable), 10% di [Skool](/compare/skool).

### Bisa pindah dari satu ke yang lain?

Bisa, di *Sales*, lalu *Payments*. Pesanan baru masuk ke akun yang Anda pilih, dan pesanan yang sudah dibayar tetap di akun yang menerimanya, jadi refund dan perpanjangan tetap berjalan.

### Bisa pakai payment gateway lain?

SquidLane, untuk pembayaran sekali bayar. Kodenya menjelaskan dalam satu file apa yang harus dilakukan sebuah payment gateway, jadi developer bisa menambahkan yang lain.

### Apakah uang saya sempat lewat OpenFunnel?

Tidak. Tidak ada akun OpenFunnel di tengahnya. Software-nya Anda pasang di hosting sendiri, dan terhubung ke Stripe atau Whop dengan kunci API Anda.
