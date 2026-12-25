---
name: lecture-narration-captions
description: Prepares Vietnamese lecture narration, audio and synchronized captions. Use after lecture scripts are available.
---

# Lời đọc và phụ đề

1. Đọc script và glossary. Tách lời nói khỏi chỉ dẫn; giữ cả cách viết chuẩn và phiên bản đọc số/công thức cho TTS.
2. Xác minh công cụ TTS và quyền truy cập. Nếu chưa có, xuất narration.txt theo scene-id và báo thiếu TTS. Không dùng audio im lặng thay giọng đọc.
3. **Khóa 1 giọng đọc duy nhất (Single-Voice Lock):** Tuyệt đối không trộn 2 giọng hoặc 2 engine TTS trong cùng 1 video.
   - **Mode A (Mặc định local miễn phí):** Gọi skill **`giong-bai-giang`** (`C:\Users\USER\.gemini\config\skills\giong-bai-giang\SKILL.md`) qua `--text-file` UTF-8: ưu tiên **`F5-TTS-Vietnamese 6000h`** (`.venv-f5` + `clone_voice_f5.py`, chuyển số/công thức sang chữ tiếng Việt, phiên âm nhẹ từ tiếng Anh ít) cho độ sát giọng cao nhất; hoặc **`VieNeu-TTS v3 Turbo`** (`clone_voice.py --no-denoise`) cho bài dày đặc thuật ngữ tiếng Anh. Luôn khóa đúng 1 engine cho toàn video.
   - **Mode B (Phòng thu ngoài):** Người dùng xuất 1 file `.mp3` liên tục (ElevenLabs) rồi dùng `ffmpeg silencedetect` / Whisper căn mốc chuyển cảnh chính xác.
   - Nếu TTS gặp lỗi thì báo `blocked`, không tự trộn giọng khác. Nghe kiểm tra tên riêng, thuật ngữ, công thức.
4. **Bắt buộc khóa nhịp tự nhiên & Word-Level Alignment (v3.1):**
   - Giữ tốc độ giọng tự nhiên (**`3.2–3.6 từ/giây`**, `speed=1.00–1.02`, không đẩy nhanh `≥1.08` làm dồn số liệu/thuật ngữ), chỉ cắt khoảng lặng dư giữa câu thường (`0.20–0.28s`).
   - Tách riêng câu hỏi Active Recall để chèn **khoảng nghỉ thật `2.5–3.0s`** (kèm tiếng đồng hồ trầm `woody tick-tock`) và chèn **`2.5–3.0s`** ở mỗi thẻ chuyển `PHẦN X`.
   - Chạy `faster-whisper` (`word_timestamps=True`) trên file giọng đọc ghép cuối để xuất đồng thời **mốc `triggerSec` từng từ khóa cho Remotion** và tệp **`captions.vtt`** chính xác.
   - Hòa âm cùng **nhạc nền Rhythmic Pulse nhẹ** (tự đẩy nhẹ ở thẻ `PHẦN X`) + **Dry Foley chọn lọc** (trầm/khô, chỉ phát đúng lúc vật thể chuyển động hoặc chốt đáp án — **cấm gắn SFX đầu mọi câu nói và cấm âm sóng sin bong bóng/rít cao**), rồi chuẩn hóa cuối bằng `ffmpeg loudnorm=I=-16:TP=-1.5:LRA=11`.
5. Kiểm tra timestamp tăng dần, start < end, không chồng lấn ngoài chủ ý, không vượt video. Quy ước phiên âm nhất quán 100% cho ký hiệu, từ viết tắt và thuật ngữ chuyên ngành của môn học (ví dụ `P(A)` → `"pê của a"`, `B` luôn là `"bê"`, `API` → `"ây-pi-ai"`, `GDP` → `"gi-đi-pi"`).
6. Đối chiếu lời đọc với nguồn; không thêm kiến thức để lấp khoảng trống.

Bàn giao audio, narration.txt, captions.vtt, audio-manifest.json và báo cáo đoạn đã nghe/chưa xác minh.
