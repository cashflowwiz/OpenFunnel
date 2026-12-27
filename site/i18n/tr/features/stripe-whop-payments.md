---
source: 7c0d0f5ae1
slug: stripe-whop-odeme
title: Kendi Stripe ya da Whop hesabınızla satış | OpenFunnel
h1: Kendi Stripe ya da Whop hesabınız, ek kesinti yok.
description: Kendi Stripe ya da Whop hesabınızı bağlayın, para doğrudan size geçsin. İadeler, ödeme itirazları ve başarısız ödemeler sizin için işlenir, erişim de ona göre ayarlanır.
alt: Ciroyu, siparişleri ve abonelikleri gösteren OpenFunnel kontrol paneli
---

OpenFunnel paranızı hiçbir zaman elinde tutmaz. Kendi Stripe ya da Whop hesabınızı bağlarsınız, alıcılar oraya öder, yazılım da satışlarınızdan hiçbir şey almaz.

> - **Para doğrudan hesabınıza geçer**, Stripe ya da Whop'taki ödeme takviminize göre.
> - **Ek kesinti %0**, her satışta ve her yenilemede.
> - **İadeler, ödeme itirazları ve reddedilen kartlar sizin için işlenir**, kurslarınıza erişim de buna göre açılıp kapanır.
> - **Önce her şeyi deneyin**: hesap bağlamadan, hazır test kartlarıyla.

## Hangisini seçmeli

| | Stripe | Whop |
| --- | --- | --- |
| ABD kartında komisyon | %2,9 + 0,30 $ | %2,7 + 0,30 $ |
| Abonelikte ek ücret | %0,7 | Whop'un kendi tahsilat sistemiyle %0,5, OpenFunnel'ın buna ihtiyacı yok |
| Kart bilgisi nerede girilir | Stripe'ın ödeme sayfasında | Kendi sitenizde |
| Tek tıkla upsell | Var | Var |
| Reddedilen kartı yeniden deneme | Stripe'ta belirlenen takvime göre | 1, 3, 5 ve 7 gün sonra |

Komisyon oranları [Stripe](https://stripe.com/pricing) ve [Whop](https://docs.whop.com/fees) fiyat sayfalarından 19 Aralık 2026'da alındı.

## Tek seferlik ödemeler için SquidLane

SquidLane'i de bağlayabilirsiniz. Alıcılar SquidLane'in sayfasında euro, dolar ya da sterlinle öder; tutar en az 3 olmalıdır, order bump'lar da dahildir. Tek tıkla kabul edilen teklif, az önce kullanılan kartla bu sayfayı yeniden açar ve banka onay isteyebilir.

Hunilerinizdeki abonelikler, ücretsiz denemeler ve taksitler için Stripe ya da Whop gerekir. Doğrudan SquidLane'de satılan bir abonelik yine de bir [kurs](/features/online-courses) açabilir.

## Sizin için halledilenler

- **İadeler.** Siparişin tamamını ya da bir kısmını OpenFunnel'dan, Stripe'tan ya da Whop'tan iade edin. Her durumda sipariş, erişim ve [satış ortağı komisyonu](/features/affiliate-program) buna göre güncellenir.
- **Ödeme itirazları (chargeback).** İtiraz açılınca erişim kapanır. Kazanırsanız geri açılır. Kaybederseniz ödeme iade edilmiş sayılır ve abonelik sonlanır. Banka karar verene kadar, siz aboneliği sonlandırmadıkça sonraki ödemeler çekilmeye devam eder.
- **Reddedilen ödemeler.** Müşteriye kartını değiştirebileceği bir bağlantı gider, ödeme yeniden denenir.
- **Geç gelen bildirimler.** Stripe ve Whop bazen aynı bildirimi iki kez ya da yanlış sırayla gönderir. Hiçbir şey iki kez sayılmaz, iki kez açılmaz.

## Anahtarlarınız nereye gider

Yapıştırdığınız API anahtarları kendi veritabanınızda şifreli olarak saklanır. Kart numaraları sunucunuza hiç ulaşmaz, alıcılar onları Stripe'ın sayfasına ya da Whop'un formuna yazar. Stripe ya da Whop'tan gelen her bildirim, herhangi bir şeyi değiştirmeden önce doğrulanır.

## Zaten Stripe ile mi satıyorsunuz?

Bir kursa Stripe'taki ürün ya da fiyat kimliğini (ID) girin. Hesabınızda devam eden abonelikler, bir sonraki ödemeleriyle birlikte o [kursu](/features/online-courses) açar. Müşterileri daha erken içeri almak için onlara davet bağlantısı gönderin. Müşteriler, ödeme yaptıkları e-postayla giriş yapar.

## Henüz yapamadıkları

- **PayPal.**
- **Satış vergisi ve KDV** hesabı ya da şirketiniz adına fatura.

## Sık sorulan sorular

### OpenFunnel komisyon alıyor mu?

Hayır, komisyon alan ücretli bir sürümü de yok. Bazı platformlar küçük paketlerinde alıyor: [Podia](/compare/podia) %5, [Teachable](/compare/teachable) %7,5, [Skool](/compare/skool) %10.

### Birinden diğerine geçebilir miyim?

Evet, *Sales*, ardından *Payments* bölümünden. Yeni siparişler seçtiğiniz hesaba gider, ödenmiş bir sipariş ise ödemeyi alan hesapta kalır. Böylece iadeler ve yenilemeler çalışmaya devam eder.

### Başka ödeme sağlayıcılarını destekliyor musunuz?

SquidLane, tek seferlik ödemeler için. Bir sağlayıcının ne yapması gerektiği kodda tek bir dosyada anlatılıyor, yani bir yazılımcı başkasını ekleyebilir.

### Param hiç sizin elinizden geçiyor mu?

Hayır. Arada bir OpenFunnel hesabı yok. Yazılımı kendi sunucunuza kurarsınız, o da Stripe ya da Whop ile sizin anahtarlarınızı kullanarak haberleşir.
