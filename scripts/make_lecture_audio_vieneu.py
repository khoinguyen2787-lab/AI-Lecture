"""
Starter script: Generate Vietnamese + English bilingual lecture audio using
VieNeu-TTS v3 Turbo (48 kHz native, https://github.com/pnnbao97/VieNeu-TTS)
with sentence splitting (zero slurred words), smooth Dynamic Audio Ducking,
woody ticks for Active Recall, WebVTT captions, and 60fps timeline JSON.

Usage:
  1. Put your clean 5-8s reference voice clip at: ./voices/ref.wav
  2. Edit SEGMENTS below (or load from JSON).
  3. Run with the VieNeu Python env:
       python scripts/make_lecture_audio_vieneu.py --ref voices/ref.wav --out out/lesson
"""
import argparse
import json
import subprocess
import wave
from pathlib import Path
import numpy as np
from vieneu import Vieneu

SR = 48000
FPS = 60

# (id, tts_text_with_real_english, caption_text, pause_after_sec, bed_gain, pause_bed_gain, is_recall_tick)
SAMPLE_SEGMENTS = [
    ("T01",
     "Chào các bạn. Hôm nay mình sang Chương 7: Danh sách liên kết, hay Singly Linked List.",
     "Chào các bạn. Hôm nay mình sang Chương 7: Danh sách liên kết (Singly Linked List).",
     0.45, 0.85, 1.0, False),
    ("Y1_INTRO",
     "Linked List giống một đoàn tàu nối toa. Mỗi Node giữ đúng hai thứ: element và con trỏ next.",
     "Linked List giống đoàn tàu nối toa. Mỗi Node gồm element và con trỏ next.",
     1.20, 0.22, 0.95, False),
    ("Y1_RECALL",
     "Câu hỏi nhanh: xóa Node cuối có làm trong O(1) được không? Bạn có ba giây suy nghĩ.",
     "Active Recall: Xóa Node cuối có làm trong O(1) được không? (3 giây suy nghĩ)",
     3.00, 0.20, 0.18, True),
    ("Y1_ANSWER",
     "Câu trả lời là không, vì liên kết next chỉ đi một chiều.",
     "Câu trả lời là: KHÔNG — vì liên kết next chỉ đi một chiều.",
     1.20, 0.20, 1.25, False),
]


def fmt_vtt(sec: float) -> str:
    ms = int(round(sec * 1000))
    h, ms = divmod(ms, 3600000)
    m, ms = divmod(ms, 60000)
    s, ms = divmod(ms, 1000)
    return f"{h:02d}:{m:02d}:{s:02d}.{ms:03d}"


def add_woody_tick(buf: np.ndarray, t_sec: float, sr: int, freq: float = 400.0, amp: float = 0.055):
    idx0 = int(round(t_sec * sr))
    length = min(int(0.055 * sr), buf.shape[0] - idx0)
    if idx0 < 0 or length <= 0:
        return
    lt = np.arange(length, dtype=np.float32) / sr
    env = np.minimum(lt / 0.0025, 1.0) * np.exp(-lt * 85.0)
    sig = (0.72 * np.sin(2 * np.pi * freq * lt) + 0.28 * np.sin(2 * np.pi * (freq * 1.9) * lt)) * env * amp
    buf[idx0:idx0 + length, 0] += sig
    buf[idx0:idx0 + length, 1] += sig


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--ref", type=Path, default=Path("voices/ref.wav"), help="5-8s clean WAV reference clip")
    parser.add_argument("--out", type=Path, default=Path("out/lesson"), help="Output prefix (creates .mp3, .vtt, -timeline.json)")
    parser.add_argument("--no-denoise", action="store_true", help="Disable reference clip denoising")
    args = parser.parse_args()

    if not args.ref.exists():
        raise FileNotFoundError(f"Missing reference voice clip: {args.ref} (put your 5-8s clean WAV there)")

    args.out.parent.mkdir(parents=True, exist_ok=True)
    tts = Vieneu(mode="v3turbo")

    lead_in = 0.45
    chunks = [np.zeros(int(SR * lead_in), dtype=np.float32)]
    cursor = lead_in
    timing = {}
    vtt_lines = ["WEBVTT", ""]
    gain_regions = [(0.0, lead_in, 0.85)]
    tick_times = []

    for sid, tts_text, cap_text, gap, bg_voice, bg_pause, is_tick in SAMPLE_SEGMENTS:
        wav = np.asarray(
            tts.infer(text=tts_text, ref_audio=str(args.ref), denoise=not args.no_denoise),
            dtype=np.float32,
        ).squeeze()
        fade = min(int(SR * 0.008), len(wav) // 4)
        if fade > 0:
            wav[:fade] *= np.linspace(0, 1, fade, dtype=np.float32)
            wav[-fade:] *= np.linspace(1, 0, fade, dtype=np.float32)

        dur = len(wav) / float(SR)
        start_s, end_s = cursor, cursor + dur
        timing[sid] = {
            "startSec": round(start_s, 3),
            "endSec": round(end_s, 3),
            "pauseAfter": round(gap, 3),
            "bedGain": bg_voice,
            "pauseBedGain": bg_pause,
            "startFrame": int(round(start_s * FPS)),
            "endFrame": int(round(end_s * FPS)),
            "pauseEndFrame": int(round((end_s + gap) * FPS)),
        }
        vtt_lines += [f"{fmt_vtt(start_s)} --> {fmt_vtt(end_s)}", cap_text, ""]
        gain_regions += [(start_s, end_s, bg_voice), (end_s, end_s + gap, bg_pause)]
        chunks += [wav, np.zeros(int(SR * gap), dtype=np.float32)]
        if is_tick:
            tick_times += [end_s + 0.20, end_s + 1.10, end_s + 2.00]
        cursor += dur + gap
        print(f"OK {sid}: {start_s:.2f}s -> {end_s:.2f}s (dur {dur:.2f}s)")

    voice = np.concatenate(chunks)
    n = len(voice)
    total_sec = n / float(SR)

    # Smooth dynamic ducking envelope
    gain_env = np.ones(n, dtype=np.float32)
    for t0, t1, g in gain_regions:
        gain_env[max(0, int(t0 * SR)):min(n, int(t1 * SR))] = g
    ds = 240
    small_len = (n + ds - 1) // ds
    small = np.interp(np.arange(small_len) * ds, np.arange(n), gain_env)
    k = max(3, int(0.35 * SR) // ds)
    small_s = np.convolve(np.pad(small, (k // 2, k - 1 - k // 2), mode="edge"), np.ones(k) / k, mode="valid")
    gain_env = np.interp(np.arange(n), np.arange(small_len) * ds, small_s).astype(np.float32)

    bed = np.zeros((n, 2), dtype=np.float32)
    eighth = (60.0 / 92.0) / 2.0
    notes = [293.66, 349.23, 440.00, 523.25]
    arp = [0, 1, 2, 3, 2, 1, 3, 1]
    for step in range(int(total_sec / eighth) + 1):
        i0 = int(round(step * eighth * SR))
        if i0 >= n:
            break
        pos = step % 8
        if pos in (0, 3, 6):
            lb = min(int(0.32 * SR), n - i0)
            lt = np.arange(lb, dtype=np.float32) / SR
            env = np.minimum(lt / 0.015, 1.0) * np.exp(-lt * 7.5)
            b = (0.78 * np.sin(2 * np.pi * 73.42 * lt) + 0.22 * np.sin(2 * np.pi * 146.83 * lt)) * env
            bed[i0:i0 + lb, :] += (b * 0.020)[:, None]
        if pos in (0, 2, 4, 5, 7):
            lp = min(int(0.45 * SR), n - i0)
            lt = np.arange(lp, dtype=np.float32) / SR
            env = np.minimum(lt / 0.012, 1.0) * np.exp(-lt * 6.0)
            p = np.sin(2 * np.pi * notes[arp[pos]] * lt) * env
            bed[i0:i0 + lp, :] += (p * 0.010)[:, None]

    buf = bed * gain_env[:, None]
    buf += (voice * 0.88)[:, None]
    for i, tt in enumerate(tick_times):
        add_woody_tick(buf, tt, SR, freq=460.0 if i == 2 else 390.0, amp=0.055)

    pre_wav = args.out.with_suffix(".pre.wav")
    pcm = (np.clip(buf, -1.0, 1.0) * 32767.0).astype(np.int16)
    with wave.open(str(pre_wav), "wb") as wf:
        wf.setnchannels(2)
        wf.setsampwidth(2)
        wf.setframerate(SR)
        wf.writeframes(pcm.tobytes())

    mp3_out = args.out.with_suffix(".mp3")
    subprocess.run(
        ["ffmpeg", "-hide_banner", "-loglevel", "error", "-y", "-i", str(pre_wav),
         "-af", "loudnorm=I=-16:TP=-1.5:LRA=11", "-ar", str(SR), "-ac", "2",
         "-c:a", "libmp3lame", "-b:a", "192k", str(mp3_out)],
        check=True,
    )
    pre_wav.unlink(missing_ok=True)

    vtt_out = args.out.with_suffix(".vtt")
    vtt_out.write_text("\n".join(vtt_lines), encoding="utf-8")

    tl_out = args.out.parent / f"{args.out.stem}-timeline.json"
    tl_out.write_text(json.dumps({
        "fps": FPS, "width": 1920, "height": 1080,
        "totalSec": round(total_sec, 3), "totalFrames": int(round(total_sec * FPS)),
        "segments": timing,
    }, ensure_ascii=False, indent=2), encoding="utf-8")
    print(f"DONE -> {mp3_out} ({total_sec:.2f}s)")


if __name__ == "__main__":
    main()
