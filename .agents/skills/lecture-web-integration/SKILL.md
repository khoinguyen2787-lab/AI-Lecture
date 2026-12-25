---
name: lecture-web-integration
description: Integrates lecture video and captions into an existing learning website. Use only when Codex assigns a concrete repository and integration scope.
---

# Tích hợp web học

1. Đọc hướng dẫn repository, model bài học, player, storage, quyền truy cập và tracking. Không giả định framework hoặc thay kiến trúc khi chưa cần.
2. Map lesson-id tới bản ghi thực; kiểm tra URL, MIME và quyền xem. Giữ cơ chế bảo vệ video riêng tư, không đưa thông tin xác thực vào frontend/log.
3. Gắn video, poster, WebVTT, transcript và duration theo phạm vi. Kiểm tra bàn phím và mobile.
4. Kiểm tra play, seek, captions tiếng Việt, fullscreen, reload và lỗi media. Kiểm tra tiến độ/hoàn thành nếu thuộc phạm vi. Không tự thêm analytics.
5. Chạy kiểm tra phù hợp, lưu lệnh và kết quả. Sản xuất video không tự bao gồm xuất bản production; tuân thủ phạm vi triển khai thực tế đã được giao.

Bàn giao tệp đổi, mapping lesson/media và bằng chứng player. Không nói đã triển khai nếu mới sửa code local.
