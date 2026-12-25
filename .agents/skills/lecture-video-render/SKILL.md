---
name: lecture-video-render
description: Renders lecture scenes and audio into reproducible video outputs with media verification. Use when storyboard and assets are ready.
---

# Dựng và xuất video

1. Kiểm tra công cụ thực tế, ưu tiên stack dự án. Tạo render-plan.md với dependency, phiên bản, lệnh dựng, cấu hình và đường dẫn đầu ra.
2. Dùng audio đo được làm mốc. Tạo timeline.json theo scene_id, start_seconds, end_seconds, audio_path và asset_paths; cộng khoảng nghỉ có chủ ý.
3. Render đoạn đại diện trước để kiểm tra font, bố cục và tiếng, rồi render toàn bài.
4. Mặc định xuất MP4 H.264 (`faststart`), `1920×1080`. Trên máy Windows có GPU NVIDIA đã cài `seek2mp4`, **ưu tiên bundle Remotion + render qua `seek2mp4` Direct NVENC (`--fps 60 --qp 18 --audio <audio_path>`)** để đạt chuyển động siêu mượt 60 fps ở tốc độ hàng trăm fps; máy không GPU dùng `npx remotion render` (`30 fps`) + `ffmpeg -movflags +faststart`.
5. Dùng ffprobe hoặc công cụ có sẵn tương đương kiểm tra codec, duration, resolution, audio track và khả năng giải mã. Không suy từ đuôi tệp.
6. Kiểm tra cảnh đầu/cuối, ranh giới cảnh, frame đen bất thường và đồng bộ. Lưu lệnh cùng log render để tái dựng.

Bàn giao lesson.mp4, captions.vtt, poster, timeline và thông tin media. Khi thiếu TTS/render, bàn giao nguồn cảnh cùng trạng thái blocked, không ghi video hoàn tất.
