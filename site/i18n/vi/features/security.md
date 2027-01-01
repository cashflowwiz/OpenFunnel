---
source: f6f61f04f1
slug: bao-mat-website
title: Bảo mật website bán hàng và bảo vệ người mua | OpenFunnel
h1: Sáu lớp bảo mật, từ thẻ thanh toán đến máy chủ.
description: OpenFunnel bảo vệ việc kinh doanh của bạn thế nào: số thẻ không đi qua website, đăng nhập không cần mật khẩu, khóa API được mã hóa, cơ sở dữ liệu chỉ thuộc về bạn.
alt: Trang đăng nhập của một website OpenFunnel, yêu cầu nhập mã sáu chữ số gửi qua email
---

Website của bạn giữ thông tin khách hàng, các khóa học và cả khóa API của tài khoản thanh toán. Dưới đây là những gì bảo vệ các dữ liệu đó, theo từng lớp, và những phần bạn phải tự lo.

> - **Số thẻ không bao giờ đi qua website của bạn.** Việc nhận thẻ do Stripe, Whop hoặc SquidLane lo.
> - **Không có mật khẩu nào để đánh cắp.** Mọi người đăng nhập bằng mã gửi qua email.
> - **Mỗi người chỉ thấy những gì thuộc về mình**, và lần nào máy chủ của bạn cũng kiểm tra.
> - **Khóa API của bạn được mã hóa**, và cơ sở dữ liệu chỉ thuộc về bạn.

## Lớp bảo mật 1: thanh toán

Người mua nhập thẻ trên trang của Stripe hoặc SquidLane, hoặc trong form của Whop. Website của bạn không bao giờ thấy số thẻ. Để thu tiền gia hạn và bán upsell 1 click, website giữ một mã tham chiếu chỉ dùng được với tài khoản thanh toán của chính bạn.

- **Không ai lén sửa được giá.** Với mỗi đơn hàng, máy chủ của bạn tự tính lại giá offer, phần giảm giá và tổng tiền.
- **Không ai làm giả được khoản thanh toán.** Thông báo từ Stripe, Whop và SquidLane đều có chữ ký, và website của bạn còn hỏi thẳng họ trước khi mở khóa học.
- **Không ai phải trả tiền hai lần vì nhầm lẫn.** Bấm đúp, hay cùng một thông báo gửi đến hai lần, cũng chỉ tính một lần.

## Lớp bảo mật 2: đăng nhập

Không có mật khẩu nào để bị đoán ra, bị dùng lại hay bị mất. Mọi người nhập địa chỉ email rồi nhận một link và một mã sáu chữ số.

- **Mã chỉ dùng được một lần, trong 15 phút.** Nhập sai năm lần là mã hết hiệu lực, và mỗi địa chỉ email được thử mười lần một ngày. Link trong email chào mừng cũng chỉ dùng được một lần, trong ba ngày.
- **Trang đăng nhập không để lộ ai có tài khoản.** Nhập địa chỉ nào cũng nhận cùng một câu trả lời, dù website có biết địa chỉ đó hay không.
- **Phiên đăng nhập tự kết thúc**, sau 30 ngày với thành viên và 7 ngày với quản trị viên. Chỉ một nút bấm là bạn đăng xuất khỏi mọi thiết bị.
- **Website mới chỉ chờ mình bạn.** Không có mã thiết lập bạn nhận lúc khởi tạo thì không ai chiếm được website đó.

## Lớp bảo mật 3: ai được thấy gì

Ở trang nào, với thao tác nào, máy chủ của bạn cũng kiểm tra xem ai đang yêu cầu.

- **Khóa học.** Với bài học bị khóa, website chỉ gửi đi tiêu đề. Không có video hay bài viết nào ẩn trong trang để ai đó lục ra.
- **Trang quản trị.** Chỉ quản trị viên mới mở được. Thành viên vào đó thì chỉ thấy "không tìm thấy trang".
- **Thành viên.** Họ không bao giờ thấy địa chỉ email của nhau. Bài đăng có link, video hoặc file phải chờ bạn duyệt, còn bình luận thì không chèn link được.
- **Ứng dụng AI.** Nếu bạn bật MCP, thành viên có thể cho một ứng dụng đọc khóa học của mình, và chỉ thế thôi. Ứng dụng mất quyền cùng lúc với họ, và bạn có thể ngắt với một thành viên hoặc với tất cả.
- **Cộng tác viên.** Họ thấy đơn hàng và hoa hồng của mình, nhưng không thấy ai đã mua.

## Lớp bảo mật 4: khóa API của bạn

Khóa API bạn dán vào, từ Stripe, Whop, SquidLane, Twilio hay systeme.io, đều được mã hóa trước khi lưu.

- **Chìa khóa giải mã không nằm trong cơ sở dữ liệu.** Chìa khóa này được giữ trong phần cài đặt của máy chủ, nên dù ai đó lấy trộm được một bản sao cơ sở dữ liệu, họ cũng không đọc được khóa API của bạn.
- **Khóa API không bao giờ hiện lại**, kể cả với bạn. Màn hình chỉ cho biết là đã có khóa.
- **Một khóa giới hạn quyền là đủ.** Stripe cho bạn tạo khóa chỉ có đúng những quyền cần thiết. [Hướng dẫn thiết lập](https://github.com/goulagglobal/OpenFunnel#6-connect-your-services) liệt kê các quyền đó.

## Lớp bảo mật 5: chống tấn công vào trang của bạn

Trang của bạn được mã hóa trên đường truyền (HTTPS), và mỗi kiểu tấn công thường gặp đều vướng một rào cản.

- **Đoạn mã lạ bị chèn vào trang sẽ không chạy.** Trình duyệt chỉ chạy những đoạn mã mang một dấu hiệu được tạo ngẫu nhiên cho mỗi lượt truy cập.
- **Chữ vẫn chỉ là chữ.** Những gì khách truy cập và thành viên viết không bao giờ được coi là mã lệnh, và file họ gửi lên cũng không chạy được lệnh nào.
- **Không ai lồng được website của bạn vào website của họ** để lừa người xem bấm vào.
- **Bot bị kìm chân.** Đăng nhập, form đăng ký, đơn hàng, mã giảm giá, bình luận và tin nhắn đều bị giới hạn số lần thử.
- **Pixel quảng cáo không vào các trang cần bảo mật.** Pixel của Google, Meta và TikTok không tải ở trang đăng nhập, trang lời mời và trang hủy đăng ký, vì địa chỉ của các trang này có thể là link riêng tư. Trong khu vực thành viên thì pixel vẫn tải.

## Lớp bảo mật 6: hosting của riêng bạn

OpenFunnel không phải là dịch vụ dùng chung. Website của bạn chạy trên tài khoản của chính bạn, với cơ sở dữ liệu riêng.

- **Không có doanh nghiệp nào khác ở chung.** Nơi khác bị đột nhập thì khách hàng của bạn cũng không bị ảnh hưởng.
- **Chúng tôi không vào được.** Không có tài khoản OpenFunnel nào cả, và website của bạn không gửi gì cho chúng tôi.
- **Ai cũng kiểm tra được.** [Mã nguồn được công khai](https://github.com/goulagglobal/OpenFunnel), cùng với các bài test tự động cho phần thanh toán và quyền truy cập.

## Những phần bạn phải tự lo

- **Hộp thư của bạn.** Ai đọc được email của bạn là đăng nhập được vào website. Hãy bật xác minh hai bước cho hộp thư, và cho cả tài khoản hosting.
- **Mã thiết lập của bạn.** Khi website chưa gửi được email, chỉ cần mã này và địa chỉ email của bạn là đăng nhập được vào trang quản trị. Hãy giữ mã cho riêng mình.
- **Cập nhật.** Bản sửa lỗi chỉ đến được website khi bạn cập nhật, từ [trang khởi tạo](/launch#update). Nội dung và thành viên của bạn vẫn giữ nguyên.
- **Sao lưu.** ExtraOrbital tự sao lưu ở gói trả phí, còn gói miễn phí thì không. Trên máy chủ riêng, bạn tự thiết lập việc này.
- **Đội ngũ của bạn.** Quản trị viên nào cũng thay đổi được mọi thứ, nên hãy chỉ thêm những người bạn tin tưởng.

## Những gì chưa có

- **Phân quyền cho đội ngũ**, để mỗi người chỉ có một số quyền nhất định.
- **Bước xác minh thứ hai khi đăng nhập**, chẳng hạn qua ứng dụng xác thực.
- **Thông báo cookie** cho pixel quảng cáo của bạn.
- **Kiểm định từ bên ngoài.** Chưa có công ty nào kiểm tra mã nguồn, và phần mềm chưa có chứng nhận nào.

## Câu hỏi thường gặp

### Kẻ trộm lấy được bản sao cơ sở dữ liệu của tôi thì thấy gì?

Tên, thông tin liên lạc, đơn hàng, tin nhắn và phần chữ của các khóa học. Không có số thẻ, không có mật khẩu, và không có cách nào đọc được khóa API của bạn.

### Phần mềm mã nguồn mở có kém an toàn hơn không?

Ai cũng đọc được mã nguồn: cả người đi tìm lỗ hổng lẫn người vá lỗ hổng. Điều quan trọng là chạy phiên bản mới nhất, nên hãy cập nhật website mỗi khi có bản mới. [Danh sách cập nhật](/#updates) cho biết có gì thay đổi.

### OpenFunnel có giúp gì về GDPR (luật dữ liệu châu Âu) không?

OpenFunnel lưu bằng chứng của từng lần đồng ý, đặt link hủy đăng ký trong email của bạn, xuất được danh sách liên hệ, và cho bạn xóa liên hệ nào có yêu cầu. Tài khoản của thành viên thì chưa xóa được từ trang quản trị. Chính sách quyền riêng tư thì bạn tự viết, và nếu dùng pixel quảng cáo, bạn phải tự xin phép khách truy cập.

### Trang khởi tạo làm gì với tài khoản ExtraOrbital của tôi?

Trang này chỉ tạo hoặc cập nhật website của bạn, ngoài ra không làm gì khác. Quyền truy cập bạn cấp có hiệu lực tối đa một giờ. Chúng tôi không giữ quyền này: quyền nằm trong trình duyệt của chính bạn, dưới dạng mã hóa, và bị xóa ngay khi website của bạn lên mạng.
