# Festival OCOP Đồng Nai 2026 · Landing page

Landing page song ngữ Việt – Anh cho hội chợ **“Đồng Nai Flavour Market: From Roots to Brands – Từ Mạch Nguồn đến Thương Hiệu”** (Trảng Bom, 05/12/2026). Khách quét QR và xem trên điện thoại.

## 7 trang

| Trang | Địa chỉ | Nội dung |
|---|---|---|
| 1 | `#/1` | Chào mừng – Đất lành, trái ngọt |
| 2 | `#/2` | Hành trình trải nghiệm (Passport, 4 chặng) |
| 3 | `#/3` | Gian 1 · MÚI. |
| 4 | `#/4` | Gian 2 · GAI GAI CLUB |
| 5 | `#/5` | Gian 3 · NAI PANTRY |
| 6 | `#/6` | Gian 4 · ORIGIN CODE |
| 7 | `#/7` | Lời tri ân |

Mỗi trang có địa chỉ riêng, nên có thể in QR mở thẳng vào một gian, ví dụ `<link>/#/4`.

## Sửa nội dung

Toàn bộ chữ (tiếng Việt và tiếng Anh) nằm trong **`src/content.ts`**.

## Logo và hình ảnh

Đặt file vào **`public/img/`** với đúng tên dưới đây (đuôi `.png`, `.jpg` hoặc `.webp` đều được):

| File | Logo |
|---|---|
| `truong.png` | Trường THCS Hùng Vương ✅ |
| `haokhi.png` | Hào khí Đồng Nai ✅ |
| `festival.png` | Festival OCOP Đồng Nai 2026 (nền trong suốt) |
| `mui.jpg` | MÚI. |
| `gaigai.png` | GAI GAI CLUB |
| `naipantry.png` | NAI PANTRY |
| `origin.jpg` | ORIGIN CODE |
| `bando.png` | Bản đồ hương vị Đồng Nai (trang 7) |

Khi chưa có file, trang tự hiện tên thương hiệu thay cho logo.

Tải lên từ GitHub: mở thư mục `public/img` → **Add file → Upload files** → kéo thả → **Commit changes**.

## Chạy thử trên máy

```bash
npm install
npm run dev
```

## Đăng lên mạng

- **Google AI Studio:** Build → **+ → Import from GitHub** → chọn repo này → **Publish**.
- **GitHub Pages (miễn phí):** Settings → Pages → Source: **GitHub Actions**. Link sẽ là `https://mslienenglish2021-ui.github.io/haokhidongnai/`.
