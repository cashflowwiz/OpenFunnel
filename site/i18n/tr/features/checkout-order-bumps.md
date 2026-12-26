---
source: f6af7200be
slug: odeme-sayfasi-order-bump
title: Order bump'lı ödeme sayfası, açık kaynak | OpenFunnel
h1: Order bump'lı bir ödeme sayfası.
description: Ödeme sayfanıza ücretsiz order bump ekleyin. OpenFunnel fiyat seçeneklerini, ek ürünleri ve indirim kodlarını tek sayfada, kendi Stripe ya da Whop hesabınızla sunar.
alt: İki ödeme seçeneği ve bir order bump bulunan OpenFunnel ödeme sayfası
---

Order bump, alıcının ödemeden hemen önce bir kutuyu işaretleyerek siparişine eklediği küçük bir ek üründür. OpenFunnel bunu ödeme sayfasının içine koyar. Fiyat seçenekleri, indirim kodları ve her şey için tek ödeme de aynı sayfadadır.

> - **Order bump'lar** formda onay kutusu olarak görünür ve siparişle birlikte ödenir. Bir ödeme sayfasında en fazla on tane.
> - **Fiyat seçenekleri** aynı sayfada, örneğin tek çekim ya da üç taksit.
> - **Tek ödeme, tek makbuz**, aynı siparişte hem abonelik hem tek seferlik ürün olsa bile.
> - **Ek kesinti yok.** Stripe ya da Whop her zamanki komisyonunu alır, kalanı hesabınıza geçer.

## Alıcı ne görür

- Sunduğunuz fiyatlar. İlki seçili gelir.
- Order bump'larınız. Her birinin kendi metni ve fiyatı vardır.
- İndirim kodu alanı.
- Bugün ödeyeceği tutar, abonelik ya da taksit varsa sonra ödeyecekleri.
- Teslimat adresi, yalnızca ürün kargoyla gidiyorsa.

Stripe'ta kart bilgisi Stripe'ın kendi ödeme sayfasında girilir. Whop'ta kart formu sizin sitenizdedir, Apple Pay ve Google Pay de vardır. Kart numaraları hiçbir zaman sunucunuza uğramaz.

## İndirim kodları

Kod, yüzde ya da tutar olarak indirim yapar. Yalnızca ilk ödemede mi yoksa yenilemelerde de mi geçerli olacağını, kaç kez kullanılabileceğini, son gününü ve hangi tekliflerde geçeceğini siz seçersiniz.

## Kimse iki kez ödemesin diye

- Çift tıklama ya da yavaş bağlantı yüzünden iki kez gönderilen sipariş için tek ödeme alınır.
- Toplam, sunucuda yeniden hesaplanır. Sayfa açıkken bir fiyat değiştiyse alıcı, ödemeden önce yenisini görür.
- Kontenjanı sınırlı bir teklifte, alıcı ödeme yaparken yeri ona ayrılır.
- Bir dakika önce süresi dolan bir kod ya da teklif, daha önce açılmış bir sayfada bile artık geçmez.

## Ödemeden sonra

Alıcı, varsa [tek tıkla upsell](/features/one-click-upsells) teklifinizi, ardından her şeyi listeleyen makbuzu görür. [Kurslara](/features/online-courses) ve dosyalara erişim, etiketler ve e-postalar kendiliğinden gelir. Bir ürünü tamamen iade ederseniz o ürünün açtığı erişim kapanır.

## Henüz yapamadıkları

- **PayPal.**
- **Satış vergisi ve KDV** hesabı ya da şirketiniz adına fatura.
- Ödemeden önce **koşullarınız için onay kutusu**.
- **Kargo ücretleri ve tek siparişte birden fazla adet.** Ödeme sayfası adresi sorar, kargo ise fiyatınızın içinde olmalıdır.
- E-postasını yazıp çıkanlara **hatırlatma**.
- **Başka dillerde arayüz.** Müşterilerinizin sizin metinlerinizin dışında gördükleri şimdilik İngilizce.

## Sık sorulan sorular

### Order bump ile upsell arasındaki fark ne?

Order bump ödeme sayfasındadır, ödemeden önce görünür. [Upsell](/features/one-click-upsells) ise ödemeden hemen sonra açılan ayrı bir sayfadır, alıcı onu tek tıkla kabul eder.

### Order bump bir abonelik olabilir mi?

Evet. [Tekliflerinizden](/features/subscriptions-payment-plans) herhangi biri order bump olabilir, her biri kendi yenileme tarihlerini korur.

### Ödeme yapmadan nasıl denerim?

Yönetici olarak ödeme sayfasında test kartları görürsünüz, aralarında reddedilen bir kart da vardır. Hiçbir karttan çekim yapılmaz, test siparişleri de rakamlarınıza karışmaz.

### Order bump için hangi araçlar ücret alıyor?

SamCart'ta order bump ayda 199 $'lık paketle başlıyor, ayrıntısı [karşılaştırmada](/compare/samcart). ClickFunnels'ta ayda 97 $'dan itibaren var. OpenFunnel'da ise ücretsiz yazılımın bir parçası.
