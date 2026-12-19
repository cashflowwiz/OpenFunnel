---
source: 471bb9b0ca
slug: e-posta-pazarlama
title: Açık kaynak e-posta pazarlama, kendi sunucunuzda | OpenFunnel
h1: Kişi sayısına göre ücret ödemeden e-posta pazarlaması.
description: Kendi sunucunuzda toplu e-posta ve otomatik e-posta serileri; gönderim Amazon SES, Resend ya da ExtraOrbital ile. Kişi sınırı yok, 1.000 e-posta 0,10 $'dan başlar.
alt: OpenFunnel'da bir e-posta serisi, her mesajın açılma ve tıklanma sayılarıyla
---

Çoğu e-posta aracı, listeniz büyüdükçe daha fazla ücret alır, hiç e-posta göndermediğiniz aylarda bile. OpenFunnel ücretsiz ve açık kaynaklıdır: bir e-posta servisi bağlarsınız, yalnızca giden e-postalar için ödersiniz.

> - **Kişi sayısında sınır yok**, toplu e-posta ve seri sayısında da.
> - Amazon SES ile **1.000 e-posta 0,10 $**, kendi [fiyat sayfasına](https://aws.amazon.com/ses/pricing/) göre.
> - **Kişi satın alınca duran seriler**: kimseye, zaten satın aldığı bir ürün için satış e-postası gitmez.
> - **Aynı seride e-posta ve SMS**, bekleme sürelerini, günleri ve saatleri siz belirlersiniz.

## Gönderim ne kadar tutuyor

| Aylık e-posta | Amazon SES | Resend |
| --- | --- | --- |
| 3.000 | 0,30 $ | Ücretsiz, günde en fazla 100 |
| 50.000 | 5 $ | 20 $ |
| 100.000 | 10 $ | 65 $ |

Amazon 1.000 e-posta için 0,10 $ alıyor. [Resend](https://resend.com/pricing) ise 20 $'lık pakette 50.000 e-posta veriyor, sonraki her 1.000 e-posta 0,90 $. İki servisin fiyatları da 19 Aralık 2026 tarihlidir.

## Toplu e-postalar

Bir kez yazın; herkese ya da belirli etiketleri olanlara gönderin, istemediğiniz etiketleri dışarıda bırakın. Gönderimden önce e-postanın tam olarak kaç kişiye gideceğini görürsünüz. Hemen ya da belirlediğiniz bir saatte gönderebilirsiniz. Sonuçlarda kimin açtığı, kimin tıkladığı ve kimin listeden çıktığı görünür.

## E-posta serileri

Seri, kişinin katıldığı günden itibaren mesajlarınızı arka arkaya gönderir. Kişiler seriye bir [formdan](/features/sales-funnel-builder), bir [tekliften](/features/subscriptions-payment-plans), bir [otomasyondan](/features/marketing-automation) girer ya da elle eklenir.

- Her mesaj önce belirlediğiniz süreyi, sonra izin verdiğiniz günü ve saati bekler.
- Seri, kişi herhangi bir şey satın alınca ya da yalnızca belirli teklifleri alınca durabilir.
- Sonradan mesaj eklerseniz onu serinin sonuna gelmiş kişilere de gönderebilirsiniz.

## Başınız derde girmesin diye

- **Tek tıkla listeden çıkma**, hem e-postanın içinde hem de Gmail ve Apple Mail'in gösterdiği butonda.
- Her pazarlama e-postasının altında **posta adresiniz**, yasa bunu istiyor.
- **Onaylı kayıt (double opt-in)**, kişiler ilk e-postadan önce bir bağlantıya tıklasın isterseniz.
- Göndermeden önce **kendinize test e-postası** ve koyu temada önizleme.
- **Yedekli kişisel alanlar**: `{{first_name|there}}`, kişinin adını bilmiyorsanız "there" yazar.

## Henüz yapamadıkları

- **Geri dönen adresleri kendiliğinden temizlemek.** Geri dönen e-postaları ve spam şikâyetlerini e-posta servisiniz gösterir, OpenFunnel bunları henüz okumuyor.
- Konu satırları için **A/B testi**.
- **E-posta tasarım kütüphanesi.** E-postalar; başlık, görsel ve buton içeren, marka renginizde metinlerdir.

## Sık sorulan sorular

### Bir e-posta servisinde hesabım olması gerekiyor mu?

Siteniz ExtraOrbital'de duruyorsa ve alan adınızı bağladıysanız gönderim sizin için ayarlanır. Başka bir yerdeyse Amazon SES ya da Resend'i bir anahtarla bağlarsınız.

### E-postalarım spam klasörüne düşer mi?

Düşmeyeceğine kimse söz veremez. E-postalar kendi alan adınızdan, bilinen bir servis üzerinden, tek tıkla listeden çıkma seçeneğiyle gider. Gerisi listenize ve yazdıklarınıza bağlı.

### Listemi Mailchimp, systeme.io ya da Kajabi'den taşıyabilir miyim?

Evet, CSV dosyasıyla. Dosyada yazıyorsa listeden çıkmış olanlar burada da listenin dışında kalır. Sütunların adları [kişiler](/features/contacts) sayfasında. [systeme.io'dan](/compare/systeme-io) gelirken dosya yerine bir anahtar yapıştırırsınız, kampanyalarınız da aktarılır.

### Hepsi bir arada platformlardan daha mı ucuz?

Listenize bağlı. 1.000 kişiyle [systeme.io'nun](/compare/systeme-io) ücretsiz paketini geçmek zor. 25.000 kişiyle [ClickFunnels](/compare/clickfunnels) ayda 197 $, [Kajabi](/compare/kajabi) 249 $, [Kartra](/compare/kartra) 549 $. OpenFunnel ise hosting ve e-postalar dahil yaklaşık 50 $ tutuyor.
