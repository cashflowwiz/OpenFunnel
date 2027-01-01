---
source: f6f61f04f1
slug: site-guvenligi
title: Güvenlik: sitenizi ve müşterilerinizi neler koruyor | OpenFunnel
h1: Karttan sunucuya altı katmanlı güvenlik.
description: OpenFunnel işinizi nasıl koruyor: sitenize hiç ulaşmayan kart numaraları, şifre gerektirmeyen giriş, şifrelenen anahtarlar ve yalnızca size ait bir veritabanı.
alt: Bir OpenFunnel sitesinin giriş sayfası, e-postayla gönderilen altı haneli kodu istiyor
---

Sitenizde müşterilerinizin bilgileri, kurslarınız ve ödeme hesabınızın anahtarları duruyor. Bu sayfa bunları neyin koruduğunu katman katman anlatıyor, size neyin düştüğünü de söylüyor.

> - **Kart numaraları sitenize hiç ulaşmaz.** Onları Stripe, Whop ya da SquidLane alır.
> - **Çalınacak bir şifre yok.** Herkes e-postayla gelen bir kodla giriş yapar.
> - **Herkes yalnızca kendine ait olanı görür**, sunucunuz da bunu her seferinde kontrol eder.
> - **Anahtarlarınız şifrelenir**, veritabanınız da yalnızca size aittir.

## 1. katman: ödemeler

Alıcılar kart bilgilerini Stripe'ın veya SquidLane'in sayfasına ya da Whop'un formuna yazar. Siteniz kart numarasını hiç görmez. Abonelik yenilemeleri ve tek tıkla kabul edilen teklifler için, yalnızca kendi hesabınızda işe yarayan bir referans kodu saklar.

- **Fiyatla kimse oynayamaz.** Sunucunuz her siparişte teklifi, indirimi ve toplamı yeniden hesaplar.
- **Kimse ödemiş gibi yapamaz.** Stripe, Whop ve SquidLane'den gelen bildirimler imzalıdır, siteniz de bir kursu açmadan önce doğrudan onlara sorar.
- **Kimse yanlışlıkla iki kez ödemez.** Çift tıklama ya da iki kez gönderilen aynı bildirim bir kez sayılır.

## 2. katman: giriş

Tahmin edilecek, her yerde kullanılacak ya da unutulacak bir şifre yok. Kişi e-posta adresini yazar, bir bağlantı ve altı haneli bir kod alır.

- **Kod bir kez kullanılır, 15 dakika geçerlidir.** Beş yanlış denemeden sonra geçersiz olur, aynı adres için günde en fazla on deneme yapılabilir. Hoş geldin e-postasındaki bağlantı da bir kez kullanılır, üç gün geçerlidir.
- **Giriş sayfası kimseyi ele vermez.** Adres sitede kayıtlı olsun olmasın, yanıt hep aynıdır.
- **Oturumlar kendiliğinden kapanır**: üyelerinki 30 gün, yöneticilerinki 7 gün sonra. Tek bir buton sizi bütün cihazlardan çıkarır.
- **Yeni site sizi bekler.** Yayına alırken size verilen kurulum kodu olmadan siteyi kimse sahiplenemez.

## 3. katman: kim neyi görür

Sunucunuz her sayfada ve her işlemde isteğin kimden geldiğini kontrol eder.

- **Kurslar.** Kilitli bir ders yalnızca başlığını gönderir. Sayfanın içinden çıkarılabilecek gizli bir video ya da metin yoktur.
- **Yönetim paneli.** Sayfaları yalnızca yöneticilere açılır. Bir üye açmaya çalışırsa "bulunamadı" yanıtını alır.
- **Üyeler.** Birbirlerinin e-posta adresini asla görmezler. Bağlantı, video ya da dosya içeren gönderiler onayınızı bekler, yorumlara bağlantı konamaz.
- **Yapay zekâ uygulamaları.** MCP'yi açarsanız bir üye, bir uygulamanın kendi kurslarını okumasına izin verebilir, başka hiçbir şeyi değil. Üye erişimini kaybedince uygulama da kaybeder; tek bir üye için ya da herkes için kapatabilirsiniz.
- **Satış ortakları.** Kendi satışlarını ve komisyonlarını görürler, kimin satın aldığını görmezler.

## 4. katman: anahtarlarınız

Stripe, Whop, SquidLane, Twilio ya da systeme.io'dan alıp yapıştırdığınız anahtarlar kaydedilmeden önce şifrelenir.

- **Onları açan bilgi veritabanında değil.** Sunucunuzun ayarlarında durur, bu yüzden veritabanınızın çalınan bir kopyasıyla anahtarlarınız okunamaz.
- **Bir daha hiç gösterilmez**, size bile. Ekranda yalnızca bir anahtarın kayıtlı olduğu yazar.
- **Kısıtlı bir anahtar yeter.** Stripe, yalnızca gereken yetkileri olan bir anahtar oluşturmanıza izin veriyor. Bu yetkilerin listesi [kurulum rehberinde](https://github.com/goulagglobal/OpenFunnel#6-connect-your-services).

## 5. katman: sayfalarınıza yönelik saldırılar

Sayfalarınız ziyaretçiye şifreli bağlantıyla (HTTPS) gider, sık görülen saldırıların her biri de karşısında bir engel bulur.

- **Sayfaya gizlice sokulan kod çalışmaz.** Tarayıcı yalnızca, her ziyarette rastgele seçilen bir işareti taşıyan kodları çalıştırır.
- **Metin, metin olarak kalır.** Ziyaretçilerin ve üyelerin yazdıkları asla kod olarak işlenmez, gönderdikleri dosyalar da hiçbir şey çalıştıramaz.
- **Kimse sitenizi kendi sitesinin içine yerleştiremez**, insanları bu yolla kandırıp bir yere tıklatamaz.
- **Botlar frenlenir.** Giriş, kayıt formu, sipariş, indirim kodu, yorum ve mesajlarda deneme sayısı sınırlıdır.
- **Reklam pikselleri hassas sayfalara girmez.** Google, Meta ve TikTok pikselleri giriş, davet ve listeden çıkma sayfalarında yüklenmez, çünkü bu sayfaların adresi kişiye özel bir bağlantı olabilir. Üye alanında ise yüklenir.

## 6. katman: kendi hosting'iniz

OpenFunnel ortak kullanılan bir servis değil. Siteniz kendi hesabınızda, kendi veritabanıyla çalışır.

- **İçinde başka bir işletme yok.** Başka bir siteye sızılması sizin müşterilerinize dokunmaz.
- **Biz de giremeyiz.** OpenFunnel hesabı diye bir şey yok, siteniz de bize hiçbir şey göndermez.
- **İsteyen herkes kontrol edebilir.** [Kod herkese açık](https://github.com/goulagglobal/OpenFunnel), ödemeler ve erişim için yazılan otomatik testler de öyle.

## Size düşenler

- **E-posta kutunuz.** E-postalarınızı okuyabilen biri sitenize de girebilir. E-posta hesabınızda ve hosting hesabınızda iki adımlı doğrulamayı açın.
- **Kurulum kodunuz.** Siteniz e-posta gönderebilene kadar, bu kod ve e-posta adresiniz yönetici olarak giriş yapmaya yeter. Kodu kimseyle paylaşmayın.
- **Güncellemeler.** Bir düzeltme, sitenizi [kurulum sayfasından](/launch#update) güncellediğinizde size ulaşır. İçeriğiniz ve üyeleriniz yerinde kalır.
- **Yedekler.** ExtraOrbital ücretli paketinde yedek alıyor, ücretsiz paketinde almıyor. Kendi sunucunuzda yedeklemeyi siz ayarlarsınız.
- **Ekibiniz.** Her yönetici her şeyi değiştirebilir, o yüzden yalnızca güvendiğiniz kişileri ekleyin.

## Henüz yapamadıkları

- Yetkilerin yalnızca bir kısmını veren **ekip rolleri**.
- **Girişte ikinci bir adım**, örneğin bir doğrulama uygulaması.
- Reklam pikselleriniz için **çerez bildirimi**.
- **Dışarıdan bir denetim.** Kodu hiçbir firma incelemedi, bir sertifikası da yok.

## Sık sorulan sorular

### Veritabanımın bir kopyasını çalan kişi ne bulur?

Adlar, iletişim bilgileri, siparişler, mesajlar ve kurslarınızın metinleri. Kart numarası ya da şifre bulamaz, anahtarlarınızı da okuyamaz.

### Açık kaynaklı yazılım daha mı az güvenli?

Kodu herkes okuyabilir: güvenlik açığı arayanlar da, o açıkları kapatanlar da. Önemli olan en yeni sürümü kullanmak, o yüzden yeni bir sürüm çıkınca sitenizi güncelleyin. Nelerin değiştiği [yenilikler listesinde](/#updates) yazıyor.

### KVKK ve Avrupa'daki GDPR konusunda yardımcı oluyor mu?

Verilen her iznin kanıtını saklar, e-postalarınıza listeden çıkma bağlantısı koyar, kişilerinizi dışa aktarır ve silinmek isteyen kişinin kaydını silmenizi sağlar. Üye hesapları henüz yönetim panelinden silinemiyor. Gizlilik politikanızı yazmak size düşer. Reklam pikseli kullanıyorsanız bunun iznini de siz istersiniz.

### Kurulum sayfası ExtraOrbital hesabımla ne yapar?

Sitenizi oluşturur ya da günceller, başka bir şey yapmaz. Verdiğiniz erişim izni en fazla bir saat sürer. Biz onu saklamayız: şifrelenmiş olarak kendi tarayıcınızda kalır, siteniz yayına girer girmez de silinir.
