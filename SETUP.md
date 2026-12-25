# Hướng Dẫn Cài Đặt Từ Số 0 (SETUP)

Hướng dẫn dành cho người **chưa cài gì trong Antigravity**, để có thể tạo video bài giảng **16:9 Full HD (`1920×1080 @ 60 fps`)** chuẩn như repo này.

---

## 1. Công cụ nền tảng (cài 1 lần)
Trên Windows (PowerShell):
```powershell
winget install Git.Git
winget install OpenJS.NodeJS.LTS
winget install Python.Python.3.12
winget install Gyan.FFmpeg
```
Kiểm tra nhanh sau khi mở lại PowerShell:
```powershell
git --version; node -v; python --version; ffmpeg -version
```

---

## 2. Cài Engine Giọng Đọc (Bắt buộc — chọn 1 trong 2)

### A. Khuyên dùng (hỗ trợ song ngữ Việt–Anh gốc, `48 kHz`): **VieNeu-TTS**
- **Repo gốc:** https://github.com/pnnbao97/VieNeu-TTS
- **Cách cài nhanh (CPU — không cần PyTorch nặng):**
  ```powershell
  python -m venv .venv
  .\.venv\Scripts\python.exe -m pip install vieneu
  ```
- **Nếu có card đồ họa NVIDIA (tăng tốc GPU CUDA):**
  ```powershell
  .\.venv\Scripts\python.exe -m pip install "vieneu[cuda]"
  ```
- **Nếu muốn dùng giao diện web gốc (Gradio UI):**
  ```powershell
  git clone --depth 1 https://github.com/pnnbao97/VieNeu-TTS.git VieNeu-TTS-UI
  cd VieNeu-TTS-UI
  ..\.venv\Scripts\python.exe -m apps.gradio_main
  ```
  *(Lưu ý: nếu máy cài `gradio 6.0` và báo lỗi `unexpected keyword argument 'show_copy_button'`, hãy xóa 2 dòng `show_copy_button=True` trong `apps\gradio_main.py`.)*
- **Chuẩn bị giọng mẫu:** đặt 1 đoạn ghi âm sạch **5–8 giây** của chính bạn vào `voices/ref.wav` (xem `voices/README.md`).
- **Chạy thử script mẫu có sẵn trong repo:**
  ```powershell
  .\.venv\Scripts\python.exe scripts/make_lecture_audio_vieneu.py --ref voices/ref.wav --out out/test
  ```

### B. Tùy chọn (cho bài thuần tiếng Việt muốn sát giọng clone cao nhất): **F5-TTS-Vietnamese**
- Cần GPU NVIDIA CUDA + checkpoint **`F5-TTS-Vietnamese-ViVoice`** (`model_last_6000h.pt` + `config_6000h.json`).
- **Không commit file `.pt` lên Git** (dung lượng vài GB).
- Lưu ý: `F5-TTS` thuần tiếng Việt nên **kém ở bài dày đặc tiếng Anh** (như CNTT); dùng **`VieNeu-TTS v3 Turbo`** cho bài song ngữ.

---

## 3. Cài Engine Dựng Video: **Remotion**
Tạo dự án Remotion riêng (hoặc dùng thư mục dự án hiện có của bạn):
```powershell
npx create-video@latest lecture-studio
cd lecture-studio
```
Sau đó copy 2 thư mục có sẵn từ repo này vào dự án `lecture-studio`:
1. **`fonts/`** → **`lecture-studio/public/fonts/`** (`Lora-Variable.ttf` + bộ `BeVietnamPro-*.ttf` — **chuẩn dấu tiếng Việt, chạy 100% offline, cấm `Georgia`**).
2. **`templates/`** → **`lecture-studio/src/`** (gồm `EditorialOpeningSample.tsx` và `Csd203Ch7P1Video.tsx` làm mẫu tham khảo).

### Tùy chọn: Tăng tốc render GPU NVIDIA với **seek2mp4**
- **Repo:** https://github.com/TongDucThanhNam/seek2mp4
- Nếu không cài được `seek2mp4` (hoặc máy không có GPU NVIDIA), dùng `npx remotion render ... --crf=16` rồi ghép audio bằng `ffmpeg -c:v copy -c:a aac -b:a 192k -ar 48000 -ac 2 -movflags +faststart -shortest` (lệnh chi tiết nằm trong `WORKFLOW.md`).

---

## 4. Cài Bộ Skill & Workflow Vào Antigravity
Có **2 cách**:
- **Cách 1 (Khuyên dùng):** Mở thẳng thư mục repo này làm **Active Workspace** trong Antigravity — Antigravity sẽ tự đọc `.agents/skills/` và `.agents/workflows/`.
- **Cách 2 (Dùng chung cho mọi project):** Chép toàn bộ thư mục con trong `.agents/skills/` vào `C:\Users\<TenBan>\.gemini\config\skills\` *(tránh ghi đè skill 9:16 Shorts nếu có)*.

---

## 5. Tạo Video Bài Giảng Đầu Tiên
1. Mở một đoạn chat mới trong Antigravity.
2. Đính kèm file slide **PDF / PPT**.
3. Copy–paste nội dung trong **[PROMPT-TEMPLATE.md](PROMPT-TEMPLATE.md)**.
4. Duyệt **Gate 1** (bảng thời lượng từng ý chính trước khi chạy TTS) → Duyệt **Gate 2** (ảnh preview stills trước khi xuất MP4 cuối).

---

## 6. Checklist Các Repo Cần Tải (Tóm tắt nhanh)
| Thành phần | Nguồn / Lệnh cài | Bắt buộc? |
| :--- | :--- | :---: |
| Bộ skill, workflow, fonts, templates | **Repo này** | ✅ Bắt buộc |
| **VieNeu-TTS v3 Turbo (`48 kHz`, song ngữ Việt–Anh)** | https://github.com/pnnbao97/VieNeu-TTS (`pip install vieneu`) | ✅ Bắt buộc |
| **Remotion** (dựng video 16:9 `60 fps`) | https://github.com/remotion-dev/remotion (`npx create-video@latest`) | ✅ Bắt buộc |
| **FFmpeg** (chuẩn hóa `-16 LUFS`, ghép MP4) | `winget install Gyan.FFmpeg` | ✅ Bắt buộc |
| **seek2mp4** (render GPU NVENC siêu nhanh) | https://github.com/TongDucThanhNam/seek2mp4 | ⭕ Tùy chọn |
| **F5-TTS-Vietnamese 6000h** (thuần Việt) | Checkpoint `F5-TTS-Vietnamese-ViVoice` | ⭕ Tùy chọn |
| **faster-whisper** (căn mốc từ khóa chính xác) | `pip install faster-whisper` | ⭕ Tùy chọn |
