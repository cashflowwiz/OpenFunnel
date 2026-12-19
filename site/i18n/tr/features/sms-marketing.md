---
source: 17f7084f1d
slug: sms-pazarlama
title: Kendi Twilio hesabınızla SMS pazarlaması | OpenFunnel
h1: Kendi Twilio hesabınızdan SMS pazarlaması.
description: Kendi Twilio numaranızdan SMS gönderin, tek başına ya da e-posta serilerinin içinde. Çift yönlü gelen kutusu, otomatik STOP, ülkeye göre gönderim saatleri. Açık kaynak.
alt: OpenFunnel'da bir müşteriyle SMS yazışması
---

Twilio numaranızı bağlayın, OpenFunnel SMS'lerinizi o numaradan göndersin: bütün bir gruba, bir e-posta serisinin içinde ya da bir otomasyondan. Twilio ücretini doğrudan sizden alır, OpenFunnel üstüne bir şey eklemez.

> - **Twilio'nun kendi fiyatı**: ABD'de gönderilen bir SMS 0,0083 $, artı operatör ücreti ([fiyat sayfası](https://www.twilio.com/en-us/sms/pricing/us), 19 Aralık 2026).
> - **Çift yönlü gelen kutusu**: yanıtlar OpenFunnel'a düşer, siz de oradan cevap yazarsınız.
> - **STOP, START ve HELP otomatik işlenir**, İngilizce ve Fransızca.
> - **Kimse uykusundan uyanmaz**: SMS'ler, izin verdiğiniz saatlerde, alıcının yerel saatine göre gider.

## SMS'i nerelerde kullanabilirsiniz

- SMS izni veren herkese ya da belirli etiketlere **toplu SMS** olarak.
- İki e-posta arasında, **bir seride**: pazartesi e-posta, perşembe SMS.
- **Bir [otomasyonda](/features/marketing-automation)**: kayıttan bir saat sonra ya da ödeme başarısız olunca SMS.

Göndermeden önce SMS'in kaç kişiye gideceğini ve kaç parça sayılacağını görürsünüz. Bir emoji ya da Türkçe karakter, tek SMS'i ikiye çıkarıp fiyatını ikiye katlayabilir.

## Ülkeye göre gönderim saatleri

| Alıcı nerede | Günler | Saatler, alıcının yerel saatiyle |
| --- | --- | --- |
| ABD | Her gün | 08:00-21:00 |
| Fransa | Pazartesiden cumartesiye, resmî tatiller hariç | 08:00-21:30 |
| Diğer her yer | Pazartesiden cumartesiye | 09:00-20:00 |

Bunlar başlangıç kuralları. Değiştirebilir, yeni ülke ekleyebilirsiniz. Bu saatlerin dışında yazılan bir SMS, bir sonraki uygun saati bekler.

## İzin ve kanıtı

Kişiler izni bir [formda](/features/landing-page-builder), telefon alanının yanında, sizin yazdığınız metinle verir. OpenFunnel bu metni, sayfayı ve tarihi saklar. STOP yazan kişi, START yazana kadar başka SMS almaz.

## Yapmadıkları

- **Sizi operatörlere kaydettirmek.** ABD'de işletmeler, SMS göndermeden önce markalarını ve kampanyalarını kaydettirmek zorunda. Bunu Twilio'da yaparsınız.
- **Görsel göndermek.** Şimdilik yalnızca SMS.
- **WhatsApp.**

## Sık sorulan sorular

### Twilio'dan başka bir sağlayıcı kullanabilir miyim?

Henüz hayır. Şu an yalnızca Twilio bağlı.

### Hangi ülkelere SMS gönderebilirim?

Twilio hesabınızın ve numaranızın izin verdiği ülkelere. Fiyatlar ve kurallar ülkeden ülkeye çok değişir, önce Twilio'dan kontrol edin.

### Alıcılar yanıt verebilir mi?

Evet, numaranız SMS alabiliyorsa. Gelen mesaj OpenFunnel'da bir yazışma açar ve [kişinin](/features/contacts) profilinde görünür. Numara yerine yalnızca bir adla gönderilen SMS'lere ise yanıt verilemez.

### Diğer platformlar SMS'i nasıl ücretlendiriyor?

ClickFunnels da Twilio hesabınızı kullanıyor. HighLevel her SMS için paketin üzerine ayrıca ücret alıyor, SamCart ise başka bir araç gerektiriyor. Ayrıntılar [HighLevel karşılaştırmasında](/compare/gohighlevel).
