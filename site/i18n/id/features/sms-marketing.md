---
source: 17f7084f1d
slug: sms-marketing-twilio
title: SMS marketing dengan akun Twilio sendiri | OpenFunnel
h1: SMS marketing lewat akun Twilio Anda sendiri.
description: Kirim SMS dari nomor Twilio Anda sendiri, tersendiri atau di dalam email sequence. Inbox dua arah, balasan STOP diproses, dan jam kirim per negara. Open source.
alt: Percakapan SMS dengan seorang pelanggan di OpenFunnel
---

Hubungkan nomor Twilio Anda, dan OpenFunnel mengirim SMS marketing dari nomor itu: ke banyak orang sekaligus, di dalam email sequence, atau dari otomatisasi. Twilio menagih Anda langsung, dan OpenFunnel tidak menambah biaya apa pun.

> - **Harga langsung dari Twilio**: $0,0083 per SMS yang dikirim di Amerika Serikat, ditambah biaya operator, menurut [halaman harganya](https://www.twilio.com/en-us/sms/pricing/us) pada 19 Desember 2026.
> - **Inbox dua arah**: balasan masuk ke OpenFunnel, dan Anda menjawab dari sana.
> - **STOP, START, dan HELP langsung diproses**, dalam bahasa Inggris dan Prancis.
> - **Tidak ada yang terbangun tengah malam**: SMS dikirim pada jam yang Anda izinkan, menurut waktu setempat penerima.

## Di mana SMS bisa dipakai

- **Broadcast**, ke semua orang yang setuju menerima SMS, atau ke tag tertentu.
- **Sequence**, di antara dua email: email hari Senin, SMS hari Kamis.
- **[Otomatisasi](/features/marketing-automation)**: SMS satu jam setelah pendaftaran, atau saat pembayaran gagal.

Sebelum mengirim, Anda melihat berapa orang yang akan menerimanya dan berapa bagian yang dihitung untuk setiap SMS. Satu emoji atau huruf beraksen bisa mengubah satu SMS menjadi dua, dan harganya jadi dua kali lipat.

## Jam kirim per negara

| Penerima | Hari | Jam, waktu setempat |
| --- | --- | --- |
| Amerika Serikat | Setiap hari | 08:00 sampai 21:00 |
| Prancis | Senin sampai Sabtu, tidak pernah di hari libur nasional | 08:00 sampai 21:30 |
| Negara lain | Senin sampai Sabtu | 09:00 sampai 20:00 |

Ini aturan awalnya. Anda bisa mengubahnya dan menambahkan negara. SMS yang ditulis di luar jam itu menunggu jam kirim berikutnya.

## Persetujuan, lengkap dengan buktinya

Orang memberi persetujuan di [formulir](/features/landing-page-builder), di sebelah kolom nomor HP, dengan kalimat yang Anda tulis. OpenFunnel menyimpan kalimat itu, halamannya, dan tanggalnya. Orang yang membalas STOP tidak menerima apa-apa lagi, sampai ia mengirim START.

## Yang tidak dilakukan OpenFunnel

- **Mendaftarkan Anda ke operator.** Di Amerika Serikat, bisnis harus mendaftarkan brand dan kampanyenya sebelum mengirim SMS. Anda melakukannya di Twilio.
- **Mengirim gambar.** Untuk saat ini hanya teks.
- **Mengirim WhatsApp.**

## Tanya jawab

### Bisa pakai layanan selain Twilio?

Belum. Baru Twilio yang terhubung.

### SMS bisa dikirim ke negara mana saja?

Ke negara yang diizinkan oleh akun dan nomor Twilio Anda. Harga dan aturannya sangat berbeda di tiap negara, jadi cek dulu di Twilio.

### Apakah penerima bisa membalas?

Bisa, kalau nomor Anda dapat menerima SMS. Pesannya membuka percakapan di OpenFunnel dan muncul di [kontak](/features/contacts) orang itu. Pengirim yang hanya berupa nama tidak bisa menerima balasan.

### Bagaimana platform lain menagih SMS?

ClickFunnels juga lewat akun Twilio Anda. HighLevel menagih setiap SMS di luar harga paketnya, dan SamCart butuh tool lain. Rinciannya ada di [perbandingan dengan HighLevel](/compare/gohighlevel).
