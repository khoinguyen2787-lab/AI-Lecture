# Design Tokens & Benchmarks v3.2 — Multi-Subject Academic Lecture

Chuẩn hóa cho mọi môn học đại học & web học thuật **16:9 Full HD (`1920×1080 @ 60 fps`)** (CNTT, Kinh tế, Khoa học tự nhiên, Y sinh, Quản trị/Luật, Toán–Thống kê).

---

## 1. Hệ Màu "90% Monochrome + 4 Màu Chức Năng Đa Ngành"

> **Nguyên tắc thị giác:** Giữ 90% khung hình là nền đen sâu + chữ trắng tinh + khối xám chì mờ để mắt thư giãn và khóa ngay vào đúng 1 tiêu điểm. Màu chỉ xuất hiện ở thành phần *đang thay đổi, đối chiếu hoặc cần nhấn mạnh*.

| Vai trò | Mã HEX | Ứng dụng đa ngành |
| :--- | :--- | :--- |
| **Nền chính (Deep Slate Matte)** | `#080D11` → `#111A22` (tâm sáng dịu) | Nền xanh than sâu dịu mắt, không gắt như đen tuyền, không lưới/hạt/glow rối |
| **Khối nền / Vật thể lõi (Matte)** | `#1F2229` / `#282C35` | Khối sơ đồ, hộp dữ liệu, khung code, thẻ khái niệm kèm viền trắng mảnh `1.5px` |
| **Chữ & Nội dung chính (Pure White)** | `#FFFFFF` (`opacity: 1`) | 100% tiêu đề, nội dung chính, số liệu chính đang giảng (**không giảm `opacity`** làm chữ bị xám đục) |
| **Chữ phụ / Dòng lùi nền** | `#A3AEBE` / `#64748B` | Nhãn `PHẦN 2`, tiêu đề cột, các ý đã qua (đủ sáng để không nhòe trên H.264) |
| **Màu chức năng 1 — Xanh lam sáng** | `#6EA8FF` | Đối tượng chính / đầu vào / khái niệm A / nhóm dữ liệu 1 |
| **Màu chức năng 2 — Xanh lá tươi** | `#3DD67C` | Kết quả đúng / đầu ra / tăng trưởng / khái niệm B / dấu `✓` |
| **Màu chức năng 3 — Đỏ san hô sắc** | `#FF5C6C` | Lỗi sai / rủi ro / suy giảm / loại trừ / ngoại lệ / dấu `✗` |
| **Màu chức năng 4 — Vàng bút chì rực** | `#FFD43B` | **Chỉ dùng** cho nét nhấn: khoanh tròn, tô mặt/vùng, gạch nhấn, mũi tên chỉ mấu chốt |

---

## 2. Sáu Mẫu Sân Khấu Trọng Tâm Zero-Chrome (`1920×1080`)

- **KHÔNG Chrome thừa:** Bỏ Header Breadcrumb, bỏ Bộ đếm `03/07`, bỏ Bottom Trophy Shelf, bỏ Card viền neon.
- **6 mẫu bố cục dùng cho mọi môn học (cộng 1 mẫu mở đầu thống nhất duy nhất):**
  0. **Teacher-Style Opening (Mở đầu thống nhất `16–22s`, 3 nhịp):** *Nhịp 1 (`T01` — Tối giản tuyệt đối):* **Chỉ có** nền `#080D11` + dòng **`CHƯƠNG X: ...`** (`Lora` serif, trắng tinh `#FFFFFF`, `~60–64px`) + **`TIÊU ĐỀ CHÍNH`** (`Be Vietnam Pro` Bold, `#FFFFFF`, `~74–80px`) + đường kẻ ngang mảnh — **KHÔNG hiện icon/hộp sớm**. *Nhịp 2 (`T02`):* Tiêu đề lùi mượt lên trên (đổi trực tiếp `fontSize`, không CSS `scale`); giữa màn hình mới đưa **từ từ** các hình nét mảnh bản chất / ví dụ thực tế (không glow neon). *Nhịp 3 (`T03`):* Hiện lộ trình ngang 3–4 thẻ (`01 → 04`), sáng thẻ `01` bằng `#6EA8FF` + vạch nhấn trên cùng và mờ các thẻ còn lại. Tham chiếu: `EditorialOpeningSample.tsx` (`T01`) & `TeacherIntroDemo.tsx` (`T02–T03`).
  1. **Center Hero Focus (`Y: 22%–78%`):** 1 câu hỏi, 1 khái niệm lõi, 1 công thức hoặc 1 trích dẫn cực lớn ở chính giữa, xung quanh 80% khoảng trống đen.
  2. **Chapter Interstitial (`2.5s–3.0s`):** Giữa màn hình: `PHẦN X` (`24px`, `#8E98A8`, tracking `0.24em`) + tiêu đề lớn (`60–64px`, `#FFFFFF`, Bold).
  3. **Top-Pinned Goal + Center Stage:** Ghim 1 dòng câu hỏi/nguyên lý mẹ trơn (`34–40px`, không khung) ở `Y: 6%`; vùng `Y: 16%–86%` cho 1 bảng/sơ đồ/code duy nhất. **Bắt buộc cập nhật hoặc ẩn dấu `?` ngay khi đã chốt đáp án.**
  4. **Process / Classification Circles (`(1)-(2)-(3)-(4)`):** Hàng vòng tròn mảnh sáng tuần tự (chuyển đổi mượt `15–20f`), bên dưới mỗi mục chỉ đặt **tên + 1 cụm nghĩa ngắn + 1 ví dụ/icon mỏ neo**.
  5. **Borderless Live Table / Code Focus (Center):** Bảng số hoặc khối code 3–5 dòng không kẻ khung hộp nặng, chỉ dùng đường kẻ ngang `1px` mờ (`#2F3542`), sáng đúng hàng/cột/dòng đang giảng.
  6. **Visual Proof / Flow Split (50/50 sạch không khung):** Trái = sơ đồ kiến trúc, đồ thị, chu trình hoặc hình minh họa đang biến đổi; Phải = từng bước suy luận/kết luận mọc khớp theo từng từ giảng viên đọc.

---

## 3. Typography Tiếng Việt Cỡ Lớn (Đọc Rõ Cả Trên Mobile)

- **Serif tiêu đề chương (cục bộ `public/fonts/Lora-Variable.ttf`):** `'Lora'` (`Medium / SemiBold`) — chuẩn dấu tiếng Việt, tạo cảm giác học thuật editorial.
- **Sans-serif chính (ưu tiên cài cục bộ trong `public/fonts/`):** `'Be Vietnam Pro'` (`Regular / Medium / SemiBold / Bold`), fallback `'Segoe UI'`, `sans-serif`.
- **Toán học & Ký hiệu:** `'Cambria Math'`, `'Times New Roman'`, `serif`.
- **Code (môn CNTT):** `'Cascadia Code'`, `'Consolas'`, `monospace` (cỡ lớn `34–44px`, tối đa 5 dòng/khung).
- **Cấm tuyệt đối:** `Georgia` (lỗi lệch dấu tiếng Việt trên Windows/Chromium).

| Vai trò chữ | Cỡ chữ chuẩn (1080p) | Ghi chú |
| :--- | :---: | :--- |
| **Tiêu điểm trung tâm (Công thức / Con số / Từ khóa)** | **`80px – 128px`** | Chiếm spotlight chính giữa màn hình |
| **Tiêu đề chuyển `PHẦN X`** | **`56px – 68px`** | Bold, 1–2 dòng ngắn |
| **Câu hỏi Hook / Chú thích chốt ý** | **`42px – 54px`** | Tối đa 1 dòng `3–7` từ |
| **Dữ liệu bảng / Dòng code / Nhãn sơ đồ** | **`34px – 44px`** | `tabular-nums`, đủ rộng để không chạm nét khoanh |
| **Nhãn chương / Eyebrow (`CHƯƠNG X · PHẦN Y`)** | **`26px – 28px`** | Bold (`700`), tracking `0.16em`, ưu tiên **`#FFFFFF`** (**tránh chữ màu mảnh `< 28px`** vì nén `yuv420p` làm nhòe) |
| **Mục tiêu / Quy tắc ghim mép trên** | **`32px – 40px`** | Trắng trơn, tự cập nhật khi có kết quả |

---

## 4. Thông Số Kỹ Thuật, Nhịp Điệu & Audio Design (v3.2)

| Thông số | Chuẩn chốt (v3.1) |
| :--- | :--- |
| **Độ phân giải & FPS** | `1920×1080` (16:9) · **`60 fps`** qua `seek2mp4` Direct NVENC (**`--qp 16`** giữ nét chữ sắc cạnh trên `yuv420p`) |
| **Tốc độ giảng thực tế** | **`3.2 – 3.6 từ/giây`** (`192–216 từ/phút`), `speed=1.00–1.02`, nghỉ câu thường `0.20–0.28s` |
| **Thẻ chuyển `PHẦN X`** | **`2.5 – 3.0 giây`** (nhạc nền tự đẩy nhẹ `+5 dB` tạo nhịp thở) |
| **Active Recall thật (giữa bài)** | **`2.5 – 3.0 giây`** nghỉ thật + đồng hồ vòng tròn quét kim + tiếng `woody tick-tock` trầm |
| **Chuyển cảnh & Chuyển mục** | **`0 cắt cứng/phút`** · mọi đổi spotlight/mục dùng `interpolate`/`spring` (`15–20f`), **0 Flexbox layout jump** |
| **Đồng bộ Lời ↔ Hình** | **Word-Level Whisper Trigger (`0` đến `+50ms`)** — cấm hiệu ứng chạy trước lời |
| **Chuẩn âm lượng xuất bản** | **`-16 LUFS`** (`loudnorm=I=-16:TP=-1.5:LRA=11`, AAC `48 kHz` Stereo) |
| **Nhạc nền & Foley** | **Rhythmic Pulse (~98 BPM)** + **Dry Tactile Foley chọn lọc** (chỉ kêu khi vật thể di chuyển/chốt ý, không kêu đầu mọi câu nói) |

---

## 5. Anti-Patterns (Cấm Tuyệt Đối)
- ❌ Dùng mở đầu vòng tròn xoay (`ClockRing`) lặp lại hoặc nhiều kiểu hook phô trương, giật gân kiểu YouTube (mọi bài giảng dùng thống nhất **Mở Bài Chuẩn Giảng Viên** 3 nhịp).
- ❌ Dùng CSS `transform: scale(...)` để thu nhỏ chữ (gây mờ/nhòe chữ trong Chromium), giảm `opacity` của chữ trắng đang giảng, hoặc dùng **chữ màu mảnh `< 28px`** trên nền đen (bị bệt/mờ do nén màu `yuv420p`).
- ❌ Đóng khung cứng 1 hiệu ứng riêng lẻ cho mọi môn học (AI phải tự nghĩ ẩn dụ thị giác & hành động minh họa theo từng bài).
- ❌ Giữ Header Breadcrumb, bộ đếm `03/07`, Trophy Shelf hoặc khung hộp neon quanh nội dung.
- ❌ Đổi mục/spotlight kiểu `if/else` giật 1 frame hoặc để Flexbox giật ngang khi chèn thêm phần tử mới.
- ❌ Đẩy tốc độ TTS quá nhanh (`≥1.08` / `>4.0 từ/giây`) khiến học viên nghe không kịp số liệu/thuật ngữ.
- ❌ Dùng SFX sóng sin giả (`pop` bong bóng, bút rít cao) hoặc gắn máy móc 1 tiếng SFX vào đầu mọi câu nói.
- ❌ Hỏi *"đoán trong 3 giây"* nhưng không chèn 2.5–3s nghỉ thật trong audio, hoặc quên cập nhật dấu `?` sau khi chốt đáp án.
- ❌ Liệt kê khái niệm trừu tượng không có mỏ neo ví dụ/biểu tượng trực quan.
- ❌ Đốt phụ đề cứng vào video web hoặc trộn 2 giọng TTS khác nhau.
