# Bộ Skill & Workflow Sản Xuất Video Bài Giảng Đa Ngành (16:9 Full HD)

Bộ hướng dẫn, workflow, font tiếng Việt, script TTS và template Remotion hoàn chỉnh để **bất kỳ ai** (kể cả chưa cài gì trong Antigravity) đều có thể tạo video bài giảng **16:9 (`1920×1080 @ 60 fps`)** cho website học thuật từ file slide PDF/PPT.

> **Tách biệt hoàn toàn** khỏi bộ skill video ngắn 9:16 (Shorts/TikTok).

---

## Bắt Đầu Nhanh (3 bước)
1. **Cài đặt công cụ (kèm `VieNeu-TTS`, `Remotion`, `FFmpeg`):** xem **[SETUP.md](SETUP.md)**
2. **Hiểu quy trình kiểm soát duyệt (`Tier 0 / 1 / 2`, Gate 1 & Gate 2):** xem **[WORKFLOW.md](WORKFLOW.md)**
3. **Mở chat mới + đính kèm slide + dán prompt mẫu:** xem **[PROMPT-TEMPLATE.md](PROMPT-TEMPLATE.md)**

---

## Cấu Trúc Repository
```text
├── .agents/
│   ├── skills/                          # 9 skill bài giảng v3.2 Editorial
│   │   ├── lecture-dark-editorial-director/   # Skill đạo diễn chính + design-tokens.md
│   │   ├── lecture-source-intake/
│   │   ├── lecture-storyboard/
│   │   ├── lecture-visual-design/
│   │   ├── lecture-narration-captions/
│   │   ├── lecture-video-render/
│   │   ├── lecture-quality-review/
│   │   ├── lecture-production/
│   │   └── lecture-web-integration/
│   └── workflows/
│       └── produce-lecture.md           # Workflow rút gọn v4.0 Human-in-the-Loop
├── fonts/                               # Lora (serif) + Be Vietnam Pro (sans) chuẩn dấu VN
├── templates/                           # Remotion TSX mẫu đã kiểm chứng
│   ├── EditorialOpeningSample.tsx       # Mở bài chuẩn Lora + Be Vietnam Pro + #080D11
│   └── Csd203Ch7P1Video.tsx             # Ví dụ hoàn chỉnh (Feynman, Active Recall, code tối giản)
├── scripts/
│   └── make_lecture_audio_vieneu.py     # Script TTS VieNeu-TTS v3 Turbo 48kHz + Dynamic Ducking
├── voices/
│   └── README.md                        # Nơi đặt file giọng mẫu cá nhân (không commit lên Git)
├── SETUP.md                             # Hướng dẫn cài từ số 0 (kèm link tất cả repo cần tải)
├── WORKFLOW.md                          # Quy trình v4.0 (Gate 1, Gate 2, Self-Check & Verify-After-Fix)
└── PROMPT-TEMPLATE.md                   # Prompt copy-paste cho mọi bài giảng mới
```

---

## Điểm Nổi Bật Đã Chốt
- **Mở Bài Chuẩn Giảng Viên (1 kiểu thống nhất):** nền `#080D11 → #111A22`, `T01` tối giản chỉ có **`CHƯƠNG X: ...`** (`Lora` serif) + **`TIÊU ĐỀ CHÍNH`** (`Be Vietnam Pro` Bold) + đường kẻ ngang mảnh — không dùng vòng tròn xoay `ClockRing`.
- **Chống Nhồi Kiến Thức + Feynman + Tương Phản 3 Tầng:** tự đề xuất tách bài nếu `>15 slide`, mạch 4 nhịp bắt buộc, giảng chỗ khó không thuật ngữ, xen kẽ câu dài/ngắn + cảnh *Đầy ↔ Trống* + *Dynamic Audio Ducking*.
- **Độ Nét Cao Cho Web (`yuv420p`):** chữ trắng tinh `#FFFFFF` (`opacity: 1`), nhãn chương `≥ 26px Bold`, không dùng CSS `scale` thu nhỏ chữ, `whiteSpace: 'pre'` cho code, nén `--crf 16` / `--qp 16`.
- **Human-in-the-Loop (v4.0):** tự do lên ý tưởng & tự sửa lỗi kỹ thuật (*Self-Check & Verify-After-Fix*), nhưng **bắt buộc hỏi duyệt ở Gate 1 (trước TTS) và Gate 2 (trước khi xuất MP4 cuối)**.

## Lưu Ý Bảo Mật Khi Đưa Lên GitHub
File `.gitignore` đã tự động loại trừ `voices/*.wav`, `voices/*.mp3`, `models/`, `*.pt`, `.venv/`, `artifacts/`, và `out/` để **không làm lộ giọng cá nhân hay đẩy nhầm file nặng lên Git**.
