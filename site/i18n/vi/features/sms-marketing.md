---
source: 17f7084f1d
slug: sms-marketing
title: SMS marketing qua tài khoản Twilio của chính bạn | OpenFunnel
h1: SMS marketing trên tài khoản Twilio của bạn.
description: Gửi SMS từ số Twilio của bạn, gửi riêng hoặc xen vào chuỗi email. Có hộp thư hai chiều, tự xử lý tin STOP, khung giờ gửi cho từng nước. Mã nguồn mở.
alt: Một cuộc trò chuyện SMS với khách hàng trong OpenFunnel
---

Kết nối số Twilio của bạn, và OpenFunnel gửi SMS từ số đó: cho cả một nhóm, xen trong chuỗi email, hoặc từ một kịch bản tự động. Twilio tính tiền trực tiếp với bạn, OpenFunnel không thu thêm gì.

> - **Đúng giá của Twilio**: 0,0083 USD cho một tin gửi tại Mỹ, cộng phí nhà mạng, theo [trang giá của họ](https://www.twilio.com/en-us/sms/pricing/us) ngày 19/12/2026.
> - **Hộp thư hai chiều**: tin trả lời về ngay trong OpenFunnel, và bạn trả lời tại đó.
> - **Tự xử lý STOP, START và HELP**, bằng tiếng Anh và tiếng Pháp.
> - **Không đánh thức ai**: SMS chỉ gửi trong khung giờ bạn cho phép, theo giờ địa phương của người nhận.

## Dùng SMS vào việc gì

- **Gửi hàng loạt**, cho tất cả những ai đồng ý nhận SMS hoặc cho một số tag.
- **Trong một chuỗi**, xen giữa hai email: thứ Hai một email, thứ Năm một tin SMS.
- **Trong [kịch bản tự động](/features/marketing-automation)**: một tin SMS sau khi khách đăng ký một giờ, hoặc khi thanh toán thất bại.

Trước khi gửi, bạn thấy bao nhiêu người sẽ nhận và mỗi tin được tính thành mấy phần. Tin tiếng Việt có dấu, hay tin có emoji, chứa được chưa đến một nửa số ký tự của tin không dấu: chỉ cần dài hơn một chút là bị tính thành hai tin, và giá tăng gấp đôi.

## Khung giờ gửi theo từng nước

| Người nhận ở | Ngày | Giờ, theo giờ địa phương của họ |
| --- | --- | --- |
| Mỹ | Tất cả các ngày | 8 giờ đến 21 giờ |
| Pháp | Thứ Hai đến thứ Bảy, không bao giờ vào ngày lễ | 8 giờ đến 21 giờ 30 |
| Các nước khác | Thứ Hai đến thứ Bảy | 9 giờ đến 20 giờ |

Đây là các quy tắc ban đầu. Bạn có thể sửa và thêm nước khác. Tin soạn ngoài khung giờ này sẽ chờ đến khung giờ kế tiếp.

## Có đồng ý, có bằng chứng

Người nhận đồng ý ngay trên [form](/features/landing-page-builder), cạnh ô số điện thoại, với câu chữ do bạn viết. OpenFunnel lưu lại câu chữ đó, trang và ngày. Ai trả lời STOP thì không nhận thêm gì nữa, cho đến khi họ nhắn START.

## Những gì OpenFunnel không làm

- **Đăng ký với nhà mạng thay bạn.** Tại Mỹ, doanh nghiệp phải đăng ký thương hiệu và chiến dịch trước khi nhắn tin. Bạn làm việc này trong Twilio.
- **Gửi hình ảnh.** Hiện tại chỉ gửi được chữ.
- **WhatsApp.**

## Câu hỏi thường gặp

### Tôi dùng nhà cung cấp khác ngoài Twilio được không?

Chưa được. Hiện chỉ có Twilio được kết nối.

### Tôi nhắn được đến những nước nào?

Những nước mà tài khoản và số Twilio của bạn cho phép. Giá và quy định mỗi nước một khác, nên hãy xem trong Twilio trước.

### Người nhận có trả lời được không?

Được, nếu số của bạn nhận được SMS. Tin của họ mở ra một cuộc trò chuyện trong OpenFunnel và hiện trong [hồ sơ liên hệ](/features/contacts). Nếu người gửi chỉ là một cái tên (brandname) thì không nhận được tin trả lời.

### Các nền tảng khác tính tiền SMS thế nào?

ClickFunnels cũng gửi qua tài khoản Twilio của bạn. HighLevel tính tiền từng tin, ngoài giá gói, còn SamCart phải dùng thêm công cụ khác. Bài [so sánh với HighLevel](/compare/gohighlevel) nói rõ hơn.
