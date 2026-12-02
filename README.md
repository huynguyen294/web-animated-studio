# Web Animated Studio (ai-artifacts-animated)

Dự án Remotion dùng để dựng các video ngắn (Shorts dọc 9:16) và video hướng dẫn giới thiệu extension **AI Artifacts**. Toàn bộ code là JavaScript thuần (`.js` / `.jsx`, ESM), không dùng TypeScript.

## Công nghệ

- [Remotion](https://www.remotion.dev/) 4.0.545 (`remotion`, `@remotion/cli`, `@remotion/player`)
- React 18, `lucide-react`
- Python (thư mục `plans/`) để cắt, đồng bộ và dựng lại video demo gốc bằng ffmpeg

## Yêu cầu

- Node.js và npm
- Python 3 cùng `ffmpeg`, `numpy`, `Pillow`, `scipy` (chỉ cần khi chạy các script trong `plans/`)

## Bắt đầu

```bash
npm install
npm run dev        # Remotion Studio tại http://localhost:8080
npm run dev:vi     # Studio với props tiếng Việt cho Short 1
```

Studio tự hot-reload khi file thay đổi. Cổng Studio là 8080, cổng renderer là 8081 (cấu hình trong [remotion.config.js](remotion.config.js)).

## Theme Gallery

Trang web độc lập (Vite + `@remotion/player`) để xem bảng token và preview các component shared theo từng theme:

```bash
npm run gallery        # Chạy gallery tại http://localhost:5173
npm run gallery:build  # Build tĩnh ra out/gallery
```

## Render

```bash
npm run render:short1-hook
```

Với các composition khác, dùng CLI trực tiếp:

```bash
npx remotion render src/index.js <CompositionId> out/<ten-file>.mp4
```

Ví dụ: `npx remotion render src/index.js VT2-Full-Video out/vt2-full.mp4`. Tất cả `CompositionId` được khai báo trong [src/Root.jsx](src/Root.jsx). Thư mục `out/` bị git bỏ qua.

## Cấu trúc thư mục

```text
src/
  index.js, Root.jsx          Đăng ký toàn bộ composition
  tokens/                     Hệ thống theme token (base, extendTheme, themes/, ThemeContext)
  components/legacy/          Component của các video cũ (BackgroundCanvas, KaraokeCaptions, KineticHeader)
  components/shared/          Component dùng chung theo theme token (backgrounds, KineticWordLine, ElevatedBulletRow, FloatingLogoDisc)
  shorts/
    short-01/                 Short 1 (7 section), có locales en/vi
    short-01-v2/              Phiên bản V2 (Section 1 đến 3)
    short-01-vt1/             Video VT1: What is Artifact / Why you need it / How to use
    short-01-vt2/             Video VT2: Plan better with your coding agent (4 section)
  guides/
    installation-guide/       Video hướng dẫn cài đặt (5 section)
gallery/                      Trang Vite xem danh sách theme, token và preview component shared
public/                       Asset tĩnh (icon, media), mỗi video có thư mục raw/
plans/                        Script Python dựng video demo và ghi chú ý tưởng
```

### Nhóm composition chính

| Nhóm | Tiền tố ID | Ghi chú |
| --- | --- | --- |
| Short 1 | `Short1-*` | Gồm Full Video, các bản Preview theo section và Beat 1 đến 4 |
| Short 1 V2 | `Short1-V2-*` | Section 1 đến 3 |
| VT1 | `VT1-*` | Full Video, Preview và 3 section |
| VT2 | `VT2-*` | Full Video, Preview và 4 section |
| Installation Guide | `Guide-*` | Full Video, Preview và 5 section |

Mỗi video có file `*Data.js` chứa timing (số frame từng section) và `*Context.jsx` chứa state dùng chung.

## Đa ngôn ngữ (Short 1)

Short 1 có locale tại `src/shorts/short-01/locales/` (`en.js`, `vi.js`, `bgm.js`). Chọn ngôn ngữ qua props:

- `props.en.json`, `props.vi.json` trong cùng thư mục
- Truyền bằng `--props=<path>` hoặc dùng sẵn `npm run dev:vi`

## Media gốc (raw)

File video, audio (`.mp4`, `.mov`, `.mp3`, `.wav`) **không được commit** (xem [.gitignore](.gitignore)). Mỗi thư mục `public/<video>/raw/` có `README.md` liệt kê file cần đặt vào trước khi dựng. Các script trong `plans/` tạo ra các clip demo (1080x1920, 30fps, H.264) từ footage gốc.

## Quy ước

- Chỉ dùng JavaScript thuần, không thêm file `.ts` / `.tsx`.
- Không cần tự khởi động lại dev server sau khi sửa code, Studio tự reload.
