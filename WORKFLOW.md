# Workflow Sản Xuất Video Bài Giảng Đa Ngành (v4.0 — Human-in-the-Loop)

Quy trình **Spec-Driven + Tiered Approval Gates** kết hợp từ thực tiễn GitHub AI Agent Workflows (HITL Pause-Resume, Files-as-API, Remotion Checkpoints), tách biệt hoàn toàn khỏi bộ skill video ngắn 9:16.

> **Luật tối thượng:** AI **tự do lên ý tưởng & phân tích**, nhưng **KHÔNG tự ý sửa skill, chạy tác vụ nặng, hay XUẤT VIDEO MP4 cuối** khi chưa có sự đồng ý rõ ràng của bạn. Nếu không chắc bạn đã duyệt chưa → **Fail-Closed (dừng lại hỏi)**.

```mermaid
flowchart TD
    S0["0. Đọc nguồn & Lên ý tưởng (Tier 0 — Tự động)"] --> S1["1. Bản đồ nguồn & Kịch bản nháp\nsource-map.json + script.md"]
    S1 --> G1{"GATE 1: Duyệt kịch bản\n& kế hoạch"}
    G1 -- "Sửa lại" --> S1
    G1 -- "Đồng ý" --> S2["2. Tạo giọng đọc & Whisper Sync\nmaster.mp3 + .vtt + timeline.json"]
    S2 --> S3["3. Dựng Remotion 60fps\nTeacherIntro + Center-Stage"]
    S3 --> S4["4. Critique Gate (tự soi stills)\n--scale=0.5 + read_file"]
    S4 --> G2{"GATE 2: Duyệt ảnh preview\n& xác nhận trước xuất"}
    G2 -- "Chỉnh bố cục" --> S3
    G2 -- "ĐỒNG Ý XUẤT VIDEO" --> S5["5. Render MP4 1080p 60fps\nseek2mp4 / remotion+ffmpeg"]
    S5 --> S6["6. Verify ffprobe & Bàn giao\n.mp4 + .vtt + poster.png"]
```

---

## 1. Phân Quyền 3 Cấp (Action Tiers — Tránh Tự Ý & Tránh Phiền)

| Cấp | Loại việc | Hành vi AI | Cần hỏi trước? |
| :--- | :--- | :--- | :---: |
| **Tier 0** | **Tự động chạy** | Đọc PDF/PPT/video, trích slide, kiểm kê công cụ, **lên ý tưởng**, viết kịch bản nháp, phác thảo bố cục, tự soi lỗi. | **Không** |
| **Tier 1** | **Xác nhận bước lớn** | **Thêm/sửa file SKILL hoặc rule**, sửa cấu trúc workflow, chạy **TTS tạo audio dài** (Gate 1), thay đổi kiến trúc code lớn. | **Có — Hỏi trước** |
| **Tier 2** | **Khóa cứng (Hard Gate)** | **XUẤT / RENDER video MP4 cuối** (`Gate 2` / Pre-Export Gate), ghi đè hoặc xóa video đã xuất bản. | **BẮT BUỘC duyệt rõ** |

### Nguyên tắc khi AI dừng hỏi (Anti-Rubber-Stamp)
Mỗi lần chạm **Gate 1**, **Gate 2** hoặc **sửa skill**, AI chỉ tóm tắt ngắn gọn 3 dòng:
1. **Đã xong gì:** link file/ảnh preview cụ thể.
2. **Tác động sắp tới:** sắp sửa gì, sắp chạy lệnh gì, dự kiến mất bao lâu/dung lượng.
3. **Câu hỏi chốt:** *"Bạn đồng ý để mình chạy bước [X] không?"*

### Tự Kiểm Tra & Tự Sửa Lỗi Trước Mọi Bàn Giao (`Self-Check & Verify-After-Fix` — Tier 0)
AI **bắt buộc** tự kiểm tra và tự sửa sạch lỗi kỹ thuật trước khi đưa bất kỳ sản phẩm nào cho bạn (nhưng **không** tự cắt bỏ kiến thức, đổi phong cách, hay ghi đè MP4 đã duyệt):
1. **Trước Gate 1 (Kịch bản):** Đối chiếu lại 100% số liệu/định nghĩa/code với tài liệu gốc, ghi chú lỗi gõ nguồn, kiểm tra đủ 3 nhịp *Mở Bài Chuẩn Giảng Viên*, phiên âm TTS nhất quán.
2. **Trước Gate 2 (Code & Preview):** Chụp **đủ mọi cảnh** (`--scale=0.5`), soi bằng `read_file` và tự sửa lỗi tràn chữ, mất dấu, xuống dòng xấu, thụt lề code (`whiteSpace: 'pre'`), chữ mờ/giảm `opacity`, CSS `scale`. **Sửa xong bắt buộc chụp lại ảnh đúng cảnh đó để xác nhận sạch rồi mới trình bạn.**
3. **Trước khi bàn giao MP4 cuối:** Chạy `ffprobe` xác nhận đúng `1920×1080`, `60 fps`, đủ track audio `48 kHz`, thời lượng khớp và kiểm tra đủ `.mp4`, `.vtt`, `-poster.png` tồn tại & dung lượng hợp lệ.

---

## 2. State Machine & Tính Tái Lập (`state.json`)
Mỗi bài giảng lưu riêng trong `artifacts/lectures/<lesson-id>/` theo nguyên tắc **Files are the API** (không phụ thuộc lịch sử chat dài):

```json
{
  "lesson_id": "prob-ch2-part4",
  "stage": "waiting_gate_1",
  "state": "pending_approval",
  "approved_gates": [],
  "artifacts": {
    "source_map": "source-map.json",
    "script": "script.md",
    "audio": null,
    "timeline": null,
    "video": null
  },
  "next_action": "Chờ người dùng duyệt kịch bản để chạy TTS"
}
```
- **Idempotency:** Nếu dừng ở Gate 2 hôm nay, ngày mai quay lại chỉ sửa bố cục và render tiếp — **không sinh lại audio/script đã duyệt**.
- **Trạng thái hợp lệ:** `working` | `pending_approval` | `revision_needed` | `approved` | `blocked` | `completed`.

---

## 3. Chi Tiết Từng Bước & Lệnh Chuẩn

### Bước 0–1 (Tier 0 — Tự động): Tiếp nhận nguồn & Lên kịch bản
- **Skill:** `lecture-source-intake` → `lecture-storyboard`.
- **Đầu ra:** `source-map.json`, `script.md`, `storyboard.json`, `narration.txt`.
- **Chuẩn bắt buộc:**
  - Trung thực 100% với tài liệu gốc; ghi chú rõ mọi lỗi gõ của slide nguồn.
  - Mở đầu **thống nhất 1 kiểu duy nhất: Mở Bài Chuẩn Giảng Viên** (3 nhịp, `16–22s`: *Chào & Tên bài → Nối bài cũ & 3 ví dụ thực tế → Lộ trình 3–4 ý sáng mục `01`*). **Cấm** dùng vòng tròn xoay `ClockRing`.
  - Thân bài giọng *"Bạn & Mình"*, kèm ví dụ/mỏ neo trực quan, đánh dấu thẻ chuyển `PHẦN X` (`2.5–3.0s`) và câu Active Recall giữa bài (`2.5–3.0s`).
  - **Thiết kế thị giác chủ động (Bắt buộc trước Gate 1):** Với mỗi khái niệm trong tài liệu, AI phải ghi rõ trong `storyboard.json` sẽ **minh họa & tạo hiệu ứng gì** để người học *nhìn thấy* ý đó (ví dụ tư duy: tính diện tích hình hộp → dựng khối rồi tô màu các mặt cần tính; giảng quy trình → cho tín hiệu chạy qua từng nút). Không đổ chữ khô, không ép khuôn 1 môn học.
  - Chuẩn hóa phiên âm nhất quán 100% cho TTS (`P(A)` → `"pê của a"`, `Bayes` → `"bây-zơ"`, ...).

### ⛔ GATE 1 (Tier 1 — Dừng hỏi trước khi làm audio nặng)
- Trình bày tóm tắt dàn ý, số cảnh, câu mở bài và **bảng thời lượng dự kiến của TỪNG khái niệm chính** (nếu tài liệu **`>15 slide`** hoặc **`>4 ý lõi`**, bắt buộc đề xuất **tách thành nhiều video nhỏ**; mỗi ý chính tối thiểu **`60–90s`**, cấm nhảy cóc công thức).
- **Gợi ý model:** *Nếu bài có nhiều hình/hiệu ứng Remotion phức tạp, bạn có thể chuyển sang **`Neon Medium`** trước khi duyệt để dựng bố cục đẹp và ít lỗi hơn.*
- **Chờ user duyệt** trước khi chạy TTS hàng loạt.

### Bước 2 (Sau Gate 1): Giọng đọc, Word-Level Whisper & Audio Master
- **Skill:** `lecture-narration-captions` + `giong-bai-giang`.
- **Single-Voice Lock:** Khóa 1 giọng duy nhất (`F5-TTS-Vietnamese 6000h`, `speed=1.00–1.02`, GPU RTX 4060). Bài dày đặc tiếng Anh dùng `VieNeu-TTS v3 Turbo --no-denoise`.
- **Word-Level Sync:** Chạy `faster-whisper` (`word_timestamps=True`) xuất `src/data/<lesson-id>-timeline.json` (`triggersFrame` @ 60fps) + `<lesson-id>.vtt` (không đốt phụ đề cứng).
- **Audio Master:** Nhạc Rhythmic Pulse nhẹ (~98 BPM) + Dry Tactile Foley chọn lọc (chỉ phát khi vật thể chuyển động/chốt đáp án) → `ffmpeg loudnorm=I=-16:TP=-1.5:LRA=11` (`48 kHz` Stereo).

### Bước 3–4: Dựng Remotion 16:9 & Tự Soi Lỗi (Critique Gate)
- **Skill:** `lecture-visual-design` → `lecture-quality-review`.
- **Studio:** `C:\Users\USER\.gemini\antigravity\scratch\stickman-video-studio`
- **Chuẩn thiết kế (`design-tokens.md` v3.2):** Kế thừa `src/TeacherIntroDemo.tsx`, Zero-Chrome Center-Stage, 90% Monochrome + 4 màu chức năng, font cục bộ `Be Vietnam Pro` (cấm `Georgia`), chuyển động mượt `15–20f`, 0 layout-jump.
- **Chụp preview nhanh (KHÔNG render MP4 cuối):**
  ```powershell
  cd "C:\Users\USER\.gemini\antigravity\scratch\stickman-video-studio"
  npx.cmd remotion bundle src/index.ts --out-dir build-s2m --quiet
  npx.cmd remotion still build-s2m <CompId> "out\<work>\stills\01.png" --frame=<f> --scale=0.5 --log=error
  ```
- AI tự soi toàn bộ stills bằng `read_file` và sửa sạch **0 Blocker** (không tràn chữ, không mất dấu, `HandOval` rộng rãi `+90px`, `whiteSpace: 'nowrap'`).

### ⛔ GATE 2 (Tier 2 — Cổng Khóa Cứng Trước Khi Xuất Video)
- **Gửi cho bạn:** các ảnh preview stills đại diện + thời lượng dự kiến + thông số xuất (`1920×1080`, `60 fps`, H.264 `faststart`, AAC `48 kHz` Stereo, `-16 LUFS`).
- **Gợi ý model:** *Chuyển về **`Helium Medium`** trước khi duyệt xuất MP4 là đủ — quá trình render do GPU/CPU máy chạy nên không cần tốn quota `Neon High`.*
- **TUYỆT ĐỐI KHÔNG chạy lệnh render MP4 cuối cho đến khi bạn xác nhận đồng ý rõ ràng.**

### Bước 5–6 (Chỉ chạy SAU KHI duyệt Gate 2): Render, Verify & Bàn giao
- **Skill:** `lecture-video-render`.
- **Ưu tiên GPU (`seek2mp4` NVENC):**
  ```powershell
  npx.cmd -y seek2mp4 render build-s2m/index.html -o "out\<lesson-id>.mp4" --composition <CompId> --width 1920 --height 1080 --fps 60 --duration <sec> --qp 16 --audio "out\<lesson-id>.mp3"
  ```
- **Dự phòng offline ổn định (khi `seek2mp4` lỗi mạng):**
  ```powershell
  npx.cmd remotion render build-s2m <CompId> "out\<work>\silent.mp4" --log=error
  ffmpeg -y -hide_banner -loglevel error -i "out\<work>\silent.mp4" -i "out\<lesson-id>.mp3" -c:v copy -c:a aac -b:a 192k -ar 48000 -ac 2 -movflags +faststart -shortest "out\<lesson-id>.mp4"
  ```
- **Xuất poster & kiểm tra `ffprobe`:**
  ```powershell
  npx.cmd remotion still build-s2m <CompId> "out\<lesson-id>-poster.png" --frame=<heroFrame> --log=error
  ffprobe -v error -show_entries format=duration,size -show_entries stream=codec_type,codec_name,width,height,r_frame_rate,sample_rate,channels -of compact "out\<lesson-id>.mp4"
  ```
- **Bàn giao đủ 3 đường dẫn** (kèm cả link `file:///` và đường dẫn Windows): `.mp4`, `.vtt`, `-poster.png` + `qa-report.md`.
