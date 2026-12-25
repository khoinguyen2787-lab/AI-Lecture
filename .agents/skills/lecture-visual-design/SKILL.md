---
name: lecture-visual-design
description: Designs readable lecture slides, diagrams and instructional motion. Use when creating visuals from an existing storyboard.
---

# Hình ảnh bài giảng

1. Đọc storyboard và nhận diện hiện có. Tạo design-spec.md: khung hình, font có dấu tiếng Việt, màu, vùng an toàn, cỡ chữ và chuyển động.
2. Mặc định áp dụng chuẩn **v3.2 Đa ngành — Mở Bài Chuẩn Giảng Viên (3 nhịp thống nhất) + Zero-Chrome Center-Stage 16:9 (`1920x1080`, `60 fps`, bỏ header/card/Trophy Shelf thừa, 90% Monochrome + 4 màu chức năng, cỡ chữ lớn `80–128px`, không đốt phụ đề cứng)** trong `lecture-dark-editorial-director/design-tokens.md`, trừ khi brief yêu cầu khác. Không dùng lại mở đầu vòng tròn xoay `ClockRing`.
3. Mỗi nhịp nhấn đúng **1 tiêu điểm ở giữa màn hình** phù hợp môn học (sơ đồ kiến trúc/code cho CNTT, bảng/biểu đồ cho Kinh tế, chu trình cho Khoa học/Y sinh, công thức/đồ thị cho Toán–Lý, khung phân loại/case study cho Quản trị–Luật). Mọi chuyển động khóa theo **mốc từ khóa Whisper (`triggerSec`)**, chuyển trạng thái mượt `15–20f` (**cấm `if/else` giật 1 frame, cấm Flexbox layout jump, cấm để bảng trống `> 2s`, cấm để sót dấu `?` sau khi đã chốt đáp án**).
4. Biểu đồ, tỷ lệ và nhãn phải đúng nguồn. Dựng chữ và công thức bằng lớp văn bản chính xác; không dùng hình AI thay dữ liệu định lượng.
5. Preview từng kiểu bố cục, cảnh dài và công thức. Kiểm tra trên kích thước phát mobile: tràn chữ, mất dấu, tương phản và vùng phụ đề.
6. Tạo asset-manifest.json gồm asset_id, path, source, license_or_permission, scene_ids, generated. Quyền sử dụng chưa rõ phải ghi unknown.

Bàn giao design-spec, cảnh có thể sửa và preview có scene-id. Không tuyên bố kiểm tra thị giác nếu chưa xem preview thực tế.
