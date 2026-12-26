# juice-it

**Giúp game web, giao diện và hoạt ảnh bằng code có cảm giác đã tay hơn mà không đổi cách chúng hoạt động.**

[English](README.md) · [繁體中文](README.zh-TW.md) · [Español](README.es.md) · [Português](README.pt-BR.md) · [ไทย](README.th.md) · **Tiếng Việt** · [日本語](README.ja.md) · [한국어](README.ko.md)

![juice-it](media/hero.gif)

Một skill cho AI agent gồm 15 kỹ thuật, mỗi kỹ thuật có sẵn giá trị khởi đầu, và quy trình kết thúc bằng việc bật tắt để so sánh. Bên trái là bản gốc, bên phải là bản đã thêm.

**[Chơi thử demo](https://theclancyjack.github.io/juice-it/?lang=vi)**<br>Ba cảnh, mỗi hiệu ứng có công tắc riêng, và một nút giữ để xem bản gốc.

## Vì sao có skill này

AI có thể làm ra ngay một game hay trang web chạy được, nhưng kết quả thường nhạt: bấm vào, có gì đó thay đổi, rồi thôi. Skill này dạy agent của bạn bổ sung phần còn thiếu. Nó liệt kê mọi sự kiện trong dự án, chọn phản hồi phù hợp cho từng sự kiện (easing, nén, âm thanh, hạt, rung, thậm chí một đôi mắt), rồi gắn cho mỗi phản hồi một công tắc để bạn so sánh. Luật chơi, chức năng và câu chữ không đổi. Dùng được cho game web, các chi tiết giao diện như nút, bộ đếm, biểu mẫu, và hoạt ảnh hay video làm bằng code. Không phụ thuộc thư viện nào, và có sẵn mức sàn về độ dễ đọc, giảm chuyển động và hiệu năng trên điện thoại.

## Lấy cảm hứng từ bài nói này

Ý tưởng đến từ **[Juice it or lose it](https://www.youtube.com/watch?v=Fy0aCDmgnxg)** của Martin Jonasson và Petri Purho. Trong 15 phút, họ lấy một game phá gạch đơn sơ và thêm từng hiệu ứng nhỏ cho đến khi nó trở nên sống động. Rất khuyến khích bạn xem, kể cả khi bạn không làm game.

## Cài đặt

```bash
npx skills add theclancyjack/juice-it
```

Claude Code:

```bash
claude plugin marketplace add theclancyjack/juice-it
claude plugin install juice-it@juice-it
```

Cài thủ công: chép `skills/juice-it` vào `~/.claude/skills/`. Muốn dùng tiếng Việt, hãy thay `SKILL.md` bằng bản dịch.

## Cách dùng

> Thêm chút juice cho game phá gạch này.
>
> Nút thêm vào giỏ bấm thấy nhạt quá, trau chuốt giúp tôi.
>
> Hoạt ảnh tiêu đề này cần mạnh hơn.

## 15 kỹ thuật

<table>
<tr>
<td width="50%" valign="top"><img src="media/color.gif" alt="Màu sắc" width="100%"><br><b>Màu sắc</b><br>Phân biệt nhân vật chính, mục tiêu và nguy hiểm trước khi thêm hiệu ứng</td>
<td width="50%" valign="top"><img src="media/entrance.gif" alt="Vào cảnh mượt" width="100%"><br><b>Vào cảnh mượt</b><br>Di chuyển, xoay và phóng cùng lúc, vượt quá một chút rồi về; mỗi vật trễ ngẫu nhiên</td>
</tr>
<tr>
<td width="50%" valign="top"><img src="media/follow.gif" alt="Bám theo mượt" width="100%"><br><b>Bám theo mượt</b><br>Mỗi khung hình đi 10% quãng còn lại; không cần thư viện hoạt ảnh</td>
<td width="50%" valign="top"><img src="media/stretch.gif" alt="Nén và giãn" width="100%"><br><b>Nén và giãn</b><br>Giãn theo hướng vận tốc, bẹp xuống khi va chạm</td>
</tr>
<tr>
<td width="50%" valign="top"><img src="media/wobble.gif" alt="Rung lắc" width="100%"><br><b>Rung lắc</b><br>Kết thúc mỗi cú chạm bằng lò xo tắt dần</td>
<td width="50%" valign="top"><img src="media/flash.gif" alt="Chớp trắng khi trúng" width="100%"><br><b>Chớp trắng khi trúng</b><br>Vật bị đánh chuyển trắng rồi trở lại màu cũ</td>
</tr>
<tr>
<td width="50%" valign="top"><img src="media/chain.gif" alt="Phản ứng dây chuyền" width="100%"><br><b>Phản ứng dây chuyền</b><br>Một cú chạm làm mọi vật cùng loại rung nhẹ; trục x trước, trục y trễ 0,05 giây</td>
<td width="50%" valign="top"><img src="media/elasticwall.gif" alt="Môi trường đàn hồi" width="100%"><br><b>Môi trường đàn hồi</b><br>Tường, đường kẻ và khung cong lại khi bị chạm</td>
</tr>
<tr>
<td width="50%" valign="top"><img src="media/sound.gif" alt="Âm thanh" width="100%"><br><b>Âm thanh</b><br>Theo bài nói, đây là thứ đáng công nhất. Mỗi sự kiện một âm; chuỗi liên tiếp lên dần theo thang âm, nghỉ 1 giây thì về đầu</td>
<td width="50%" valign="top"><img src="media/particles.gif" alt="Hạt" width="100%"><br><b>Hạt</b><br>Bắn mảnh nhỏ ngược hướng va chạm; tin vui thì tung confetti</td>
</tr>
<tr>
<td width="50%" valign="top"><img src="media/exit.gif" alt="Rời cảnh đàng hoàng" width="100%"><br><b>Rời cảnh đàng hoàng</b><br>Vật biến mất được đẩy, xoay, tối đi, vỡ và rơi. Làm tối để tách khỏi những vật còn lại</td>
<td width="50%" valign="top"><img src="media/trail.gif" alt="Vệt đuôi" width="100%"><br><b>Vệt đuôi</b><br>Nhớ các vị trí đã qua và vẽ một đường nhỏ dần</td>
</tr>
<tr>
<td width="50%" valign="top"><img src="media/shake.gif" alt="Rung màn hình" width="100%"><br><b>Rung màn hình</b><br>Đẩy khung nhìn ngược hướng va chạm rồi để lò xo kéo về</td>
<td width="50%" valign="top"><img src="media/eyes.gif" alt="Đôi mắt" width="100%"><br><b>Đôi mắt</b><br>Thêm mắt biết nhìn vào thứ quan trọng và biết chớp; miệng đổi theo khoảng cách</td>
</tr>
<tr>
<td width="50%" valign="top"><img src="media/hitstop.gif" alt="Khựng khi trúng đòn" width="100%"><br><b>Khựng khi trúng đòn</b><br>Thời gian gần như dừng lúc va chạm. Có trong mã nguồn, không có trong bài nói</td>
<td width="50%"></td>
</tr>
</table>

**[Đọc toàn bộ skill](translations/SKILL.vi.md)**

| Web | Hoạt ảnh |
| --- | --- |
| ![Web](media/web.gif) | ![Hoạt ảnh](media/animation.gif) |

## Nguồn

Dựa trên bài nói [Juice it or lose it](https://www.youtube.com/watch?v=Fy0aCDmgnxg) của Martin Jonasson và Petri Purho (2012), các giá trị được đối chiếu với [mã nguồn](https://github.com/grapefrukt/juicy-breakout) họ công bố. Đây là dự án độc lập, không liên kết với hai diễn giả. Mã, hình ảnh và GIF ở đây đều được làm mới. Phần hướng dẫn về web, hoạt ảnh và khả năng tiếp cận là do chúng tôi bổ sung.

Bản dịch được thực hiện bằng AI. Rất mong người bản ngữ góp ý chỉnh sửa.

## Giấy phép

[MIT](LICENSE) · [NOTICE](NOTICE)
