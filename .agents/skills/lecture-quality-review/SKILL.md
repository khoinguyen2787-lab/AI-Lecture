---
name: lecture-quality-review
description: Reviews lecture videos against original content and observable audiovisual evidence. Use before submitting lecture output to Codex.
---

# Kiểm duyệt bài giảng

1. Đọc nguồn và sản phẩm thực tế. Tạo qa-report.md với từng kiểm tra pass/fail/unverified/not_applicable, bằng chứng và phạm vi kiểm tra.
2. Đối chiếu toàn bộ lời đọc và chữ màn hình với source_ids, đặc biệt số liệu, công thức, định nghĩa và nội dung bỏ sót.
3. Xem cảnh đầu/cuối, các ranh giới, mọi kiểu bố cục, cảnh chữ/công thức và mobile. Ghi timestamp/screenshot. Xem mẫu không được gọi là đã xem toàn bài.
4. Nghe toàn bài để kiểm tra cắt lời, phát âm, mất tiếng, âm lượng và nhiễu. Thiếu khả năng nghe thì ghi unverified; kiểm tra metadata là mục riêng.
5. Kiểm tra toàn bộ timestamp phụ đề bằng công cụ và kiểm tra đồng bộ qua xem/nghe; kiểm tra dấu và khả năng đọc.
6. Mỗi lỗi có scene-id/timestamp, expected, observed, evidence và hướng sửa. Blocker: sai kiến thức, thiếu đoạn/track hoặc không phát được. Major: khó đọc, lệch tiếng, thiếu phụ đề yêu cầu. Minor: thẩm mỹ.
7. Sửa rồi kiểm tra lại phần ảnh hưởng và ranh giới liên quan. Chỉ báo ready_for_review khi có đủ bằng chứng bắt buộc; nêu rõ mọi mục unverified.

Đây là tự kiểm tra của Anti. Codex quyết định duyệt và giao vòng sửa; không tự tạo phản hồi Codex.
