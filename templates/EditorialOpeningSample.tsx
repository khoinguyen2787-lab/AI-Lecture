import React from 'react';
import { AbsoluteFill, staticFile } from 'remotion';

const C = {
  bgTop: '#080D11',
  bgBottom: '#101820',
  cardBg: 'rgba(255, 255, 255, 0.03)',
  border: 'rgba(110, 168, 255, 0.38)',
  line: 'rgba(255, 255, 255, 0.24)',
  white: '#FFFFFF',
  blue: '#6EA8FF',
  green: '#3DD67C',
  muted: '#A3AEBE',
};

const FONT_SERIF = "'LoraLocal', 'Times New Roman', serif";
const FONT_SANS = "'BeVietnamProLocal', 'Segoe UI', system-ui, sans-serif";

const StackLineArt: React.FC = () => (
  <svg width="260" height="170" viewBox="0 0 260 170" fill="none">
    {/* Push arrow in (left) */}
    <path d="M72 22 H102 V50" stroke={C.blue} strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M93 41 L102 52 L111 41" stroke={C.blue} strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
    {/* Pop arrow out (right) */}
    <path d="M158 50 V22 H190" stroke={C.green} strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M181 13 L192 22 L181 31" stroke={C.green} strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
    {/* Open-top stack tube */}
    <path d="M84 58 V142 Q84 150 92 150 H168 Q176 150 176 142 V58" stroke={C.white} strokeWidth="3.2" strokeLinecap="round" />
    {/* Stacked plates */}
    <line x1="88" y1="84" x2="172" y2="84" stroke="rgba(255,255,255,0.45)" strokeWidth="2.4" />
    <line x1="88" y1="106" x2="172" y2="106" stroke="rgba(255,255,255,0.60)" strokeWidth="2.4" />
    <line x1="88" y1="128" x2="172" y2="128" stroke="rgba(255,255,255,0.75)" strokeWidth="2.4" />
  </svg>
);

const QueueLineArt: React.FC = () => (
  <svg width="260" height="170" viewBox="0 0 260 170" fill="none">
    {/* Enqueue arrow in (left) */}
    <path d="M16 86 H56" stroke={C.blue} strokeWidth="3.2" strokeLinecap="round" />
    <path d="M46 77 L57 86 L46 95" stroke={C.blue} strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
    {/* Dequeue arrow out (right) */}
    <path d="M204 86 H244" stroke={C.green} strokeWidth="3.2" strokeLinecap="round" />
    <path d="M234 77 L245 86 L234 95" stroke={C.green} strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
    {/* Open-both-ends horizontal lane */}
    <line x1="66" y1="54" x2="194" y2="54" stroke={C.white} strokeWidth="3.2" strokeLinecap="round" />
    <line x1="66" y1="118" x2="194" y2="118" stroke={C.white} strokeWidth="3.2" strokeLinecap="round" />
    {/* Slots */}
    <line x1="92" y1="58" x2="92" y2="114" stroke="rgba(255,255,255,0.45)" strokeWidth="2.4" />
    <line x1="118" y1="58" x2="118" y2="114" stroke="rgba(255,255,255,0.58)" strokeWidth="2.4" />
    <line x1="144" y1="58" x2="144" y2="114" stroke="rgba(255,255,255,0.70)" strokeWidth="2.4" />
    <line x1="170" y1="58" x2="170" y2="114" stroke="rgba(255,255,255,0.82)" strokeWidth="2.4" />
  </svg>
);

export const EditorialOpeningSample: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(circle at 50% 42%, #111A22 0%, ${C.bgTop} 58%, ${C.bgBottom} 100%)`,
        justifyContent: 'center',
        alignItems: 'center',
      }}
    >
      <style>{`
        @font-face { font-family: 'LoraLocal'; src: url('${staticFile('fonts/Lora-Variable.ttf')}') format('truetype'); font-weight: 400 700; }
        @font-face { font-family: 'BeVietnamProLocal'; src: url('${staticFile('fonts/BeVietnamPro-Bold.ttf')}') format('truetype'); font-weight: 700; }
        @font-face { font-family: 'BeVietnamProLocal'; src: url('${staticFile('fonts/BeVietnamPro-Medium.ttf')}') format('truetype'); font-weight: 500; }
      `}</style>

      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        {/* Serif Editorial Chapter Eyebrow */}
        <div
          style={{
            fontFamily: FONT_SERIF,
            fontSize: 64,
            fontWeight: 500,
            color: C.white,
            letterSpacing: '0.02em',
            lineHeight: 1.2,
            whiteSpace: 'nowrap',
          }}
        >
          CHƯƠNG 6: CẤU TRÚC DỮ LIỆU
        </div>

        {/* Bold Sans-Serif Core Title */}
        <div
          style={{
            fontFamily: FONT_SANS,
            fontSize: 78,
            fontWeight: 700,
            color: C.white,
            letterSpacing: '0.015em',
            marginTop: 12,
            whiteSpace: 'nowrap',
          }}
        >
          STACKS &amp; QUEUES
        </div>

        {/* Crisp Thin Horizon Rule */}
        <div
          style={{
            width: 1120,
            height: 2,
            backgroundColor: C.line,
            marginTop: 44,
            marginBottom: 52,
          }}
        />

        {/* Two Minimalist Line-Art Concept Cards (Zero heavy neon glow!) */}
        <div style={{ display: 'flex', gap: 48, alignItems: 'center' }}>
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              padding: '28px 46px 24px',
              borderRadius: 14,
              backgroundColor: C.cardBg,
              border: `1.5px solid ${C.border}`,
              gap: 8,
            }}
          >
            <StackLineArt />
            <span style={{ fontFamily: FONT_SANS, fontSize: 22, fontWeight: 500, color: C.muted, letterSpacing: '0.14em' }}>
              LIFO · VÀO SAU RA TRƯỚC
            </span>
          </div>

          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              padding: '28px 46px 24px',
              borderRadius: 14,
              backgroundColor: C.cardBg,
              border: `1.5px solid ${C.border}`,
              gap: 8,
            }}
          >
            <QueueLineArt />
            <span style={{ fontFamily: FONT_SANS, fontSize: 22, fontWeight: 500, color: C.muted, letterSpacing: '0.14em' }}>
              FIFO · VÀO TRƯỚC RA TRƯỚC
            </span>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
