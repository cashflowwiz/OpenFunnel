---
source: 4dfbef1117
slug: tek-tikla-upsell
title: Tek tıkla upsell, ücretsiz ve açık kaynak | OpenFunnel
h1: Kendi sitenizde tek tıkla upsell.
description: Ödemeden hemen sonra bir teklif daha gösterin. Alıcı, az önce kullandığı kartla tek tıkla kabul etsin. Ücretsiz ve açık kaynak, Stripe ya da Whop ile çalışır.
alt: Ürünü, order bump'ı ve upsell'i bir arada gösteren bir OpenFunnel siparişi
---

Ödemeden hemen sonra bir teklif daha gösterin, buna upsell deniyor. Alıcı bir kez tıklar, tutar az önce kullandığı karttan çekilir, yeniden form doldurmaz. Reddederse ona daha küçük bir teklif, yani downsell gösterebilirsiniz.

> - **Tek tık**, siparişte kullanılan kartla.
> - **Hem Stripe hem Whop ile çalışır**; tek seferlik ödemede, abonelikte ve taksitte.
> - **Evet ve hayır farklı sayfalara gider**: reddeden alıcıya downsell açılabilir.
> - **Asla iki kez çekim yapılmaz**, alıcı çift tıklasa da, sayfayı yenilese de, geri dönse de.

## Nasıl çalışır

1. Alıcı [ödeme sayfasında](/features/checkout-order-bumps) ödemesini yapar. Form, kartının sonraki teklifler için saklandığını ve kendisi kabul etmedikçe başka çekim yapılmayacağını belirtir.
2. Upsell sayfası açılır: metniniz, videonuz, isterseniz geri sayım. Bu sayfayı [sayfa editöründe](/features/landing-page-builder) hazırlarsınız.
3. Alıcı "evet"e tıklarsa karttan çekim yapılır ve sonraki sayfa açılır. "Hayır"a tıklarsa downsell'inizi ya da teşekkür sayfasını görür.
4. En sonda tek bir makbuz tüm siparişi gösterir.

Alıcı sayfayı yarıda kapatırsa makbuz, son satın almasından 15 dakika sonra gönderilir.

## Banka onay isterse

Bazı bankalar, özellikle Avrupa'da, alıcıdan ödemeyi onaylamasını ister. O zaman sayfa bankanın onay adımını gösterir, sonra huniye döner. Siz satışı kaybetmezsiniz, alıcıdan da iki kez çekim yapılmaz.

## Siz neye karar verirsiniz

- İki butonda ne yazacağına ve her yanıtın nereye götüreceğine.
- Teklifin siparişten sonra ne kadar açık kalacağına: 15 dakika, 30 dakika, 1 saat, 3 saat ya da 24 saat.
- Teklifin kendisine: fiyatına, neyi açacağına ve kendi [satış ortağı komisyonuna](/features/affiliate-program).

## "Hayır" yanıtını takip edin

Reddedilen teklif [kişinin](/features/contacts) profiline işlenir. Bu ret bir [otomasyon](/features/marketing-automation) başlatabilir, kullanıma hazır bir tane de var: "Reddedilen upsell'in takibi".

## Sık sorulan sorular

### Arka arkaya kaç upsell gösterebilirim?

İstediğiniz kadar. Her biri huninin bir adımıdır; evetten ve hayırdan sonra ne geleceğini siz seçersiniz.

### Upsell bir abonelik olabilir mi?

Evet, taksitli ödeme de olabilir. Siparişin geri kalanından ayrı, kendi ödeme takvimi olur.

### Kart reddedilirse ne olur?

Alıcı nedenini görür ve siparişe baştan başlamadan başka bir kart kullanabilir.

### Gerçekten ücretsiz mi?

Yazılım ücretsiz. Stripe ya da Whop, her ödemede olduğu gibi kendi komisyonunu alır. Ücretli platformlarda ise pakete bağlı: [SamCart'ta](/compare/samcart) upsell ayda 199 $'dan başlıyor, [systeme.io'nun](/compare/systeme-io) ücretsiz paketi tek bir upsell'e izin veriyor.
