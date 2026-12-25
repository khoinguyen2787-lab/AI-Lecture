---
name: lecture-source-intake
description: Preserves and maps user supplied lecture content before scripting or production. Use when importing lesson source documents.
---

# Tiếp nhận nội dung

1. Ghi file, phiên bản, thứ tự trang/mục và encoding. Không ghi đè nguồn. Đoạn OCR không chắc chắn phải đánh dấu; không đoán số hoặc công thức.
2. Tạo brief.md: tiêu đề, đối tượng, mục tiêu từ nguồn, ngôn ngữ, thời lượng, phong cách, giọng, nhận diện, đầu ra và yêu cầu web. Mục chưa có ghi unknown. Phân biệt yêu cầu với giả định.
3. Tạo source-map.json gồm các source_id, file, locator (trang/mục/đoạn), nội dung hoặc tham chiếu chính xác. Mọi ý đưa vào video phải truy được nguồn.
4. Tạo glossary.md: thuật ngữ, cách viết, cách đọc được xác nhận và cách đọc chưa rõ.
5. Ghi mâu thuẫn, thiếu hình và câu hỏi vào questions.md. Không tự sửa kiến thức nguồn; gửi nghi vấn cho Codex. Tiếp tục phần độc lập.

Bàn giao brief, source-map, glossary và câu hỏi. Mọi phần nguồn bị bỏ qua phải có lý do; không tự tạo nội dung bài học khi người dùng chưa cung cấp.
