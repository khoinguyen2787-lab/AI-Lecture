---
name: lecture-dark-editorial-director
description: Flagship director skill (v3.2 — Multi-Subject Academic Standard) for producing 16:9 Full HD dark-minimalist academic web-lecture videos across all disciplines (CS/IT, Economics/Business, Science/Medicine, Law/Management, Math/Statistics) from user slides or PDFs. Features a single unified Teacher-Style Opening (3 calm beats), Zero-Chrome Center-Stage mono-focus, 90% monochrome + 4 universal functional accents, large geometric typography, smooth zero-layout-jump motion, natural-pace single-voice narration (3.2–3.6 w/s), word-level Whisper animation triggers without burned-in subtitles, and subtle dry foley + rhythmic pulse audio at -16 LUFS. Strictly for 16:9 web lectures inside E:\MDK\AI Video Lecture Skills (never 9:16 Shorts).
---

# Lecture Dark Editorial Director v3.2 (Đa Ngành Học Thuật 16:9)

Bộ skill đạo diễn chuẩn hóa cho website học thuật **đa ngành** (CNTT, Kinh tế/Tài chính, Khoa học tự nhiên/Y sinh, Quản trị/Luật, Toán–Thống kê…), đúc kết từ phân tích thực nghiệm và kiểm chứng trực tiếp qua sản xuất Remotion + `seek2mp4` NVENC + `giong-bai-giang`.

> **Ranh giới tuyệt đối:** Skill này **CHỈ** dùng cho video bài giảng 16:9 trên web học thuật. **Cấm** áp dụng luật của 9:16 Shorts (không cắt cứng 2–3s/cảnh, không đốt phụ đề cứng lên video, không chèn nhân vật hoạt hình ồn ào). Cơ chế **khóa mốc từng từ khóa bằng Whisper** chỉ dùng để kích hoạt hiệu ứng khớp lời, không đốt sub cứng.

---

## 1. Năm Nguyên Tắc Bất Biến (Non-Negotiables)
1. **Trung thực 100% với tài liệu nguồn:** Mọi khái niệm, định nghĩa, số liệu, sơ đồ, đoạn mã và ví dụ phải bám sát slide/PDF người dùng gửi (`lecture-source-intake`). **Không tự bịa lịch sử, trích dẫn hay số liệu ngoài nguồn.** Nếu nguồn có lỗi gõ rõ ràng, sửa về thuật ngữ chuẩn và ghi chú minh bạch.
2. **Giảng kiểu "Bạn & Mình" + Mỏ Neo Trí Nhớ (Memory Anchor):**
   - Đồng cảm với điểm khó hiểu của sinh viên trước rồi mới dẫn vào định nghĩa/quy tắc; giữ nguyên **thuật ngữ chuyên ngành tiếng Anh chuẩn đi thi** của môn học đó.
   - **Không bao giờ liệt kê khái niệm trừu tượng bằng chữ khô:** Mọi phân loại (3 loại, 4 nguyên tắc…) phải đi kèm ít nhất 1 ví dụ đời thực siêu ngắn (2–3 giây) hoặc sơ đồ/biểu tượng trực quan để sinh viên nhớ ngay.
3. **Khóa 1 Giọng Đọc Duy Nhất & Phiên Âm Nhất Quán (Single-Voice Lock):** Tuyệt đối **KHÔNG** trộn 2 giọng hay 2 engine TTS trong cùng 1 video.
   - *Mode A (Mặc định local miễn phí):* Dùng skill **`giong-bai-giang`** (`C:\Users\USER\.gemini\config\skills\giong-bai-giang\SKILL.md`): ưu tiên **`F5-TTS-Vietnamese 6000h` (GPU CUDA)** qua `--text-file` UTF-8 ở **tốc độ tự nhiên `speed=1.00–1.02`** (không ép `≥1.08` làm dồn số liệu/thuật ngữ); dự phòng **`VieNeu-TTS v3 Turbo`** (`--no-denoise`) khi bài học có dày đặc thuật ngữ tiếng Anh chuyên ngành.
   - *Quy ước phiên âm nhất quán cho TTS:* Chuyển số liệu, ký hiệu, từ viết tắt sang cách đọc rõ và **giữ thống nhất 100% trong cả bài** (ví dụ `P(A)` → `"pê của a"`, `B` → luôn là `"bê"`, `API` → `"ây-pi-ai"`, `GDP` → `"gi-đi-pi"`, `S` → `"ét"`, `Bayes` → `"bây-zơ"`).
   - *Mode B (Phòng thu ngoài):* Dùng **1 file `.mp3` duy nhất** do người dùng xuất (ElevenLabs). Nếu TTS lỗi giữa chừng thì dừng báo `blocked`, không tự trộn giọng khác.
4. **Không đốt phụ đề cứng — Khóa hiệu ứng bằng Word-Level Whisper Sync:**
   - Xuất riêng tệp **WebVTT (`.vtt`)** cho trình phát `<video><track>` trên web.
   - **Bắt buộc** chạy `faster-whisper` (`word_timestamps=True`) trên track giọng đọc thật để lấy đúng mốc giây (`triggerSec`) cho từng hiệu ứng. **Cấm ước lượng `%` hay để hiệu ứng chạy trước lời giảng.**
5. **Cổng Kiểm Duyệt Thị Giác & Nghe Soát Bắt Buộc (Critique Gate):** Chụp preview `--scale=0.5` toàn bộ cảnh đại diện và soi trực tiếp bằng `read_file` (**0 lỗi Blocker**: không tràn khung, không lệch dấu tiếng Việt, chữ to rõ trên điện thoại, vòng khoanh không chạm chữ) trước khi render cuối.

---

## 2. Sân Khấu Zero-Chrome Center-Stage & Hệ Màu Đa Ngành (Chi tiết ở [design-tokens.md](design-tokens.md))
- **1 Tiêu Điểm Tuyệt Đối Giữa Màn Hình (Zero-Chrome Canvas):**
  - **Bỏ hoàn toàn** header breadcrumb trên cùng, bộ đếm `02/07`, thanh Trophy Shelf dưới đáy và mọi khung card viền màu.
  - Nền `#000000` chuyển mượt xuống **ánh sáng sàn mờ `#141414` ở 22% đáy màn hình**.
  - Nói tới ý nào, đưa **đúng 1 tiêu điểm cỡ lớn ra chính giữa khung hình**. Khi cần giữ câu hỏi/nguyên lý mẹ làm tham chiếu ở mép trên (`y ~ 6%`), phải **tự cập nhật kết quả hoặc mờ đi ngay khi chốt đáp án** (cấm để sót dấu `= ?` sau khi đã giải xong).
- **4 Nguyên Tắc Tự Tư Duy Thị Giác (Bắt Buộc Trước Khi Code — Áp Dụng Mọi Môn):**
  - Không bao giờ đóng khung cứng 1 hiệu ứng cho 1 môn học. Trước mỗi cảnh trong `storyboard.json` (và trước **Gate 1**), AI **bắt buộc** tự đọc tài liệu nguồn và chủ động thiết kế **hình ảnh + hiệu ứng minh họa trực quan** theo 4 nguyên tắc sau:
    1. **Ẩn dụ thị giác trước, code sau (Visual Metaphor First):** Tự hỏi *"Khái niệm này có thể NHÌN thấy và TƯƠNG TÁC bằng hình gì?"* rồi mới thiết kế *(ví dụ cách tư duy: giảng diện tích khối thì dựng khối rồi tô sáng đúng các mặt cần tính; giảng quy trình/luồng thì cho tín hiệu chạy qua từng nút)*. Cấm đổ chữ khô khan thay cho minh họa.
    2. **Dẫn mắt từng nhịp (Progressive Reveal):** Không bày sẵn cả hình hoàn chỉnh ngay đầu cảnh; cho từng phần mọc ra/tô màu đúng lúc lời giảng nhắc tới.
    3. **Biến đổi liền mạch (Transform over Cut):** Ưu tiên biến đổi trực tiếp từ hình đang có (tô sáng, phóng to, trượt đổi chỗ, nối thêm) thay vì xóa sạch màn hình rồi bật slide mới.
    4. **Một tiêu điểm sáng rõ & Chống mờ chữ (High-Contrast Guard):** Chữ chính đang giảng luôn **`#FFFFFF` (`opacity: 1`)**, **không** dùng CSS `scale(...)` thu nhỏ chữ gây nhòe trong Chromium, và dùng 4 màu nhấn độ tương phản cao chuẩn H.264 `yuv420p` (xem [design-tokens.md](design-tokens.md)).
- **6 nhóm môn học (gợi ý tư duy mở, KHÔNG ép khuôn cứng):**
  - *Toán / Hình học / Thống kê / Vật lý:* Hình khối/đồ thị/mô phỏng tương tác (tô sáng phần đang tính, biến đổi trực tiếp).
  - *CNTT / Lập trình / Hệ thống:* Sơ đồ luồng dữ liệu, kiến trúc khối, highlight từng dòng code tối giản.
  - *Kinh tế / Tài chính / Kinh doanh:* Biểu đồ xu hướng/so sánh, bảng số không viền (`tabular-nums`), dòng tiền & nhân quả.
  - *Khoa học tự nhiên / Y sinh:* Cấu trúc phân lớp, chu trình/cơ chế, đối chiếu trước–sau.
  - *Quản trị / Luật / Xã hội:* Khung phân loại (2×2, 3 cột), sơ đồ khái niệm, dòng thời gian & tình huống rút gọn.
  - *Quy trình chung:* Chuỗi bước nối tiếp, bảng so sánh trực diện, ví dụ kiểm chứng thực tế.
- **Phối màu "90% Monochrome + 4 Màu Chức Năng Tương Phản Cao":**
  - Chữ & nội dung chính đang giảng: **100% Trắng tinh `#FFFFFF` (`opacity: 1`)**; khối lõi: **Xám chì mờ `#1F2229`** viền trắng mảnh `1.5px`.
  - Tối đa 4 màu chức năng (tăng độ sáng & bão hòa để **không bị bệt sau nén H.264 `yuv420p`**):
    - **Xanh lam sáng `#6EA8FF`:** Đối tượng chính / đầu vào / khái niệm 1 / luồng chính.
    - **Xanh lá tươi `#3DD67C`:** Kết quả đúng / tăng trưởng / đầu ra / khái niệm 2 / dấu `✓`.
    - **Đỏ san hô sắc nét `#FF5C6C`:** Lỗi sai / rủi ro / suy giảm / ngoại lệ / phần loại trừ.
    - **Vàng bút chì rực `#FFD43B`:** **Chỉ dùng** cho nét nhấn, khoanh tròn, tô mặt/vùng mấu chốt.
- **Typography Cỡ Lớn, Đọc Ngay Trên Di Động:**
  - Font hình học tiếng Việt cục bộ **`Be Vietnam Pro`** (`Medium / SemiBold / Bold`, fallback `Segoe UI`), toán học dùng `Cambria Math`. **Cấm tuyệt đối `Georgia`.**
  - Nội dung tâm điểm **`80–128px`** (1080p); tiêu đề `PHẦN X` **`56–68px`**; câu chốt/chú thích **`42–52px`** (tối đa 1 dòng `3–7` từ).

---

## 3. Nhịp Giảng, Chống Nhồi Kiến Thức, Chuyển Động Mượt 60fps & Audio Design Chuẩn
- **Luật Chống Nhồi Kiến Thức (Anti-Cramming — Bắt Buộc):**
  - Tài liệu **>15 slide** hoặc có hơn **3–4 khái niệm lõi** bắt buộc đề xuất **tách thành nhiều video ngắn** ngay ở **Gate 1** — **cấm** nén 30+ slide vào 3–4 phút kiểu tóm tắt ôn thi.
  - Mỗi khái niệm chính phải có tối thiểu **`60–90 giây`** (không lướt 15–20s/thuật toán).
  - **Mạch 4 nhịp bắt buộc cho MỌI khái niệm (cấm nhảy cóc sang công thức/Big-O):**
    1. *Đời thường / Vấn đề:* tại sao cần khái niệm này? (cách cũ bị kẹt ở đâu?)
    2. *Chạy tay từng bước:* minh họa trên 1 ví dụ cực nhỏ, **không bỏ bước trung gian**.
    3. *Chốt tên gọi, quy tắc hoặc công thức / độ phức tạp.*
    4. *1 câu tự kiểm tra ngắn* (Active Recall 3s nghỉ thật khi cần).
- **Tương Phản 3 Tầng — Phá Nhịp Đều (Dynamic Pacing, không lố kiểu Shorts):**
  1. *Lời giảng (Dài–Ngắn & Tension→Release):* sau 1–2 câu giải thích, chèn **1 câu siêu ngắn 3–6 từ** (*"Nhưng không."*, *"Mấu chốt chỉ 1 dòng."*); luôn nêu **chỗ bị kẹt/sai lầm** trước rồi mới mở cách giải; dùng **im lặng có chủ đích (`0.8–1.5s`)** sau ý đinh hoặc trước khi lật đáp án.
  2. *Thị giác (Đầy↔Trống & Wide↔Macro):* sau 1 cảnh sơ đồ chi tiết, xả não bằng 1 màn hình gần như trống chỉ giữ **1 từ khóa/số cực lớn** ở giữa; luân phiên giữa nhìn tổng thể và cận cảnh 1 ô/1 dòng code; **cấm lặp 1 bố cục 3 cảnh liên tiếp**.
  3. *Âm thanh (Audio Dynamics):* nhạc nền Pulse **không chạy phẳng** — hạ gần như tắt ở đoạn giảng khó/Feynman/suy nghĩ, và dâng nhẹ trở lại ở thẻ chuyển `PHẦN X` hoặc khoảnh khắc chốt đáp án.
- **Phương Pháp Feynman Cho Mọi Chỗ Khó:**
  - Với mọi khái niệm trừu tượng/dễ gây rối, **bắt buộc** giảng trước bằng **ngôn ngữ đời thường không thuật ngữ** (như nói cho người chưa học ngành hiểu trong 20s), gắn 1 hình ảnh quen thuộc và chỉ thẳng **điểm dễ hiểu sai nhất** — *hiểu bản chất rồi* mới gắn lại thuật ngữ/công thức đi thi.
- **Tốc độ giảng mục tiêu:** **`3.2 – 3.6 từ/giây` thực tế** (`192–216 từ/phút`), giữ tốc độ giọng tự nhiên (`1.00–1.02`), chỉ cắt khoảng lặng dư giữa câu thường (`0.20–0.28s`) — đặc biệt không đọc dồn ở đoạn liệt kê bảng số liệu, code hay thuật ngữ mới.
- **Thẻ Chuyển Phần Hô Hấp (`PHẦN X` — `2.5s–3.0s`):** Cứ sau 1–2 phút đặt 1 thẻ tối giản chính giữa + đẩy nhẹ nhạc nền lên `+5 dB` để não người học nghỉ nhịp và chuyển ý.
- **Mở Đầu Thống Nhất Duy Nhất — "Mở Bài Chuẩn Giảng Viên" (`16–22s`, 3 nhịp điềm tĩnh):**
  - Áp dụng **1 kiểu mở đầu thống nhất cho mọi môn học** (không dùng vòng tròn xoay `ClockRing` lặp lại, không xoay vòng nhiều kiểu hook giật gân kiểu YouTube):
    1. *Nhịp 1 — Chào & Định vị tên bài (`T01`, ~5–6s):* **Tối giản tuyệt đối** — chỉ có nền `#080D11` + dòng **`CHƯƠNG X: ...`** (`Lora` serif trắng tinh) + **`TIÊU ĐỀ CHÍNH`** (`Be Vietnam Pro` Bold) + đường kẻ ngang mảnh. **Không hiện icon hay hộp nội dung sớm.**
    2. *Nhịp 2 — Nối bài cũ → Đưa hình bản chất từ từ (`T02`, ~6–9s):* Tiêu đề lùi mượt lên trên (đổi trực tiếp `fontSize`, không CSS `scale`); trung tâm mới đưa **từ từ** các hình nét mảnh bản chất / ví dụ thực tế (không glow neon) khớp theo từng câu giảng.
    3. *Nhịp 3 — Lộ trình bài học → Vào Phần 1 (`T03`, ~5–7s):* Chuyển mượt sang lộ trình ngang **3–4 ý chính** (`01 → 04`), sáng nhẹ mục `01` bằng `#5B8DEF` (kèm vạch nhấn mảnh trên cùng) và làm mờ các mục còn lại (`opacity ~0.34`) để dẫn thẳng vào bài.
  - *Mẫu code đã kiểm chứng:* `stickman-video-studio/src/TeacherIntroDemo.tsx` (`out/teacher-intro-demo.mp4`).
- **Active Recall Có Thời Gian Thật (dùng trong thân bài):** Mọi câu hỏi kiểm tra/tự đoán giữa bài bắt buộc tách đoạn TTS và chèn **khoảng nghỉ thật `2.5–3.0s`** kèm đồng hồ quét + tiếng `woody tick-tock` trầm.
- **Quy tắc Chuyển Động Sạch (Zero Layout-Jump & Smooth 60fps):**
  - **Cấm đổi mục/đổi spotlight kiểu `if/else` giật 1 frame:** Mọi chuyển trạng thái (chuyển mục, đổi màu, ẩn/hiện) đều phải `interpolate` / `spring` mượt (`15–20` frame).
  - **Cấm Flexbox Layout Jump:** Khi nối thêm vế mới vào công thức/chuỗi sơ đồ/dòng code, phải trượt mượt vị trí (`translateX`) hoặc đặt slot cố định từ trước, không để cả dòng bị nhảy ngang đột ngột.
  - **Cấm để khung bảng/sơ đồ trống trơ `> 2 giây`:** Khi giọng bắt đầu giới thiệu bảng/mô hình, phải bật ngay con số tổng hoặc cấu trúc cốt lõi bám sát lời giảng.
- **Audio Design (Rhythmic Pulse + Dry Tactile Foley + `-16 LUFS`):**
  - **Nhạc nền:** **Rhythmic Electronic Pulse nhẹ (~96–104 BPM)** êm dưới giọng đọc và tự đẩy ấm ở các thẻ `PHẦN X`.
  - **Foley Khô/Trầm & Có Chọn Lọc:** Chỉ phát SFX khô, trầm, lọc dải chói (`soft woody tick`, `subtle tactile click`, `soft paper brush`, `muted chime`) **đúng khung hình có vật thể chuyển động hoặc chốt đáp án**. **Cấm** gắn máy móc 1 tiếng `pop` vào đầu mọi câu nói và **cấm** dùng âm sóng sin kiểu bong bóng/rít cao.
  - **Chuẩn âm lượng cuối:** Bắt buộc qua `ffmpeg loudnorm=I=-16:TP=-1.5:LRA=11` (`48 kHz` Stereo).

---

## 4. Quy Trình Sản Xuất Tinh Gọn (6 Bước)
1. **Tiếp nhận & Ánh xạ (`lecture-source-intake`):** Xuất `source-map.json` bám sát tài liệu gốc của môn học.
2. **Kịch bản "Bạn & Mình" (`lecture-storyboard`):** Soạn lời ngắn gọn, mỏ neo ví dụ trực quan cho từng khái niệm + danh sách từ khóa kích hoạt hình (`cue_keywords`).
3. **Giọng đọc + Word-Level Whisper + Audio Master (`lecture-narration-captions`):** Xuất giọng `giong-bai-giang` (`speed=1.00–1.02`, phiên âm nhất quán) có nghỉ thật cho `PHẦN X` (`2.5s`) & Active Recall (`2.8s`) → chạy `faster-whisper` (`word_timestamps=True`) xuất `timeline.json` (kèm `triggersFrame`) + `<lesson>.vtt` → hòa âm Pulse + Dry Foley chọn lọc + `loudnorm -16 LUFS`.
4. **Code Remotion 16:9 (`lecture-visual-design`):** Dựng `1920×1080 @ 60 fps`, Zero-Chrome Center-Stage, chuyển động mượt không layout-jump, mọi hiệu ứng khóa theo `triggersFrame`.
5. **Critique Gate (`lecture-quality-review`):** Chụp `--scale=0.5` toàn bộ cảnh đại diện → soi bằng `read_file` → sửa về **0 Blocker**.
6. **Xuất bản & Xác minh (`lecture-video-render`):**
   - `npx.cmd remotion bundle src/index.ts --out-dir build-s2m --quiet`
   - `npx.cmd -y seek2mp4 render build-s2m/index.html -o <lesson>.mp4 --composition <id> --width 1920 --height 1080 --fps 60 --duration <sec> --qp 16 --audio <audio_master>`
   - Xuất kèm `poster.png` (`1080p`) và `<lesson>.vtt` → xác minh `ffprobe` + nghe soát mẫu audio cuối → bàn giao đủ 3 đường dẫn.
