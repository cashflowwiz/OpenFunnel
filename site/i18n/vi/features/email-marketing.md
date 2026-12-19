---
source: 471bb9b0ca
slug: phan-mem-email-marketing
title: Phần mềm email marketing mã nguồn mở, tự host | OpenFunnel
h1: Email marketing không tính tiền theo số liên hệ.
description: Email hàng loạt và chuỗi email trên máy chủ của bạn, gửi qua Amazon SES, Resend hoặc ExtraOrbital. Không giới hạn liên hệ, từ 0,10 USD cho mỗi 1.000 email.
alt: Một chuỗi email trong OpenFunnel, với lượt mở và lượt click của từng email
---

Phần lớn công cụ email thu nhiều tiền hơn khi danh sách của bạn dài ra, kể cả tháng bạn không gửi gì. OpenFunnel miễn phí và mã nguồn mở: bạn kết nối một dịch vụ gửi email, và chỉ trả tiền cho những email thực sự gửi đi.

> - **Không giới hạn liên hệ**, số lần gửi hàng loạt hay số chuỗi email.
> - **0,10 USD cho mỗi 1.000 email** với Amazon SES, theo [trang giá của họ](https://aws.amazon.com/ses/pricing/).
> - **Chuỗi email tự dừng khi khách mua**, nên không ai nhận email chào bán thứ họ đã có.
> - **Email và SMS trong cùng một chuỗi**, với thời gian chờ, ngày và giờ do bạn chọn.

## Chi phí gửi email

| Số email mỗi tháng | Amazon SES | Resend |
| --- | --- | --- |
| 3.000 | 0,30 USD | Miễn phí, tối đa 100 email mỗi ngày |
| 50.000 | 5 USD | 20 USD |
| 100.000 | 10 USD | 65 USD |

Amazon tính 0,10 USD cho mỗi 1.000 email. Gói 20 USD của [Resend](https://resend.com/pricing) gồm 50.000 email, sau đó là 0,90 USD cho mỗi 1.000 email thêm. Cả hai trang giá đều được truy cập ngày 19/12/2026.

## Email hàng loạt

Viết một lần, rồi gửi cho tất cả hoặc cho những người có tag nhất định, trừ ra các tag bạn chọn. Bạn thấy chính xác số người nhận trước khi gửi, và có thể gửi ngay hoặc hẹn giờ. Kết quả cho biết ai đã mở, ai đã bấm vào link và ai đã hủy đăng ký.

## Chuỗi email

Chuỗi email gửi lần lượt từng email, tính từ ngày một người bước vào chuỗi. Họ vào chuỗi qua [form](/features/sales-funnel-builder), [offer](/features/subscriptions-payment-plans), [kịch bản tự động](/features/marketing-automation), hoặc do bạn thêm bằng tay.

- Mỗi email chờ đủ thời gian bạn đặt, rồi chờ đến ngày giờ được phép gửi.
- Chuỗi có thể dừng khi khách mua bất cứ thứ gì, hoặc khi họ mua những offer nhất định.
- Sau này thêm một email mới, bạn có thể gửi cho cả những người đã đi hết chuỗi.

## Những thứ giúp bạn tránh rắc rối

- **Hủy đăng ký bằng một cú bấm**, ngay trong email và ở nút mà Gmail và Apple Mail hiển thị.
- **Địa chỉ bưu điện của bạn** ở cuối mỗi email marketing, theo yêu cầu của luật.
- **Xác nhận đăng ký**, nếu bạn muốn mọi người bấm vào một link trước khi nhận bất cứ thứ gì.
- **Gửi thử cho chính mình**, và xem trước ở chế độ tối, trước khi gửi thật.
- **Cá nhân hóa kèm chữ dự phòng**: `{{first_name|there}}` hiện chữ "there" khi bạn không biết tên người nhận.

## Những gì chưa có

- **Tự loại email bị trả lại.** Dịch vụ email của bạn cho thấy email bị trả lại và báo cáo spam, nhưng OpenFunnel chưa đọc được dữ liệu đó.
- **A/B test** tiêu đề email.
- **Kho mẫu email.** Email gồm chữ, tiêu đề, hình ảnh và nút bấm, theo màu thương hiệu của bạn.

## Câu hỏi thường gặp

### Tôi có cần tài khoản ở một dịch vụ gửi email không?

Nếu bạn chạy trên ExtraOrbital và kết nối tên miền, phần gửi email được thiết lập sẵn. Ở nơi khác, bạn kết nối Amazon SES hoặc Resend bằng một khóa API.

### Email của tôi có bị vào spam không?

Không ai hứa chắc được điều đó. Email gửi đi từ tên miền của bạn, qua một dịch vụ có tên tuổi, kèm nút hủy đăng ký bằng một cú bấm. Phần còn lại tùy vào danh sách và nội dung bạn viết.

### Tôi mang danh sách từ Mailchimp, systeme.io hay Kajabi sang được không?

Được, bằng file CSV. Ai đã hủy đăng ký thì vẫn giữ nguyên trạng thái đó, nếu file có ghi. Trang về [danh sách liên hệ](/features/contacts) liệt kê các cột. Riêng với [systeme.io](/compare/systeme-io), bạn chỉ cần dán một khóa API, và các chiến dịch email cũng được chuyển sang.

### Có rẻ hơn nền tảng all-in-one không?

Tùy danh sách của bạn. Với 1.000 liên hệ, khó có gì qua được gói miễn phí của [systeme.io](/compare/systeme-io). Với 25.000, [ClickFunnels](/compare/clickfunnels) tốn 197 USD mỗi tháng, [Kajabi](/compare/kajabi) 249 USD và [Kartra](/compare/kartra) 549 USD. OpenFunnel tốn khoảng 50 USD, đã gồm hosting và email.
