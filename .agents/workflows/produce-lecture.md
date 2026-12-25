---
description: Quy trình Human-in-the-Loop (v4.0) sản xuất video bài giảng 16:9 với cổng duyệt bắt buộc trước khi sửa skill, chạy TTS nặng và xuất MP4 cuối.
---

# Workflow: Produce Lecture Video (v4.0 — Human-in-the-Loop)

Đọc `E:\MDK\AI Video Lecture Skills\WORKFLOW.md` và `E:\MDK\AI Video Lecture Skills\.agents\skills\lecture-dark-editorial-director\SKILL.md`.

## Quy tắc khóa cứng (Fail-Closed)
- **Tier 0 (Tự động):** Đọc nguồn, trích slide, lên ý tưởng, viết kịch bản nháp, phác thảo bố cục, chụp stills, **tự kiểm tra & tự sửa lỗi kỹ thuật (sửa xong phải chụp lại xác nhận trước khi bàn giao)**.
- **Tier 1 (Hỏi trước):** Sửa/thêm file skill hoặc rule, chạy TTS tạo audio dài (**Gate 1**).
- **Tier 2 (Khóa cứng):** **KHÔNG ĐƯỢC render/xuất MP4 cuối** trước khi người dùng đồng ý rõ ràng (**Gate 2**). Không chắc → dừng lại hỏi.

## Trình tự thực hiện
1. **Tiếp nhận, Thiết kế thị giác chủ động & Kịch bản nháp (Tier 0):** Export slide → `source-map.json`, `script.md`, `storyboard.json`, `narration.txt` (mở đầu thống nhất **Mở Bài Chuẩn Giảng Viên** 3 nhịp, cấm `ClockRing`). **Bắt buộc** đề xuất sẵn *cách trình bày & hiệu ứng trực quan* cho từng khái niệm (ví dụ tư duy: dựng hình hộp rồi tô màu các mặt cần tính khi giảng diện tích) trước khi qua Gate 1. Ghi trạng thái vào `state.json`.
2. **⛔ GATE 1:** Trình dàn ý + **bảng thời lượng từng ý chính** (`60–90s`/ý, đề xuất tách bài nếu `>15 slide` hoặc `>4 ý lõi`, cấm nhảy cóc công thức) + câu mở bài (*gợi ý model: bật `Neon Medium` nếu bài có nhiều hình/hiệu ứng phức tạp*). **Chờ user đồng ý** rồi mới chạy TTS.
3. **Audio & Whisper Sync:** Chạy `giong-bai-giang` (`F5-TTS 6000h`, `speed=1.00–1.02`, 1 giọng duy nhất) + `faster-whisper` (`word_timestamps=True`) → `.mp3` (`-16 LUFS`), `.vtt`, `timeline.json`.
4. **Dựng Remotion & Preview Stills:** Kế thừa `TeacherIntroDemo.tsx`, Zero-Chrome Center-Stage, `Be Vietnam Pro` cục bộ (cấm `Georgia`), chữ chính **`#FFFFFF` (`opacity: 1`)**, 4 màu nhấn sáng rõ (`#6EA8FF`, `#3DD67C`, `#FF5C6C`, `#FFD43B`), **không CSS `scale` thu nhỏ chữ**. Bundle + chụp stills `--scale=0.5`, tự soi bằng `read_file` sạch **0 Blocker**.
5. **⛔ GATE 2 (Pre-Export Hard Gate):** Gửi ảnh preview stills + thông số xuất (`1080p 60fps`, `-16 LUFS`) (*gợi ý model: về `Helium Medium` là đủ vì GPU/CPU máy tự render*). **Chỉ render MP4 sau khi user đồng ý rõ.**
6. **Render, Verify & Bàn giao:** Render bằng `seek2mp4` NVENC (hoặc fallback `remotion render` + `ffmpeg` mux audio `-movflags +faststart`), xuất `poster.png`, chạy `ffprobe`, cập nhật `state.json` → `completed`, bàn giao đủ `.mp4`, `.vtt`, `-poster.png`, `qa-report.md`.
