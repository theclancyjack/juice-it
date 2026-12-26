---
name: juice-it
description: "Dùng khi game, tương tác web hoặc hoạt ảnh bằng code đã chạy nhưng cảm giác còn nhạt, hoặc khi người dùng muốn juice, polish, game feel, lực va chạm hay phản hồi đã tay hơn. Thêm phản hồi theo từng lớp, không đổi luật hay chức năng."
---

# Juice it

Juice là phản hồi tối đa cho thao tác tối thiểu. Luật chơi, chức năng và câu chữ giữ nguyên; chỉ tăng phản hồi.

## Các bước

1. **Liệt kê sự kiện.** Mỗi việc người dùng làm hoặc màn hình hiển thị là một dòng: nhấn, trúng, chạm đất, hoàn thành, thất bại, vào, ra. Ghi tần suất. Xong khi mọi xử lý đầu vào và va chạm trong mã đều có trong danh sách.
2. **Gán kỹ thuật.** Chọn từ menu cho từng sự kiện. Càng thường xuyên, phản hồi càng nhỏ; để dành cái lớn nhất cho khoảnh khắc chỉ xảy ra một lần. Xong khi mọi sự kiện đều phản hồi ngay và không có hai sự kiện nào giống hệt nhau.
3. **Mỗi lớp một công tắc.** Dùng đối tượng `JUICE` với một giá trị boolean cho mỗi kỹ thuật và một công tắc tổng. Bắt đầu với thứ rẻ (màu, easing, âm thanh), rồi đến hạt, rung và khựng.
4. **So sánh.** Chạy khi tắt hết và khi bật hết, rồi bật tắt từng lớp. Xóa lớp nào tắt đi mà không ai nhận ra.
5. **Đạt mức sàn** (phần cuối), kiểm từng mục.

## Menu

Các giá trị là điểm khởi đầu cho 60fps và khung nhìn rộng khoảng 800px. Hãy chỉnh theo tỷ lệ của bạn.

| Kỹ thuật | Cách làm | Bắt đầu với |
| --- | --- | --- |
| Màu sắc | Phân biệt nhân vật chính, mục tiêu và nguy hiểm trước khi thêm hiệu ứng | 1 / role |
| Vào cảnh mượt | Di chuyển, xoay và phóng cùng lúc, vượt quá một chút rồi về; mỗi vật trễ ngẫu nhiên | 0.7s, back out, delay 0–0.5s |
| Bám theo mượt | Mỗi khung hình đi 10% quãng còn lại; không cần thư viện hoạt ảnh | rate 0.1 |
| Nén và giãn | Giãn theo hướng vận tốc, bẹp xuống khi va chạm | 1.3 × 0.8, clamp 0.85–1.35 |
| Rung lắc | Kết thúc mỗi cú chạm bằng lò xo tắt dần | spring k 0.25, c 0.1 |
| Chớp trắng khi trúng | Vật bị đánh chuyển trắng rồi trở lại màu cũ | 0.1–0.35s |
| Phản ứng dây chuyền | Một cú chạm làm mọi vật cùng loại rung nhẹ; trục x trước, trục y trễ 0,05 giây | scale 1.2, 0.05s in, 0.6s elastic out |
| Môi trường đàn hồi | Tường, đường kẻ và khung cong lại khi bị chạm | spring k 0.25, c 0.15 |
| Âm thanh | Theo bài nói, đây là thứ đáng công nhất. Mỗi sự kiện một âm; chuỗi liên tiếp lên dần theo thang âm, nghỉ 1 giây thì về đầu | pentatonic, max 12 notes |
| Hạt | Bắn mảnh nhỏ ngược hướng va chạm; tin vui thì tung confetti | 5 / hit, 0.3–0.6s; confetti 20 |
| Rời cảnh đàng hoàng | Vật biến mất được đẩy, xoay, tối đi, vỡ và rơi. Làm tối để tách khỏi những vật còn lại | 2s, gravity 0.4 / frame² |
| Vệt đuôi | Nhớ các vị trí đã qua và vẽ một đường nhỏ dần | 30 frames |
| Rung màn hình | Đẩy khung nhìn ngược hướng va chạm rồi để lò xo kéo về | velocity × 0.5, spring k 0.1, c 0.1 |
| Đôi mắt | Thêm mắt biết nhìn vào thứ quan trọng và biết chớp; miệng đổi theo khoảng cách | blink 0.1s every 2–3s |
| Khựng khi trúng đòn | Thời gian gần như dừng lúc va chạm. Có trong mã nguồn, không có trong bài nói | 0.05s; big hit 0.1s |

## Ba bối cảnh

**Game**: dùng được cả menu. Va chạm giữ nguyên hình dạng gốc; nén, rung và lắc chỉ đổi phần được vẽ. Áp khựng vào hệ số thời gian để hạt cũng dừng theo.

**Web**: dựa vào vào cảnh so le, nút bị nén, con số vượt quá rồi về, phần tử bên cạnh nhích nhẹ và một khoảnh khắc lớn khi hoàn thành. Chỉ animate transform và opacity. Phản hồi ngay ở pointerdown, chạy chức năng lập tức, hoạt ảnh theo sau. Âm thanh chỉ bật sau thao tác của người dùng và tắt được. Để rung cả trang và khựng cho game; khi biểu mẫu lỗi, chỉ rung đúng ô đó.

**Hoạt ảnh và video bằng code**: không có đầu vào, nên phản hồi theo nhịp: chạm đất, chữ xuất hiện, chuyển cảnh. Tính mỗi khung hình chỉ từ thời gian `t` và cố định seed ngẫu nhiên để lần render nào cũng giống nhau. Thay lò xo bằng `exp(-7t)*sin(70t)`. Tạo khựng bằng cách ánh xạ lại dòng thời gian. Đặt âm thanh đúng khung hình va chạm.

## Hàm hỗ trợ

Không phụ thuộc thư viện. `f` là số bước 1/60 giây trong khung hình này, nên màn hình 120Hz cho cảm giác y hệt. Nếu dự án đã có thư viện hoạt ảnh, hãy dùng nó và chỉ mang theo các giá trị.

```js
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const ease={
  quad:t=>1-(1-t)**2,
  back:t=>1+2.70158*(t-1)**3+1.70158*(t-1)**2,
  elastic:t=>t<=0?0:t>=1?1:2**(-10*t)*Math.sin((t-.075)*2*Math.PI/.3)+1
};
const prog=(age,delay,dur)=>clamp((age-delay)/dur,0,1);           // ease.back(prog(t, delay, .7))
const follow=(x,target,rate,f)=>target+(x-target)*(1-rate)**f;
const spring=(s,k,c,f)=>{s.v+=(-k*s.x-c*s.v)*f;s.x+=s.v*f};       // s={x:0,v:0}; on impact: s.v+=power
const jelly=age=>age<0?0:age<.05?.2*age/.05:.2*(1-ease.elastic(clamp((age-.05)/.6,0,1))); // scale=1+jelly(age)
const rng=s=>()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}; // seeded random
// CSS overshoot: cubic-bezier(.34,1.56,.64,1)
```

## Mức sàn

- **Dễ nhìn**: khi bật hết, vẫn nhận ra ngay nhân vật chính, mục tiêu và nguy hiểm, chữ vẫn đọc được. Nếu không, bớt hạt và rung trước.
- **Không chậm đi**: vẫn thao tác được trong lúc phản hồi; bấm nhanh không bị dồn hàng hay lỗi.
- **Giảm chuyển động**: khi có `prefers-reduced-motion`, tắt rung, khựng, chớp và chuyển động lớn; giữ màu, mờ dần và âm thanh. Không chớp toàn màn hình quá 3 lần mỗi giây.
- **Chạy tốt trên điện thoại**: giới hạn và tái sử dụng hạt; kiểm tra ở tốc độ của điện thoại tầm trung.
- **Tắt tiếng được**: không có âm thanh vẫn đủ thông tin.

Bàn giao kèm công tắc hoặc bản trước và sau để người dùng tự đánh giá.
