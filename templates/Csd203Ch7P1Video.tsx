import React from 'react';
import { AbsoluteFill, Easing, interpolate, staticFile, useCurrentFrame } from 'remotion';
import timeline from './data/csd203-ch7-p1-timeline.json';

// v3.2 Editorial Deep Slate Palette (zero neon glow, high-contrast H.264 yuv420p)
const C = {
  bgCenter: '#111A22',
  bgMid: '#080D11',
  bgEdge: '#101820',
  surface: '#111821',
  surfaceElev: '#18222F',
  border: 'rgba(255, 255, 255, 0.24)',
  borderStrong: 'rgba(255, 255, 255, 0.45)',
  line: 'rgba(255, 255, 255, 0.28)',
  white: '#FFFFFF',
  muted: '#B0BCCB',
  blue: '#6EA8FF',
  blueBg: 'rgba(110, 168, 255, 0.14)',
  green: '#3DD67C',
  greenBg: 'rgba(61, 214, 124, 0.14)',
  red: '#FF5C6C',
  redBg: 'rgba(255, 92, 108, 0.14)',
  yellow: '#FFD43B',
  yellowBg: 'rgba(255, 212, 59, 0.14)',
};

const FONT_SERIF = "'LoraLocal', 'Times New Roman', serif";
const FONT_SANS = "'BeVietnamProLocal', 'Segoe UI', system-ui, sans-serif";
const FONT_CODE = "'Cascadia Code', 'Consolas', 'Courier New', monospace";

const cl = (val: number, inRange: [number, number], outRange: [number, number]) =>
  interpolate(val, inRange, outRange, {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

const clInOut = (val: number, inRange: [number, number], outRange: [number, number]) =>
  interpolate(val, inRange, outRange, {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.inOut(Easing.cubic),
  });

const winOp = (f: number, start: number, end: number, fadeIn = 22, fadeOut = 20) => {
  if (f < start || f > end) return 0;
  return Math.min(cl(f, [start, start + fadeIn], [0, 1]), cl(f, [end - fadeOut, end], [1, 0]));
};

// Eyebrow always >= 26px, Bold 700, 0.16em tracking, pure #FFFFFF (zero yuv420p blur)
const SectionHeader: React.FC<{ eyebrow: string; title: string }> = ({ eyebrow, title }) => (
  <div style={{ position: 'absolute', top: 54, left: 0, right: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12 }}>
    <div style={{ fontFamily: FONT_SANS, fontSize: 26, fontWeight: 700, letterSpacing: '0.16em', color: C.white, textTransform: 'uppercase', whiteSpace: 'nowrap' }}>
      {eyebrow}
    </div>
    <div style={{ fontFamily: FONT_SANS, fontSize: 48, fontWeight: 700, color: C.white, whiteSpace: 'nowrap' }}>
      {title}
    </div>
  </div>
);

const ArrayLineArt: React.FC = () => (
  <svg width="260" height="128" viewBox="0 0 260 128" fill="none">
    {[0, 1, 2, 3].map((i) => (
      <rect key={i} x={24 + i * 54} y="30" width="48" height="52" rx="6" stroke={C.white} strokeWidth="2.8" />
    ))}
    <path d="M24 18 H234" stroke={C.blue} strokeWidth="2.6" strokeDasharray="6 5" />
    <text x="130" y="114" textAnchor="middle" fill={C.white} fontFamily={FONT_CODE} fontSize="20" fontWeight="700">liền kề nhau</text>
  </svg>
);

const LinkedLineArt: React.FC = () => (
  <svg width="280" height="128" viewBox="0 0 280 128" fill="none">
    <rect x="14" y="28" width="58" height="50" rx="8" stroke={C.blue} strokeWidth="2.8" />
    <rect x="110" y="14" width="58" height="50" rx="8" stroke={C.white} strokeWidth="2.8" />
    <rect x="206" y="34" width="58" height="50" rx="8" stroke={C.green} strokeWidth="2.8" />
    <path d="M72 53 Q92 53 108 39" stroke={C.white} strokeWidth="2.8" strokeLinecap="round" />
    <path d="M100 37 L110 38 L106 48" stroke={C.white} strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M168 39 Q188 39 204 59" stroke={C.white} strokeWidth="2.8" strokeLinecap="round" />
    <path d="M196 57 L206 60 L204 50" stroke={C.white} strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
    <text x="140" y="114" textAnchor="middle" fill={C.white} fontFamily={FONT_CODE} fontSize="20" fontWeight="700">móc nối bằng next</text>
  </svg>
);

const NodeBox: React.FC<{
  label: string;
  accent?: string;
  bg?: string;
  width?: number;
  height?: number;
  fontSize?: number;
  topTag?: string;
  topTagColor?: string;
  bottomTag?: string;
  bottomTagColor?: string;
}> = ({
  label,
  accent = C.white,
  bg = C.surfaceElev,
  width = 186,
  height = 98,
  fontSize = 38,
  topTag,
  topTagColor = C.green,
  bottomTag,
  bottomTagColor = C.yellow,
}) => (
  <div style={{ position: 'relative', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
    {topTag && (
      <div style={{ position: 'absolute', top: -54, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2 }}>
        <span style={{ fontFamily: FONT_CODE, fontSize: 26, fontWeight: 700, color: topTagColor, whiteSpace: 'nowrap' }}>{topTag}</span>
        <span style={{ fontFamily: FONT_CODE, fontSize: 22, color: topTagColor, lineHeight: 0.9 }}>↓</span>
      </div>
    )}
    <div style={{ display: 'flex', width, height, borderRadius: 12, border: `3px solid ${accent}`, backgroundColor: bg, overflow: 'hidden' }}>
      <div style={{ flex: 1.35, display: 'flex', justifyContent: 'center', alignItems: 'center', fontFamily: FONT_SANS, fontSize, fontWeight: 700, color: C.white, borderRight: `2px solid ${C.borderStrong}` }}>
        {label}
      </div>
      <div style={{ flex: 0.75, display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
        <div style={{ width: 12, height: 12, borderRadius: '50%', backgroundColor: C.white }} />
      </div>
    </div>
    {bottomTag && (
      <div style={{ position: 'absolute', bottom: -54, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2 }}>
        <span style={{ fontFamily: FONT_CODE, fontSize: 22, color: bottomTagColor, lineHeight: 0.9 }}>↑</span>
        <span style={{ fontFamily: FONT_CODE, fontSize: 26, fontWeight: 700, color: bottomTagColor, whiteSpace: 'nowrap' }}>{bottomTag}</span>
      </div>
    )}
  </div>
);

const RightArrow: React.FC<{ width?: number; color?: string; label?: string }> = ({ width = 76, color = C.white, label }) => (
  <div style={{ position: 'relative', display: 'flex', alignItems: 'center', width }}>
    {label && (
      <span style={{ position: 'absolute', top: -28, left: 0, right: 0, textAlign: 'center', fontFamily: FONT_CODE, fontSize: 20, fontWeight: 700, color, whiteSpace: 'nowrap' }}>
        {label}
      </span>
    )}
    <svg width={width} height="26" viewBox={`0 0 ${width} 26`} fill="none">
      <line x1="0" y1="13" x2={width - 8} y2="13" stroke={color} strokeWidth="3.2" />
      <path d={`M${width - 16} 5 L${width - 4} 13 L${width - 16} 21`} stroke={color} strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  </div>
);

export const Csd203Ch7P1Video: React.FC = () => {
  const frame = useCurrentFrame();
  const s = timeline.segments;
  const total = timeline.totalFrames;

  // =========================================================================
  // OPENING: Unified Teacher-Style Opening (T01 Minimalist, T02-T03 Progressive)
  // =========================================================================
  const openOp = winOp(frame, 0, s.T03.pauseEndFrame, 12, 24);
  const t2Start = s.T02.startFrame;
  const t3Start = s.T03.startFrame;
  const dock = clInOut(frame, [t2Start - 10, t2Start + 36], [0, 1]);
  const titleY = interpolate(dock, [0, 1], [0, -290]);
  // Native fontSize interpolation ONLY — ZERO CSS scale() downscaling!
  const chapterSize = interpolate(dock, [0, 1], [62, 40]);
  const mainTitleSize = interpolate(dock, [0, 1], [76, 52]);
  const ruleW = interpolate(dock, [0, 1], [cl(frame, [16, 62], [0, 1080]), 520]);

  const b2Op = cl(frame, [t2Start + 18, t2Start + 46], [0, 1]) * cl(frame, [t3Start - 24, t3Start], [1, 0]);
  const b3Op = cl(frame, [t3Start + 6, t3Start + 36], [0, 1]);
  const focusStep1 = clInOut(frame, [t3Start + 115, t3Start + 175], [0, 1]);

  // =========================================================================
  // IDEA 1: Feynman Cinema Seats vs Train Cars + Punchline + Macro Node + Chain
  // =========================================================================
  const y1PainOp = winOp(frame, s.Y1_PAIN.startFrame, s.Y1_PAIN.pauseEndFrame, 24, 22);
  const y1PainL = Math.max(0, frame - s.Y1_PAIN.startFrame);
  const shiftProg = clInOut(y1PainL, [360, 480], [0, 1]);
  const newSeatOp = cl(y1PainL, [430, 470], [0, 1]);

  const y1TrainOp = winOp(frame, s.Y1_TRAIN.startFrame, s.Y1_TRAIN.pauseEndFrame, 22, 22);
  const y1PunchOp = winOp(frame, s.Y1_PUNCH.startFrame, s.Y1_PUNCH.pauseEndFrame, 14, 18);
  const y1MacroOp = winOp(frame, s.Y1_MACRO.startFrame, s.Y1_MACRO.pauseEndFrame, 22, 20);
  const y1ChainOp = winOp(frame, s.Y1_CHAIN.startFrame, s.Y1_CHAIN.pauseEndFrame, 22, 24);

  // =========================================================================
  // IDEA 2: Section Card -> add_first (1-2) -> Red Trap -> remove_first -> add_last
  // =========================================================================
  const y2OpenOp = winOp(frame, s.Y2_OPEN.startFrame, s.Y2_OPEN.pauseEndFrame, 20, 22);
  const y2Add1Op = winOp(frame, s.Y2_ADDFIRST_1.startFrame, s.Y2_ADDFIRST_2.pauseEndFrame, 22, 20);
  const step2Active = frame >= s.Y2_ADDFIRST_2.startFrame + 30;
  const linkXProg = cl(frame, [s.Y2_ADDFIRST_1.startFrame + 160, s.Y2_ADDFIRST_1.startFrame + 240], [0, 1]);

  const y2TrapOp = winOp(frame, s.Y2_TRAP.startFrame, s.Y2_TRAP.pauseEndFrame, 20, 22);
  const y2RemOp = winOp(frame, s.Y2_REMFIRST.startFrame, s.Y2_REMFIRST.pauseEndFrame, 22, 20);
  const remL = Math.max(0, frame - s.Y2_REMFIRST.startFrame);
  const remShift = clInOut(remL, [160, 260], [0, 1]);

  const y2AddLastOp = winOp(frame, s.Y2_ADDLAST.startFrame, s.Y2_ADDLAST.pauseEndFrame, 22, 24);
  const addLastL = Math.max(0, frame - s.Y2_ADDLAST.startFrame);
  const addLastDone = addLastL >= 360;

  // =========================================================================
  // IDEA 3: Delete-Tail Trap + 3s Active Recall + Punchline KHÔNG! + O(n) Walk
  // =========================================================================
  const y3SetupOp = winOp(frame, s.Y3_SETUP.startFrame, s.Y3_RECALL_Q.pauseEndFrame, 24, 18);
  const recallPauseStart = s.Y3_RECALL_Q.endFrame;
  const recallPauseEnd = s.Y3_RECALL_Q.pauseEndFrame;
  const inCountdown = frame >= s.Y3_RECALL_Q.startFrame + 220 && frame <= recallPauseEnd + 6;
  const tickProg = cl(frame, [recallPauseStart, recallPauseEnd], [0, 1]);

  const y3NoOp = winOp(frame, s.Y3_RECALL_A.startFrame, s.Y3_RECALL_A.pauseEndFrame, 10, 18);
  const y3WhyOp = winOp(frame, s.Y3_WHY.startFrame, s.Y3_COST.pauseEndFrame, 20, 24);
  const walkActive = frame >= s.Y3_COST.startFrame;
  const walkIdx = walkActive ? Math.min(2, Math.floor(cl(frame, [s.Y3_COST.startFrame + 60, s.Y3_COST.startFrame + 320], [0, 2.99]))) : -1;

  // =========================================================================
  // IDEA 4: Python LinkedStack, LinkedQueue & Clean Summary Table
  // =========================================================================
  const y4OpenOp = winOp(frame, s.Y4_OPEN.startFrame, s.Y4_OPEN.pauseEndFrame, 20, 20);
  const y4StackOp = winOp(frame, s.Y4_STACK.startFrame, s.Y4_STACK.pauseEndFrame, 22, 20);
  const y4QueueOp = winOp(frame, s.Y4_QUEUE.startFrame, s.Y4_QUEUE.pauseEndFrame, 22, 20);
  const y4SumOp = winOp(frame, s.Y4_SUM.startFrame, total, 24, 34);

  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(circle at 50% 42%, ${C.bgCenter} 0%, ${C.bgMid} 58%, ${C.bgEdge} 100%)`,
      }}
    >
      <style>{`
        @font-face { font-family: 'LoraLocal'; src: url('${staticFile('fonts/Lora-Variable.ttf')}') format('truetype'); font-weight: 400 700; }
        @font-face { font-family: 'BeVietnamProLocal'; src: url('${staticFile('fonts/BeVietnamPro-Regular.ttf')}') format('truetype'); font-weight: 400; }
        @font-face { font-family: 'BeVietnamProLocal'; src: url('${staticFile('fonts/BeVietnamPro-Medium.ttf')}') format('truetype'); font-weight: 500; }
        @font-face { font-family: 'BeVietnamProLocal'; src: url('${staticFile('fonts/BeVietnamPro-SemiBold.ttf')}') format('truetype'); font-weight: 600; }
        @font-face { font-family: 'BeVietnamProLocal'; src: url('${staticFile('fonts/BeVietnamPro-Bold.ttf')}') format('truetype'); font-weight: 700; }
      `}</style>

      {/* ============================================================
          OPENING: T01 Minimalist (Chapter + Main Title + Rule ONLY)
         ============================================================ */}
      {openOp > 0 && (
        <AbsoluteFill style={{ opacity: openOp }}>
          <AbsoluteFill style={{ justifyContent: 'center', alignItems: 'center' }}>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', transform: `translateY(${titleY}px)` }}>
              <div style={{ fontFamily: FONT_SERIF, fontSize: chapterSize, fontWeight: 500, color: C.white, letterSpacing: '0.02em', lineHeight: 1.2, whiteSpace: 'nowrap', opacity: cl(frame, [8, 36], [0, 1]) }}>
                CHƯƠNG 7: DANH SÁCH LIÊN KẾT
              </div>
              <div style={{ fontFamily: FONT_SANS, fontSize: mainTitleSize, fontWeight: 700, color: C.white, letterSpacing: '0.015em', marginTop: 14, whiteSpace: 'nowrap', opacity: cl(frame, [26, 56], [0, 1]) }}>
                SINGLY LINKED LIST
              </div>
              <div style={{ width: ruleW, height: 2, backgroundColor: C.line, marginTop: 36, opacity: cl(frame, [16, 40], [0, 1]) }} />
            </div>
          </AbsoluteFill>

          {/* T02: Progressive conceptual cards (zero glow) */}
          {b2Op > 0 && (
            <AbsoluteFill style={{ justifyContent: 'center', alignItems: 'center', paddingTop: 120, opacity: b2Op }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 54 }}>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12, padding: '28px 46px', borderRadius: 14, backgroundColor: C.surface, border: `2px solid ${C.border}` }}>
                  <ArrayLineArt />
                  <span style={{ fontFamily: FONT_SANS, fontSize: 28, fontWeight: 700, color: C.white, whiteSpace: 'nowrap' }}>Mảng (Array)</span>
                </div>
                <RightArrow width={80} color={C.blue} />
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12, padding: '28px 46px', borderRadius: 14, backgroundColor: C.surface, border: `2px solid ${C.blue}` }}>
                  <LinkedLineArt />
                  <span style={{ fontFamily: FONT_SANS, fontSize: 28, fontWeight: 700, color: C.white, whiteSpace: 'nowrap' }}>Linked List</span>
                </div>
              </div>
            </AbsoluteFill>
          )}

          {/* T03: 4-step lesson roadmap */}
          {b3Op > 0 && (
            <AbsoluteFill style={{ justifyContent: 'center', alignItems: 'center', paddingTop: 120, opacity: b3Op }}>
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 40 }}>
                <div style={{ fontFamily: FONT_SANS, fontSize: 26, fontWeight: 700, letterSpacing: '0.16em', color: C.white, whiteSpace: 'nowrap' }}>
                  LỘ TRÌNH BÀI HỌC
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
                  {[
                    { num: '01', label: 'Node & Head' },
                    { num: '02', label: 'Thêm & Xóa' },
                    { num: '03', label: 'Bẫy xóa Tail' },
                    { num: '04', label: 'Stack & Queue' },
                  ].map((st, idx) => {
                    const isFirst = idx === 0;
                    const active = isFirst ? focusStep1 : 0;
                    const dim = isFirst ? 1 : interpolate(focusStep1, [0, 1], [1, 0.45]);
                    return (
                      <React.Fragment key={st.num}>
                        <div style={{ position: 'relative', display: 'flex', flexDirection: 'column', gap: 10, padding: '26px 34px', minWidth: 278, borderRadius: 14, backgroundColor: active > 0.3 ? C.blueBg : C.surface, border: `2px solid ${active > 0.3 ? C.blue : C.border}`, opacity: dim }}>
                          <div style={{ position: 'absolute', top: 0, left: 22, right: 22, height: 3.5, borderRadius: 2, backgroundColor: C.blue, opacity: active }} />
                          <span style={{ fontFamily: FONT_CODE, fontSize: 24, fontWeight: 700, color: active > 0.3 ? C.blue : C.white }}>{st.num}</span>
                          <span style={{ fontFamily: FONT_SANS, fontSize: 31, fontWeight: 700, color: C.white, whiteSpace: 'nowrap' }}>{st.label}</span>
                        </div>
                        {idx < 3 && <div style={{ width: 24, height: 2, backgroundColor: C.borderStrong, opacity: interpolate(focusStep1, [0, 1], [0.85, 0.4]) }} />}
                      </React.Fragment>
                    );
                  })}
                </div>
              </div>
            </AbsoluteFill>
          )}
        </AbsoluteFill>
      )}

      {/* ============================================================
          IDEA 1A: Feynman — Cinema Seats (Array Shift Pain)
         ============================================================ */}
      {y1PainOp > 0 && (
        <AbsoluteFill style={{ opacity: y1PainOp }}>
          <SectionHeader eyebrow="PHẦN 1 · MẢNG BỊ KẸT Ở ĐÂU?" title="Dãy ghế rạp phim liền nhau" />
          <AbsoluteFill style={{ justifyContent: 'center', alignItems: 'center', paddingTop: 110 }}>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 54 }}>
              <div style={{ position: 'relative', display: 'flex', alignItems: 'center', gap: 22, width: 778, justifyContent: 'center', transform: `translateX(${-80 * shiftProg}px)` }}>
                {/* New guest trying to sit at index 0 */}
                <div style={{ position: 'absolute', left: 0, top: interpolate(newSeatOp, [0, 1], [-120, 0]), opacity: newSeatOp, width: 138, height: 118, borderRadius: 14, backgroundColor: C.greenBg, border: `3px solid ${C.green}`, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', gap: 6 }}>
                  <span style={{ fontFamily: FONT_SANS, fontSize: 40, fontWeight: 700, color: C.white }}>Mới</span>
                  <span style={{ fontFamily: FONT_CODE, fontSize: 22, color: C.green }}>vào đầu</span>
                </div>

                {['A', 'B', 'C', 'D', 'E'].map((p, i) => (
                  <div key={p} style={{ transform: `translateX(${shiftProg * 160}px)`, width: 138, height: 118, borderRadius: 14, backgroundColor: shiftProg > 0.2 ? C.redBg : C.surfaceElev, border: `3px solid ${shiftProg > 0.2 ? C.red : C.white}`, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', gap: 6 }}>
                    <span style={{ fontFamily: FONT_SANS, fontSize: 42, fontWeight: 700, color: C.white }}>{p}</span>
                    <span style={{ fontFamily: FONT_CODE, fontSize: 22, color: C.muted }}>ghế {i}</span>
                  </div>
                ))}
              </div>

              <div style={{ fontFamily: FONT_SANS, fontSize: 38, fontWeight: 700, color: shiftProg > 0.2 ? C.red : C.white, whiteSpace: 'nowrap' }}>
                {shiftProg > 0.2 ? '→ Phải đẩy cả 5 người dịch sang phải! (1 triệu người?)' : '5 ghế liên tiếp: 0, 1, 2, 3, 4'}
              </div>
            </div>
          </AbsoluteFill>
        </AbsoluteFill>
      )}

      {/* ============================================================
          IDEA 1B: Feynman — Scattered Train Cars in Memory
         ============================================================ */}
      {y1TrainOp > 0 && (
        <AbsoluteFill style={{ opacity: y1TrainOp }}>
          <SectionHeader eyebrow="PHẦN 1 · CÁCH NGHĨ KHÁC" title="Đoàn tàu nối toa trong bộ nhớ" />
          <AbsoluteFill style={{ justifyContent: 'center', alignItems: 'center', paddingTop: 90 }}>
            <svg width="1360" height="440" viewBox="0 0 1360 440">
              {/* Memory scatter boxes */}
              <g transform="translate(80, 190)">
                <rect width="230" height="110" rx="14" fill={C.blueBg} stroke={C.blue} strokeWidth="3.5" />
                <line x1="150" y1="0" x2="150" y2="110" stroke={C.borderStrong} strokeWidth="2.5" />
                <text x="75" y="68" textAnchor="middle" fill={C.white} fontFamily={FONT_SANS} fontSize="42" fontWeight="700">A</text>
                <circle cx="190" cy="55" r="8" fill={C.white} />
                <text x="115" y="-18" textAnchor="middle" fill={C.muted} fontFamily={FONT_CODE} fontSize="22">ô nhớ 0x12</text>
              </g>
              <g transform="translate(550, 70)">
                <rect width="230" height="110" rx="14" fill={C.surfaceElev} stroke={C.white} strokeWidth="3.5" />
                <line x1="150" y1="0" x2="150" y2="110" stroke={C.borderStrong} strokeWidth="2.5" />
                <text x="75" y="68" textAnchor="middle" fill={C.white} fontFamily={FONT_SANS} fontSize="42" fontWeight="700">B</text>
                <circle cx="190" cy="55" r="8" fill={C.white} />
                <text x="115" y="-18" textAnchor="middle" fill={C.muted} fontFamily={FONT_CODE} fontSize="22">ô nhớ 0x7A</text>
              </g>
              <g transform="translate(1020, 230)">
                <rect width="230" height="110" rx="14" fill={C.greenBg} stroke={C.green} strokeWidth="3.5" />
                <line x1="150" y1="0" x2="150" y2="110" stroke={C.borderStrong} strokeWidth="2.5" />
                <text x="75" y="68" textAnchor="middle" fill={C.white} fontFamily={FONT_SANS} fontSize="42" fontWeight="700">C</text>
                <text x="190" y="63" textAnchor="middle" fill={C.yellow} fontFamily={FONT_CODE} fontSize="22" fontWeight="700">None</text>
                <text x="115" y="-18" textAnchor="middle" fill={C.muted} fontFamily={FONT_CODE} fontSize="22">ô nhớ 0x3F</text>
              </g>

              {/* Connecting ropes */}
              <path d="M270 245 C390 245, 420 125, 542 125" fill="none" stroke={C.blue} strokeWidth="4" strokeLinecap="round" />
              <path d="M528 114 L546 125 L528 136" fill="none" stroke={C.blue} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
              <text x="415" y="160" textAnchor="middle" fill={C.white} fontFamily={FONT_CODE} fontSize="24" fontWeight="700">next</text>

              <path d="M740 125 C860 125, 890 285, 1012 285" fill="none" stroke={C.green} strokeWidth="4" strokeLinecap="round" />
              <path d="M998 274 L1016 285 L998 296" fill="none" stroke={C.green} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
              <text x="895" y="185" textAnchor="middle" fill={C.white} fontFamily={FONT_CODE} fontSize="24" fontWeight="700">next</text>
            </svg>
          </AbsoluteFill>
        </AbsoluteFill>
      )}

      {/* ============================================================
          IDEA 1C: EMPTY BREATHING PUNCHLINE FRAME
         ============================================================ */}
      {y1PunchOp > 0 && (
        <AbsoluteFill style={{ opacity: y1PunchOp, justifyContent: 'center', alignItems: 'center' }}>
          <div style={{ fontFamily: FONT_SANS, fontSize: 78, fontWeight: 700, color: C.white, letterSpacing: '-0.01em', whiteSpace: 'nowrap' }}>
            Không cần nằm cạnh nhau.
          </div>
        </AbsoluteFill>
      )}

      {/* ============================================================
          IDEA 1D: MACRO CLOSE-UP OF A SINGLE NODE
         ============================================================ */}
      {y1MacroOp > 0 && (
        <AbsoluteFill style={{ opacity: y1MacroOp }}>
          <SectionHeader eyebrow="PHẦN 1 · CẤU TẠO MỘT NODE" title="Mỗi toa giữ đúng 2 thứ" />
          <AbsoluteFill style={{ justifyContent: 'center', alignItems: 'center', paddingTop: 100 }}>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 46 }}>
              <div style={{ display: 'flex', width: 760, height: 220, borderRadius: 20, border: `4px solid ${C.white}`, backgroundColor: C.surfaceElev, overflow: 'hidden' }}>
                <div style={{ flex: 1.3, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', gap: 10, borderRight: `3px solid ${C.borderStrong}` }}>
                  <span style={{ fontFamily: FONT_CODE, fontSize: 48, fontWeight: 700, color: C.blue }}>element</span>
                  <span style={{ fontFamily: FONT_SANS, fontSize: 28, color: C.white }}>hàng hóa / giá trị</span>
                </div>
                <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', gap: 10 }}>
                  <span style={{ fontFamily: FONT_CODE, fontSize: 48, fontWeight: 700, color: C.green }}>next</span>
                  <span style={{ fontFamily: FONT_SANS, fontSize: 28, color: C.white }}>dây móc toa sau</span>
                </div>
              </div>
              <div style={{ fontFamily: FONT_CODE, fontSize: 32, fontWeight: 700, color: C.yellow }}>
                head → trỏ tới Node đầu tiên
              </div>
            </div>
          </AbsoluteFill>
        </AbsoluteFill>
      )}

      {/* ============================================================
          IDEA 1E: WIDE FULL CHAIN + Java/Python Slide Note
         ============================================================ */}
      {y1ChainOp > 0 && (
        <AbsoluteFill style={{ opacity: y1ChainOp }}>
          <SectionHeader eyebrow="PHẦN 1 · CHUỖI HOÀN CHỈNH" title="Singly Linked List" />
          <AbsoluteFill style={{ justifyContent: 'center', alignItems: 'center', paddingTop: 100 }}>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 80 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
                <NodeBox label="A" accent={C.blue} bg={C.blueBg} topTag="head" topTagColor={C.yellow} />
                <RightArrow width={72} label="next" />
                <NodeBox label="B" />
                <RightArrow width={72} label="next" />
                <NodeBox label="C" />
                <RightArrow width={72} label="next" />
                <div style={{ padding: '24px 32px', borderRadius: 12, border: `2.5px dashed ${C.borderStrong}`, fontFamily: FONT_CODE, fontSize: 34, fontWeight: 700, color: C.white }}>
                  None
                </div>
              </div>
              <div style={{ fontFamily: FONT_SANS, fontSize: 28, fontWeight: 500, color: C.muted, whiteSpace: 'nowrap' }}>
                Lưu ý: Slide 3 giáo trình dùng ví dụ Java · CSD203 triển khai bằng Python
              </div>
            </div>
          </AbsoluteFill>
        </AbsoluteFill>
      )}

      {/* ============================================================
          IDEA 2A: Section Transition Card
         ============================================================ */}
      {y2OpenOp > 0 && (
        <AbsoluteFill style={{ opacity: y2OpenOp, justifyContent: 'center', alignItems: 'center', gap: 18 }}>
          <div style={{ fontFamily: FONT_SERIF, fontSize: 42, fontWeight: 500, color: C.white, letterSpacing: '0.06em' }}>PHẦN 2</div>
          <div style={{ fontFamily: FONT_SANS, fontSize: 68, fontWeight: 700, color: C.white }}>Thêm &amp; Xóa từng bước</div>
        </AbsoluteFill>
      )}

      {/* ============================================================
          IDEA 2B: add_first(X) — Step 1 Link X.next, Step 2 Move head
         ============================================================ */}
      {y2Add1Op > 0 && (
        <AbsoluteFill style={{ opacity: y2Add1Op }}>
          <SectionHeader eyebrow="PHẦN 2 · ADD_FIRST(X)" title={step2Active ? 'Bước 2: Dời biển head sang X' : 'Bước 1: Móc X.next vào head cũ'} />
          <AbsoluteFill style={{ justifyContent: 'center', alignItems: 'center', paddingTop: 110 }}>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 90 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
                <NodeBox label="X" accent={C.green} bg={C.greenBg} topTag={step2Active ? 'head' : undefined} topTagColor={C.green} />
                <div style={{ opacity: linkXProg }}>
                  <RightArrow width={74} color={C.green} label="X.next" />
                </div>
                <NodeBox label="A" accent={C.blue} bg={C.blueBg} topTag={!step2Active ? 'head' : undefined} topTagColor={C.yellow} />
                <RightArrow width={72} />
                <NodeBox label="B" />
                <RightArrow width={72} />
                <div style={{ padding: '24px 28px', borderRadius: 12, border: `2.5px dashed ${C.borderStrong}`, fontFamily: FONT_CODE, fontSize: 32, fontWeight: 700, color: C.white }}>
                  None
                </div>
              </div>
              <div style={{ display: 'flex', gap: 36, fontFamily: FONT_CODE, fontSize: 30, fontWeight: 700 }}>
                <span style={{ color: C.green }}>1. X.next = head</span>
                <span style={{ color: step2Active ? C.yellow : C.muted }}>2. head = X</span>
              </div>
            </div>
          </AbsoluteFill>
        </AbsoluteFill>
      )}

      {/* ============================================================
          IDEA 2C: RED WARNING TRAP — Moving head before linking X.next
         ============================================================ */}
      {y2TrapOp > 0 && (
        <AbsoluteFill style={{ opacity: y2TrapOp }}>
          <SectionHeader eyebrow="PHẦN 2 · LỖI RẤT DỄ MẮC" title="Nếu dời head trước khi móc dây?" />
          <AbsoluteFill style={{ justifyContent: 'center', alignItems: 'center', paddingTop: 100 }}>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 76 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 28 }}>
                <NodeBox label="X" accent={C.red} bg={C.redBg} topTag="head" topTagColor={C.red} />
                <div style={{ fontFamily: FONT_SANS, fontSize: 56, fontWeight: 700, color: C.red, padding: '0 14px' }}>✗ đứt</div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 16, opacity: 0.42 }}>
                  <NodeBox label="A" />
                  <RightArrow width={58} />
                  <NodeBox label="B" />
                </div>
              </div>
              <div style={{ padding: '20px 44px', borderRadius: 14, backgroundColor: C.redBg, border: `2.5px solid ${C.red}`, fontFamily: FONT_SANS, fontSize: 40, fontWeight: 700, color: C.white, whiteSpace: 'nowrap' }}>
                Móc dây trước, dời biển sau.
              </div>
            </div>
          </AbsoluteFill>
        </AbsoluteFill>
      )}

      {/* ============================================================
          IDEA 2D: remove_first()
         ============================================================ */}
      {y2RemOp > 0 && (
        <AbsoluteFill style={{ opacity: y2RemOp }}>
          <SectionHeader eyebrow="PHẦN 2 · REMOVE_FIRST()" title="Dời head sang head.next — O(1)" />
          <AbsoluteFill style={{ justifyContent: 'center', alignItems: 'center', paddingTop: 110 }}>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 76 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
                <div style={{ opacity: interpolate(remShift, [0, 1], [1, 0.25]), transform: `translateY(${remShift * -34}px)` }}>
                  <NodeBox label="A" accent={C.red} bg={C.redBg} topTag={remShift < 0.4 ? 'head' : undefined} topTagColor={C.yellow} />
                </div>
                <RightArrow width={72} color={remShift > 0.4 ? C.red : C.white} />
                <NodeBox label="B" accent={remShift > 0.4 ? C.green : C.blue} bg={remShift > 0.4 ? C.greenBg : C.blueBg} topTag={remShift >= 0.4 ? 'head' : undefined} topTagColor={C.green} />
                <RightArrow width={72} />
                <NodeBox label="C" />
                <RightArrow width={72} />
                <div style={{ padding: '24px 28px', borderRadius: 12, border: `2.5px dashed ${C.borderStrong}`, fontFamily: FONT_CODE, fontSize: 32, fontWeight: 700, color: C.white }}>
                  None
                </div>
              </div>
              <div style={{ fontFamily: FONT_CODE, fontSize: 34, fontWeight: 700, color: C.green }}>
                head = head.next  ·  Python tự thu hồi A
              </div>
            </div>
          </AbsoluteFill>
        </AbsoluteFill>
      )}

      {/* ============================================================
          IDEA 2E: add_last(D) with tail pointer
         ============================================================ */}
      {y2AddLastOp > 0 && (
        <AbsoluteFill style={{ opacity: y2AddLastOp }}>
          <SectionHeader eyebrow="PHẦN 2 · ADD_LAST(D)" title="Thêm cuối với con trỏ tail — O(1)" />
          <AbsoluteFill style={{ justifyContent: 'center', alignItems: 'center', paddingTop: 110 }}>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 86 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
                <NodeBox label="A" accent={C.blue} bg={C.blueBg} topTag="head" topTagColor={C.yellow} />
                <RightArrow width={68} />
                <NodeBox label="B" />
                <RightArrow width={68} />
                <NodeBox label="C" bottomTag={!addLastDone ? 'tail' : undefined} bottomTagColor={C.yellow} />
                <RightArrow width={68} color={C.green} label="tail.next" />
                <NodeBox label="D" accent={C.green} bg={C.greenBg} bottomTag={addLastDone ? 'tail' : undefined} bottomTagColor={C.green} />
              </div>
              <div style={{ display: 'flex', gap: 40, fontFamily: FONT_CODE, fontSize: 32, fontWeight: 700 }}>
                <span style={{ color: C.blue }}>1. tail.next = D</span>
                <span style={{ color: addLastDone ? C.green : C.muted }}>2. tail = D</span>
              </div>
            </div>
          </AbsoluteFill>
        </AbsoluteFill>
      )}

      {/* ============================================================
          IDEA 3A: Delete-Tail Trap + 3s Active Recall
         ============================================================ */}
      {y3SetupOp > 0 && (
        <AbsoluteFill style={{ opacity: y3SetupOp }}>
          <SectionHeader eyebrow="PHẦN 3 · BẪY XÓA Ở TAIL" title="Xóa toa D có làm trong O(1) được không?" />
          <AbsoluteFill style={{ justifyContent: 'center', alignItems: 'center', paddingTop: 110 }}>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 74 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
                <NodeBox label="A" topTag="head" topTagColor={C.yellow} />
                <RightArrow width={68} />
                <NodeBox label="B" />
                <RightArrow width={68} />
                <NodeBox label="C" accent={C.blue} bg={C.blueBg} />
                <RightArrow width={68} />
                <NodeBox label="D" accent={C.red} bg={C.redBg} bottomTag="tail" bottomTagColor={C.red} />
              </div>

              {inCountdown ? (
                <div style={{ display: 'flex', alignItems: 'center', gap: 22 }}>
                  <svg width="60" height="60" viewBox="0 0 60 60">
                    <circle cx="30" cy="30" r="24" fill="none" stroke="rgba(255,255,255,0.22)" strokeWidth="5" />
                    <circle cx="30" cy="30" r="24" fill="none" stroke={C.yellow} strokeWidth="5" strokeDasharray={150.8} strokeDashoffset={150.8 * tickProg} transform="rotate(-90 30 30)" strokeLinecap="round" />
                  </svg>
                  <span style={{ fontFamily: FONT_SANS, fontSize: 36, fontWeight: 700, color: C.yellow, whiteSpace: 'nowrap' }}>
                    Tự đoán trong 3 giây…
                  </span>
                </div>
              ) : (
                <div style={{ fontFamily: FONT_SANS, fontSize: 34, fontWeight: 600, color: C.white }}>
                  Đã có sẵn biển <span style={{ color: C.red, fontFamily: FONT_CODE }}>tail</span> cắm ngay trên toa D.
                </div>
              )}
            </div>
          </AbsoluteFill>
        </AbsoluteFill>
      )}

      {/* ============================================================
          IDEA 3B: EMPTY PUNCHLINE REVEAL — KHÔNG!
         ============================================================ */}
      {y3NoOp > 0 && (
        <AbsoluteFill style={{ opacity: y3NoOp, justifyContent: 'center', alignItems: 'center' }}>
          <div style={{ fontFamily: FONT_SANS, fontSize: 120, fontWeight: 700, color: C.red, letterSpacing: '0.04em' }}>
            KHÔNG!
          </div>
        </AbsoluteFill>
      )}

      {/* ============================================================
          IDEA 3C: One-way arrows & O(n) Walk from head
         ============================================================ */}
      {y3WhyOp > 0 && (
        <AbsoluteFill style={{ opacity: y3WhyOp }}>
          <SectionHeader eyebrow="PHẦN 3 · VÌ SAO PHẢI MẤT O(n)?" title="Dây móc chỉ đi đúng 1 chiều" />
          <AbsoluteFill style={{ justifyContent: 'center', alignItems: 'center', paddingTop: 110 }}>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 70 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
                {['A', 'B', 'C', 'D'].map((ch, idx) => {
                  const isWalk = idx === walkIdx;
                  const isTarget = idx === 2 && walkActive;
                  return (
                    <React.Fragment key={ch}>
                      <NodeBox
                        label={ch}
                        accent={idx === 3 ? C.red : isWalk || isTarget ? C.yellow : C.white}
                        bg={idx === 3 ? C.redBg : isWalk || isTarget ? C.yellowBg : C.surfaceElev}
                        topTag={idx === 0 ? 'head' : isWalk ? 'dò...' : undefined}
                        topTagColor={C.yellow}
                        bottomTag={idx === 3 ? '← ? mù tịt' : undefined}
                        bottomTagColor={C.red}
                      />
                      {idx < 3 && <RightArrow width={68} color={C.white} />}
                    </React.Fragment>
                  );
                })}
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 40, fontFamily: FONT_SANS, fontSize: 34, fontWeight: 700 }}>
                <span style={{ color: C.red }}>Phải đi bộ từ head → tốn O(n)</span>
                <span style={{ color: C.green }}>→ Bài 7.2: Doubly Linked List</span>
              </div>
            </div>
          </AbsoluteFill>
        </AbsoluteFill>
      )}

      {/* ============================================================
          IDEA 4A: Section Transition Card
         ============================================================ */}
      {y4OpenOp > 0 && (
        <AbsoluteFill style={{ opacity: y4OpenOp, justifyContent: 'center', alignItems: 'center', gap: 18 }}>
          <div style={{ fontFamily: FONT_SERIF, fontSize: 42, fontWeight: 500, color: C.white, letterSpacing: '0.06em' }}>PHẦN 4</div>
          <div style={{ fontFamily: FONT_SANS, fontSize: 68, fontWeight: 700, color: C.white }}>Stack &amp; Queue trong Python</div>
        </AbsoluteFill>
      )}

      {/* ============================================================
          IDEA 4B: LinkedStack (Slide 9 faithful Python code)
         ============================================================ */}
      {y4StackOp > 0 && (
        <AbsoluteFill style={{ opacity: y4StackOp }}>
          <SectionHeader eyebrow="PHẦN 4 · LINKEDSTACK (SLIDE 9)" title="Đặt đỉnh top ngay ở head — O(1)" />
          <AbsoluteFill style={{ justifyContent: 'center', alignItems: 'center', paddingTop: 110 }}>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 38 }}>
              <div style={{ padding: '32px 48px', borderRadius: 16, backgroundColor: C.surface, border: `2px solid ${C.border}`, fontFamily: FONT_CODE, fontSize: 29, lineHeight: 1.7, whiteSpace: 'pre' }}>
                <div style={{ color: C.muted }}>class LinkedStack:</div>
                <div style={{ color: C.white }}>  def push(self, e):</div>
                <div style={{ color: C.blue, fontWeight: 700 }}>    self._head = self._Node(e, self._head)</div>
                <div style={{ color: C.white }}>    self._size += 1</div>
                <div style={{ color: C.white, marginTop: 12 }}>  def pop(self):</div>
                <div style={{ color: C.green, fontWeight: 700 }}>    self._head = self._head._next</div>
                <div style={{ color: C.white }}>    self._size -= 1</div>
              </div>
              <div style={{ fontFamily: FONT_SANS, fontSize: 34, fontWeight: 700, color: C.green }}>
                push() &amp; pop() đều O(1) · không bao giờ đầy mảng
              </div>
            </div>
          </AbsoluteFill>
        </AbsoluteFill>
      )}

      {/* ============================================================
          IDEA 4C: LinkedQueue (Slide 11 faithful Python code)
         ============================================================ */}
      {y4QueueOp > 0 && (
        <AbsoluteFill style={{ opacity: y4QueueOp }}>
          <SectionHeader eyebrow="PHẦN 4 · LINKEDQUEUE (SLIDE 11)" title="front ở head · rear ở tail — O(1)" />
          <AbsoluteFill style={{ justifyContent: 'center', alignItems: 'center', paddingTop: 110 }}>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 38 }}>
              <div style={{ padding: '32px 48px', borderRadius: 16, backgroundColor: C.surface, border: `2px solid ${C.border}`, fontFamily: FONT_CODE, fontSize: 29, lineHeight: 1.7, whiteSpace: 'pre' }}>
                <div style={{ color: C.muted }}>class LinkedQueue:</div>
                <div style={{ color: C.white }}>  def enqueue(self, e):</div>
                <div style={{ color: C.blue, fontWeight: 700 }}>    newest = self._Node(e, None)</div>
                <div style={{ color: C.white }}>    self._tail._next = newest;  self._tail = newest</div>
                <div style={{ color: C.white, marginTop: 12 }}>  def dequeue(self):</div>
                <div style={{ color: C.green, fontWeight: 700 }}>    self._head = self._head._next</div>
                <div style={{ color: C.yellow, fontWeight: 700 }}>    if self.is_empty(): self._tail = None</div>
              </div>
              <div style={{ fontFamily: FONT_SANS, fontSize: 32, fontWeight: 700, color: C.yellow }}>
                Lưu ý: khi xóa phần tử cuối làm rỗng, đặt tail = None
              </div>
            </div>
          </AbsoluteFill>
        </AbsoluteFill>
      )}

      {/* ============================================================
          IDEA 4D: Clean 2-Column Single-Line Summary Table
         ============================================================ */}
      {y4SumOp > 0 && (
        <AbsoluteFill style={{ opacity: y4SumOp }}>
          <SectionHeader eyebrow="TỔNG KẾT BÀI 7.1" title="Array vs Singly Linked List" />
          <AbsoluteFill style={{ justifyContent: 'center', alignItems: 'center', paddingTop: 110 }}>
            <div style={{ display: 'grid', gridTemplateColumns: '340px 480px 520px', gap: '2px 28px', width: 1400 }}>
              <div style={{ padding: '22px 24px', borderBottom: `2.5px solid ${C.borderStrong}` }} />
              <div style={{ padding: '22px 24px', borderBottom: `3px solid ${C.blue}`, fontFamily: FONT_SANS, fontSize: 34, fontWeight: 700, color: C.blue }}>Array</div>
              <div style={{ padding: '22px 24px', borderBottom: `3px solid ${C.green}`, fontFamily: FONT_SANS, fontSize: 34, fontWeight: 700, color: C.green }}>Singly Linked List</div>

              {[
                ['Truy cập chỉ số i', 'Nhanh O(1)', 'Chậm O(n)'],
                ['Thêm / xóa ở đầu', 'Phải dịch O(n)', 'Siêu nhanh O(1)'],
                ['Thêm cuối (có tail)', 'Amortized O(1)', 'Luôn O(1)'],
                ['Xóa ở cuối', 'Nhanh O(1)', 'Phải dò lại O(n)'],
              ].map(([k, v1, v2]) => (
                <React.Fragment key={k}>
                  <div style={{ padding: '26px 24px', borderBottom: `1.5px solid ${C.border}`, fontFamily: FONT_SANS, fontSize: 28, fontWeight: 600, color: C.white, whiteSpace: 'nowrap' }}>{k}</div>
                  <div style={{ padding: '26px 24px', borderBottom: `1.5px solid ${C.border}`, fontFamily: FONT_SANS, fontSize: 29, fontWeight: 700, color: v1.includes('O(n)') ? C.red : C.white, whiteSpace: 'nowrap' }}>{v1}</div>
                  <div style={{ padding: '26px 24px', borderBottom: `1.5px solid ${C.border}`, fontFamily: FONT_SANS, fontSize: 29, fontWeight: 700, color: v2.includes('O(n)') ? C.red : C.green, whiteSpace: 'nowrap' }}>{v2}</div>
                </React.Fragment>
              ))}
            </div>
          </AbsoluteFill>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
