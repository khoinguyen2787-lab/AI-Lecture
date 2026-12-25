# Prompt Mẫu Khởi Tạo Bài Giảng Mới (Copy–Paste)

Mỗi lần mở **cuộc trò chuyện mới** trong Antigravity (và đính kèm file slide PDF/PPT), chỉ cần dán đúng đoạn này:

```text
Đọc và tuân thủ đầy đủ:
- WORKFLOW.md (v4.0 Human-in-the-Loop)
- .agents/skills/lecture-dark-editorial-director/SKILL.md (v3.2 Editorial)
- .agents/skills/lecture-dark-editorial-director/design-tokens.md

Tạo bài giảng mới từ tài liệu đính kèm (phạm vi: [điền chương / số slide]).
Yêu cầu bắt buộc:
1. Mở bài thống nhất: T01 tối giản chỉ gồm "CHƯƠNG X: ..." (font Lora) + "TIÊU ĐỀ CHÍNH" (Be Vietnam Pro Bold) + đường kẻ mảnh trên nền #080D11 (KHÔNG hiện icon sớm, KHÔNG dùng ClockRing).
2. Chống nhồi kiến thức: nếu >15 slide hoặc >4 ý lõi thì đề xuất tách bài; mỗi ý chính tối thiểu 60–90s theo mạch 4 nhịp + phương pháp Feynman cho chỗ khó + Tương phản 3 tầng (dài/ngắn, Đầy↔Trống, Wide↔Macro, Dynamic Audio Ducking).
3. Độ nét: chữ chính #FFFFFF (opacity 1), nhãn chương >= 26px Bold #FFFFFF, không dùng CSS scale thu nhỏ chữ, whiteSpace: 'pre' cho code, xuất --crf 16 / --qp 16.
4. Giọng đọc: dùng VieNeu-TTS v3 Turbo (48 kHz, hỗ trợ song ngữ Việt–Anh) nếu bài có nhiều thuật ngữ tiếng Anh; giữ đúng 1 giọng duy nhất cho cả video.
5. Tự kiểm tra & sửa lỗi trước mọi bàn giao (sửa xong chụp lại ảnh xác nhận).
6. Tuân thủ cổng duyệt: tự do lên ý tưởng & kịch bản nháp, nhưng DỪNG hỏi tôi ở Gate 1 (bảng thời lượng từng ý, trước khi chạy TTS) và Gate 2 (ảnh preview stills, trước khi xuất MP4 cuối).
```
