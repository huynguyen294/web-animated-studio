# Handoff — Series video quảng bá AI Artifacts (YouTube + X + Reddit), animation sinh bằng AI — 2026-11-22

> **Reception Rules for the Next AI:**
>
> 1. Kế thừa các quyết định và phân tích bên dưới theo đúng trạng thái đã ghi (`[Approved Verbatim]`, `[Decided]`, `[Verified]`, `[User-confirmed]` so với `[AI-inferred]`, `[Unverified]`). Không suy luận lại từ đầu những gì đã chốt; chỉ mở lại khi có bằng chứng mới, mâu thuẫn, hoặc người dùng yêu cầu xem xét lại.
> 2. Không đề xuất lại các hướng trong mục **Rejected Angles** trừ khi điều kiện mở lại được đáp ứng.
> 3. Không đọc lại tài liệu/nguồn chỉ để dựng lại những gì đã ghi ở đây. Chỉ mở nguồn trong **Reference Map** khi bước tiếp theo cần chi tiết chưa được trích.
> 4. Phân biệt **Awaiting User Decision** (không tự quyết thay người dùng) với **Unknown External Facts** và **Unverified Discrepancies**.

## 1. Context, History Coverage & Current Stopping Point

- **Active Objective:** Làm một series video quảng bá extension AI Artifacts trên YouTube, X và Reddit, dạng animation giống một bản presentation có chuyển động, có giọng đọc, do AI coding agent viết code rồi render ra MP4. Người dùng không tự viết code.
- **Compacted History Scope:** Từ tin nhắn "Tôi dự kiến sẽ làm series youtube + x + reddit…" đến yêu cầu handoff. Phần trước đó (viết tweet cho tính năng "Artifacts in Conversation") chỉ được mang sang ở những quyết định ảnh hưởng đến series (mục 2.6). Không gộp từ handoff nào trước đó.
- **State at Pause:** Đã chốt phong cách và quy trình sản xuất (programmatic video kiểu Remotion + giọng đọc + phụ đề karaoke), đã kiểm tra chi phí. **Chưa có** kịch bản hoàn chỉnh, prompt dựng template, hay dòng code nào. Đang chờ người dùng chọn ngôn ngữ video, kiểu giọng, và agent cụ thể để viết prompt đầu tiên.

## 2. Valuable Synthesized Analyses

### 2.1. Phong cách và quy trình sản xuất: programmatic video

- **Kết luận:** Phong cách người dùng muốn là _programmatic video_: AI coding agent đọc kịch bản và tự viết code web (HTML/CSS/SVG/React) cho từng cảnh, sau đó render ra MP4. Không dùng mô hình AI tạo video điểm ảnh (kiểu Sora/Kling) và không dựng tay trên After Effects `[User-confirmed]` (người dùng gửi 2 ảnh mô tả kỹ thuật này và hỏi "có hiểu phong cách tôi muốn không"; sau đó xác nhận qua ảnh tham chiếu thứ 3).
- **Cơ chế (từ ảnh người dùng gửi):**
  - Dấu hiệu nhận biết: thẻ bo góc có viền sáng và nền kính mờ, cửa sổ terminal kiểu macOS, nút toggle, chữ gạch ngang, sơ đồ SVG có chấm sáng chạy dọc đường nét đứt (`stroke-dasharray`), biểu đồ tự vẽ kèm bộ đếm số, hiệu ứng mờ dần vào (`filter: blur`) kèm nền canvas hạt trôi dùng chung cho mọi cảnh.
  - Engine render: Remotion (React + Tailwind + Framer Motion/GSAP, xuất MP4 qua headless Chromium) hoặc HTML đơn lẻ ghi lại bằng Puppeteer/Timecut.
  - Pipeline tự xây: (1) tạo giọng đọc bằng AI TTS (ElevenLabs, Minimax, OpenAI), chạy Whisper để lấy timestamp từng từ ra JSON; (2) dựng template cố định (khung dọc 1080x1920, nền canvas hạt, component tái sử dụng như `<BlurInCard>`, lớp phụ đề karaoke đọc từ JSON); (3) đưa kịch bản kèm mốc thời gian cho agent để lắp component thành từng cảnh và render MP4.
- **Điểm mạnh so với tool tạo video AI thuần `[AI-inferred]`:** chữ là DOM thật nên luôn sắc nét, không bị méo chữ nhỏ hay giao diện phần mềm.
- **Ảnh tham chiếu thứ 3** (khung "Cộng đồng phát cuồng": biểu đồ đường tự vẽ có đường 100K nét đứt và điểm sáng, nhãn "+30K / 5 tuần", huy hiệu "#1 Repository Of The Day", số "93K" đếm nhảy, thanh tiến trình "còn 7K → 100K", hạt sáng ở nền, phụ đề karaoke ở đáy, khung dọc): mọi thành phần đều dựng được bằng web. Đây là video của người khác nên **chỉ học phong cách** (nền tối, một màu nhấn, thẻ kính mờ, hạt nền), không sao chép bố cục/nội dung `[AI-inferred]`.
- **Khác biệt về component:** video mẫu nặng số liệu/biểu đồ, còn video AI Artifacts nặng **luồng thao tác**. Cần thêm component như cửa sổ chat, thẻ tài liệu trượt sang panel, highlight text kèm comment, thẻ so sánh trước/sau round 1 → round 2 `[AI-inferred]`.
- **Phần giao diện review thật:** nên dùng đoạn quay màn hình thật (OBS) đặt trong khung bo góc để làm bằng chứng sản phẩm; animation dành cho phần người xem không thấy được (AI tự gọi tool, tài liệu "bay" sang tab rộng) `[AI-inferred]`.

### 2.2. Công cụ và chi phí

- **Danh sách công cụ `[AI-inferred]`:** AI coding agent; Node.js (miễn phí); Remotion; giọng đọc (giọng của chính người dùng hoặc AI TTS); Whisper mã nguồn mở (timestamp từng từ, chạy cục bộ); OBS Studio (quay màn hình thật); editor ghép video là tùy chọn (DaVinci Resolve bản free, CapCut) hoặc để agent ghép luôn trong Remotion.
- **Người dùng đã có AI coding agent** `[User-confirmed]` ("tôi đã có agent rồi"); chưa nói là Claude Code, Cursor hay Codex.
- **Giấy phép Remotion `[Verified (remotion.dev license/pricing/terms, tra cứu 2026-11-22)]`:** miễn phí cho cá nhân (kể cả thương mại) và nhóm tối đa 3 người, đủ tính năng, dùng thương mại không giới hạn; nhóm từ 4 người trở lên cần Company License (khoảng $100/tháng tối thiểu theo các nguồn thứ ba). Render cục bộ nên không phát sinh phí AWS cloud rendering. Người dùng làm một mình nên thuộc diện miễn phí.
- **Chi phí `[AI-inferred]`:** gần bằng 0 nếu đã có gói agent. Giới hạn miễn phí hiện tại của ElevenLabs và các TTS khác **chưa được kiểm tra**.

### 2.3. Cấu trúc project `[AI-inferred, chưa được người dùng xác nhận]`

- Đề xuất **một project Remotion duy nhất, mỗi video là một composition**, thay vì mỗi video một project riêng. Lý do: component viết một lần dùng lại cho cả series, môi trường cài một lần, sửa phong cách chung ở một chỗ, xuất nhiều tỉ lệ (dọc cho X/Shorts, ngang cho YouTube) từ cùng một cảnh.
- Cây thư mục đề xuất: `src/components/` (ChatWindow, TerminalCard, FlowchartArrow, BlurInCard, KaraokeSubtitle), `src/videos/video-01-.../` (script.md, voice.mp3, captions.json, scenes/), `Root.tsx` đăng ký composition.
- Với người dùng không viết code: đưa agent mô tả cấu trúc, mỗi video mới thì bảo agent tạo composition mới và chỉ tạo component mới khi thật sự cần; dùng Git để quay về bản trước nếu agent sửa hỏng; lưu `script.md` cạnh từng video để render lại hoặc cắt bản ngắn.

### 2.4. Cấu trúc video 1 và cách cắt cho từng nền tảng `[Candidates, AI-proposed, chưa được duyệt]`

- **Hook và thứ tự (75-90 giây):** (1) 0-5s nỗi đau: AI trả plan 200 dòng trong khung chat nhỏ, không comment được vào một dòng; (2) 5-15s người dùng gõ một câu prompt thật, ví dụ "Create a plan for X. Create an artifact for me to review."; (3) 15-30s animation: AI tự gọi tool, tài liệu bay từ chat sang tab riêng rộng (chưa nói "MCP" ở đây); (4) 30-55s quay thật: bôi đen text, comment; (5) 55-75s bấm Review, AI cập nhật sang round 2, cảnh trước/sau; (6) 75-90s CTA "Search _AI Artifacts_ in VS Code Extensions".
- **Ánh xạ cảnh → component:** plan tràn khung chat → cửa sổ chat kiểu terminal có chữ cuộn; AI gọi tool → flowchart SVG có chấm sáng chạy Chat → Tool → Artifact; tài liệu mở tab rộng → thẻ tài liệu trượt sang panel phải; review inline → đoạn quay thật hoặc thẻ highlight + comment; round 1 → 2 → thẻ so sánh trước/sau; CTA → thẻ kính mờ.
- **Cách cắt:** YouTube bản đầy đủ ngang có phụ đề, link để ở mô tả, tiêu đề dạng how-to dễ được tìm kiếm; X cắt 20-30s từ cảnh 3 đến 5, upload trực tiếp, không link trong bài; Reddit đăng video/GIF kèm bài kể vấn đề (không quảng cáo), đọc luật self-promo của từng subreddit trước.
- **Mẹo chung:** phụ đề cứng vì phần lớn người xem X/Reddit tắt tiếng; giữ nhất quán màu/biểu tượng cho "AI" và "người dùng"; video 1 giữ ngắn, video dài dành cho tính năng sâu hơn (conversation drawer, reconnect).

### 2.5. Giọng đọc `[User-confirmed nhu cầu; phần còn lại AI-inferred]`

- Người dùng kết luận: dạng video này **cần giọng nói** để cuốn hút hơn, không phải animation tắt âm thông thường. Quy trình trong ảnh mẫu cũng xây quanh giọng đọc (giọng có trước, animation bám theo timestamp).
- Lựa chọn `[AI-inferred]`: giọng thật của người dùng (thật, hợp build-in-public, nhưng cần ghi âm sạch và tốc độ ổn định) so với AI TTS (sạch, dễ làm lại khi sửa kịch bản, nhưng dễ nghe "máy" nếu kịch bản khô). Gợi ý dung hòa: dùng TTS cho video 1 để kiểm tra quy trình rồi quyết định.
- Quy tắc viết kịch bản cho tai nghe `[AI-inferred]`: câu ngắn (12-15 từ, một ý một câu), mở bằng nỗi đau chứ không bằng tên sản phẩm, đọc to thử trước khi tạo giọng, chừa khoảng lặng trước cảnh quan trọng, nhạc nền nhỏ hơn giọng và dùng nhạc miễn phí bản quyền.
- Phụ đề luôn cần (karaoke từ timestamp Whisper) vì video tự phát tắt tiếng trên X/Reddit.

### 2.6. Kênh X và reach (mang sang từ phần trước của cuộc trò chuyện)

- **Phát hiện `[Verified (Buffer phân tích 18,8 triệu bài và các tổng hợp thứ ba, tra cứu 2026-11-22; là phân tích tương quan của bên thứ ba)]`:** tài khoản X Premium có reach cao hơn khoảng 10 lần; tài khoản free thường dưới 100 impressions mỗi bài; bài có link của tài khoản free gần như không có engagement. Có một nguồn đơn lẻ nói X đổi cấu trúc gói đăng ký từ 12/10/2026 `[Unverified]`.
- **Hệ quả cho series `[AI-inferred]`:** không đặt link trong bài (để link ở bio hoặc tweet ghim, hoặc nói "search AI Artifacts trong VS Code Extensions"); dùng video/GIF gốc; reply vào các bài về Cursor/Codex/Cline/MCP thay vì chỉ đăng; coi X là một kênh, đăng lại cùng nội dung ở Reddit/Cursor forum/LinkedIn/dev.to; có thể thử Premium 1-2 tháng như thí nghiệm rẻ để so sánh impressions.
- **Công thức nội dung dùng lại cho mọi tính năng `[AI-inferred, người dùng nhận xét "Series này hợp lý"]`:** nỗi đau → GIF/video 5-10s → tên tính năng + một câu giới thiệu sản phẩm; đổi cách diễn đạt câu giới thiệu theo từng tweet để khỏi nhàm.

## 3. User Decisions, Verbatim Approvals & Corrections

- **[Decided — Phạm vi series và video 1]** Làm series trên YouTube + X + Reddit, dạng animation. Video đầu, nguyên văn người dùng: "video đầu tiên tập trung vào AI tự gọi tool tạo aritfact khi yêu cầu, mở tab riêng rộng để xem, review inline để AI check."
- **[Decided — Không tự viết code]** Nguyên văn: "Tôi ko viết code, mà dùng tool chỉ truyền content và idea, AI sẽ generate ra animation video." Mọi bước kỹ thuật phải do AI agent làm; hướng dẫn cho người dùng phải ở mức dán prompt và chạy lệnh.
- **[Decided — Phong cách]** Muốn dựng được "như 1 bản presentation có animation", theo kiểu video tham chiếu (ảnh người dùng gửi).
- **[Decided — Giọng nói]** Video loại này cần giọng nói; lý do người dùng nêu: cuốn hút hơn animation tắt âm thông thường.
- **[User-confirmed]** Đã có AI coding agent (chưa nêu tên).
- **[Key Correction #1]** _Flawed prior AI view:_ hiểu "tool AI generate animation từ content và idea" là các tool tạo video kiểu Sora/Kling nhận brief từng cảnh, nên khuyên viết brief kèm "no readable text" để tránh chữ méo. → _Corrected conclusion:_ người dùng muốn programmatic video (agent viết code web, render bằng Remotion), như mô tả trong 2 ảnh gửi kèm. Brief kiểu text-to-video không còn là hướng chính.
- **[Key Correction #2]** _Flawed prior AI view:_ đề xuất animation, quay màn hình thật và phụ đề như phần bổ sung, chưa coi giọng đọc là trung tâm. → _Corrected conclusion:_ giọng đọc là trục chính của video, animation bám theo timestamp giọng.

## 4. Analyzed but Rejected Angles

| Rejected Angle / Option                                     | Technical or Practical Reason                                                                                                    | Reopening Condition (if any)               |
| ----------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------ |
| Dùng tool text-to-video kiểu Sora/Kling với brief từng cảnh | Người dùng đã chọn hướng programmatic video qua ảnh mô tả; `[AI-inferred]` các tool này hay vẽ sai chữ nhỏ và giao diện phần mềm | Người dùng chủ động muốn thử lại hướng này |
| Người dùng tự viết React/Remotion thủ công                  | Người dùng nói không viết code `[User-confirmed]`                                                                                | Không mở lại                               |
| Mỗi video một project code riêng                            | `[AI-inferred]` mất khả năng dùng lại component và đồng nhất phong cách                                                          | Một video cần stack khác hẳn               |
| Dựng lại giao diện review bằng code thay vì quay thật       | `[AI-inferred]` giảm độ tin cậy; quay thật là bằng chứng sản phẩm                                                                | Quay thật không đạt chất lượng             |
| Video animation tắt âm hoàn toàn                            | Người dùng muốn giọng đọc `[User-confirmed]`; vẫn giữ phụ đề cho người xem tắt tiếng                                             | Không mở lại                               |
| Sao chép bố cục/nội dung của video tham chiếu               | `[AI-inferred]` đó là sản phẩm của người khác; chỉ học phong cách                                                                | Không mở lại                               |

## 5. Open Threads

- **[Awaiting User Decision]:**
  1. Ngôn ngữ video: tiếng Anh hay tiếng Việt? (AI đã hỏi, chưa được trả lời.)
  2. Giọng đọc: giọng thật của người dùng hay AI TTS? `[AI-inferred]` gợi ý dùng TTS cho video 1 để kiểm tra quy trình.
  3. Agent đang dùng (Claude Code, Cursor hay Codex) để viết prompt đúng kiểu agent đó.
  4. Có chấp nhận cấu trúc "một project Remotion, mỗi video một composition" không (mục 2.3).
  5. Có dùng khung dọc 1080x1920 làm chuẩn không, hay dựng ngang cho YouTube trước.
  6. Bước kế tiếp AI đã đề xuất: viết prompt đầu tiên (tạo project, cấu trúc thư mục, một component mẫu, mô tả phong cách), hoặc system prompt cho template, hoặc kịch bản 75-90s có lời thoại chia theo cảnh. Chưa biết người dùng chọn cái nào.
- **[Unknown External / Empirical Facts]:**
  - Giới hạn miễn phí hiện tại của ElevenLabs hoặc TTS khác; khả năng chạy Whisper cục bộ trên máy người dùng; chất lượng đầu ra thực tế của agent cho phong cách này (chưa thử một cảnh nào).
- **[Unverified Hypotheses / Discrepancies]:**
  - Điều kiện giấy phép Remotion nên đọc lại trên trang chính thức nếu nhóm mở rộng từ 4 người. Chi tiết gói đăng ký X sau 12/10/2026 chỉ có một nguồn.

## 6. Reference Map (Workspace Documents & Artifacts)

| Path & Section                                                                                                   | Core Substance Preserved Inline                                                            | When Deeper Reading Is Needed                                                           |
| ---------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------- |
| 2 ảnh chụp mô tả kỹ thuật programmatic video (gửi trong cuộc trò chuyện này; chỉ tồn tại trong chat đó)          | Dấu hiệu nhận diện, engine, pipeline TTS + Whisper + template + prompt từng cảnh ở mục 2.1 | Chỉ cần nếu muốn đối chiếu đúng câu chữ gốc                                             |
| 1 ảnh khung tham chiếu "Cộng đồng phát cuồng" (cùng chat)                                                        | Danh sách thành phần và ánh xạ sang component ở mục 2.1                                    | Khi gửi cho agent làm tham chiếu thị giác, người dùng cần đính kèm lại ảnh vào chat mới |
| https://www.remotion.dev/docs/license/faq, https://www.remotion.dev/terms, https://www.remotion.dev/docs/pricing | Kết luận giấy phép ở mục 2.2                                                               | Khi nhóm mở rộng hoặc cần xác nhận điều khoản                                           |
| https://buffer.com/resources/x-premium-review/                                                                   | Kết luận reach X ở mục 2.6                                                                 | Chỉ khi quyết định có trả tiền Premium                                                  |
