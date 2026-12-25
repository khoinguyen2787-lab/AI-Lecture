---
name: lecture-storyboard
description: Converts mapped lecture content into narration scripts and renderable storyboards. Use before creating lecture scenes.
---

# Kịch bản và chia cảnh

1. Đọc brief và source-map. Chia theo đơn vị kiến thức; giữ quan hệ phụ thuộc khi sắp thứ tự.
2. Tạo script.md theo scene-id ổn định: source_ids, lời đọc nguyên văn, chữ trên màn hình, hình và chuyển động, thời lượng ước tính.
3. Tạo storyboard.json gồm lesson_id, source_version, scenes. Mỗi scene có id, source_ids, narration, on_screen_text, visual_description, assets, estimated_duration_seconds.
4. Chữ màn hình tóm lược, lời giảng tự nhiên như giảng viên đứng lớp. **Mọi bài giảng đều mở đầu thống nhất bằng 3 nhịp "Mở Bài Chuẩn Giảng Viên" (`16–22s`):** *(1) Chào & Định vị tên bài (**tối giản chỉ có `CHƯƠNG X: ...` bằng `Lora` + `TIÊU ĐỀ CHÍNH` bằng `Be Vietnam Pro` + đường kẻ mảnh trên nền `#080D11`**, chưa hiện icon/hộp sớm) → (2) Nối bài cũ & đưa từ từ hình nét mảnh bản chất / ví dụ thực tế → (3) Lộ trình 3–4 ý chính rồi sáng mục `01` để vào bài* (không dùng mở đầu vòng tròn xoay `ClockRing` hay hook giật gân). **Thân bài bắt buộc chống nhồi kiến thức, phá nhịp đều & Feynman:** tài liệu `>15 slide` phải đề xuất tách bài; mỗi khái niệm lõi tối thiểu **`60–90 giây`** và đi đủ **4 nhịp** *(Đời thường/vấn đề → Chạy tay từng bước 1 ví dụ nhỏ, không nhảy cóc → Chốt tên gọi/công thức/Big-O → Tự kiểm tra ngắn)*. Chỗ khó bắt buộc dùng **Feynman** (giảng không thuật ngữ + chỉ lỗi hay hiểu nhầm trước khi gọi tên học thuật). Áp dụng **Tương phản 3 tầng**: xen kẽ câu dài/ngắn + im lặng `0.8–1.5s`, đan xen cảnh *Đầy ↔ Trống* & *Wide ↔ Macro* (cấm lặp 1 bố cục 3 cảnh liên tiếp), và hạ nhạc nền ở đoạn khó. Không thêm khẳng định, lịch sử hay số liệu ngoài nguồn. Giữ số liệu, công thức và ví dụ đúng ngữ cảnh.
5. Ước tính thời lượng bằng đọc thử, ghi rõ ước tính. Thay bằng thời lượng audio đo được khi dựng. Không tăng tốc giọng để ép thời lượng.
6. Kiểm tra bao phủ nguồn và cảnh quá tải. Đề nghị cắt hoặc bổ sung qua Codex khi vượt phạm vi.

Ví dụ: S01 là “Một phút có 60 giây.” SC01 có source_ids=[S01], đọc đúng câu và minh họa đồng hồ. Không thêm lịch sử đo thời gian khi nguồn không có.
