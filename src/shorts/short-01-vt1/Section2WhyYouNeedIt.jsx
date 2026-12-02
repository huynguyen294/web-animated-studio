import React from 'react';
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { AlertTriangle, CheckCircle2, Sparkles, XCircle } from 'lucide-react';
import { BackgroundCanvas } from '../../components/legacy/BackgroundCanvas.jsx';
import { VT1_SECTIONS, VT1_TIMINGS } from './vt1Data.js';
import {
  VT1Captions,
  VT1Header,
  VT1SectionAudio,
  VT1StandaloneBgm,
} from './VT1Context.jsx';

const COMPARISON_ROWS = [
  {
    painTitle: 'Buried after 2–3 replies',
    painSub: 'Linear scroll; hard to spot latest',
    artTitle: 'Always the latest version',
    artSub: 'One fixed doc, updated in place',
  },
  {
    painTitle: 'Cramped & imprecise edits',
    painSub: 'Raw .md syntax; rewrites full plan',
    artTitle: 'Rendered Preview UI',
    artSub: 'Diagrams, tables & inline comments',
  },
  {
    painTitle: 'Lost to /compact & limits',
    painSub: 'Long threads drop prior context',
    artTitle: 'Survives context limits',
    artSub: 'Saved on disk; AI re-reads anytime',
  },
  {
    painTitle: 'Clutters your Git repo',
    painSub: 'Ad-hoc .md files pollute workspace',
    artTitle: 'Zero repo clutter',
    artSub: 'Stored locally outside Git, private',
  },
  {
    painTitle: 'Locked inside one chat',
    painSub: "Can't share out to other chats or AIs",
    artTitle: 'Shareable across AIs',
    artSub: 'Save or continue in another chat or AI',
  },
];

export const Section2WhyYouNeedIt = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sec = VT1_SECTIONS.section2;
  const pivotFrame = VT1_TIMINGS.section2.pivotFrame ?? 252;

  const rightActive = frame >= pivotFrame;

  const leftColOpacity = interpolate(
    frame,
    [pivotFrame - 6, pivotFrame + 20],
    [1, 0.86],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    }
  );

  const summaryEnter = spring({
    frame: Math.max(0, frame - pivotFrame),
    fps,
    config: { damping: 14, stiffness: 150, mass: 0.72 },
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#06050d',
        fontFamily:
          "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
      }}
    >
      <VT1StandaloneBgm />
      <VT1SectionAudio audio={sec.audio} />
      <BackgroundCanvas frameOffset={80} />
      <VT1Header headerPhases={sec.headerPhases} />

      {/* Main Stage inside safe-zone y = 315..1430px */}
      <div
        style={{
          position: 'absolute',
          top: 315,
          left: 32,
          right: 32,
          height: 1115,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 20,
          zIndex: 15,
        }}
      >
        {/* 2-Column 5-Row Comparison Card — 100% visible from frame 0 */}
        <div
          style={{
            width: '100%',
            borderRadius: 26,
            backgroundColor: 'rgba(11, 14, 24, 0.9)',
            border: rightActive
              ? '1.5px solid rgba(52, 211, 153, 0.42)'
              : '1.5px solid rgba(248, 113, 113, 0.34)',
            boxShadow: rightActive
              ? '0 26px 70px rgba(0, 0, 0, 0.65), 0 0 32px rgba(52, 211, 153, 0.14)'
              : '0 26px 70px rgba(0, 0, 0, 0.65)',
            overflow: 'hidden',
          }}
        >
          {/* Column Header Row */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              borderBottom: '1px solid rgba(148, 163, 184, 0.18)',
            }}
          >
            {/* Left Header */}
            <div
              style={{
                padding: '18px 22px',
                backgroundColor: rightActive
                  ? 'rgba(239, 68, 68, 0.06)'
                  : 'rgba(239, 68, 68, 0.11)',
                borderRight: '1px solid rgba(148, 163, 184, 0.15)',
                borderTop: rightActive
                  ? '3px solid transparent'
                  : '3px solid rgba(248, 113, 113, 0.75)',
                display: 'flex',
                alignItems: 'center',
                gap: 12,
                opacity: leftColOpacity,
              }}
            >
              <div
                style={{
                  width: 46,
                  height: 46,
                  borderRadius: 12,
                  backgroundColor: 'rgba(248, 113, 113, 0.16)',
                  border: '1px solid rgba(248, 113, 113, 0.38)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                <AlertTriangle size={25} color="#f87171" />
              </div>
              <div>
                <div
                  style={{
                    fontSize: 26,
                    fontWeight: 900,
                    letterSpacing: '0.06em',
                    color: '#fca5a5',
                  }}
                >
                  CHAT
                </div>
                <div
                  style={{
                    fontSize: 20,
                    fontWeight: 700,
                    color: '#94a3b8',
                    marginTop: 1,
                  }}
                >
                  Temporary Thread
                </div>
              </div>
            </div>

            {/* Right Header */}
            <div
              style={{
                padding: '18px 22px',
                backgroundColor: rightActive
                  ? 'rgba(52, 211, 153, 0.13)'
                  : 'rgba(52, 211, 153, 0.06)',
                borderTop: rightActive
                  ? '3px solid #34d399'
                  : '3px solid transparent',
                display: 'flex',
                alignItems: 'center',
                gap: 12,
              }}
            >
              <div
                style={{
                  width: 46,
                  height: 46,
                  borderRadius: 12,
                  backgroundColor: 'rgba(52, 211, 153, 0.18)',
                  border: '1px solid rgba(52, 211, 153, 0.45)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                <Sparkles size={25} color="#34d399" />
              </div>
              <div>
                <div
                  style={{
                    fontSize: 26,
                    fontWeight: 900,
                    letterSpacing: '0.06em',
                    color: '#34d399',
                  }}
                >
                  ARTIFACT
                </div>
                <div
                  style={{
                    fontSize: 20,
                    fontWeight: 700,
                    color: '#cbd5e1',
                    marginTop: 1,
                  }}
                >
                  Persistent Source of Truth
                </div>
              </div>
            </div>
          </div>

          {/* All 5 Comparison Rows visible immediately */}
          {COMPARISON_ROWS.map((row, idx) => (
            <div
              key={idx}
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                borderBottom:
                  idx < COMPARISON_ROWS.length - 1
                    ? '1px solid rgba(148, 163, 184, 0.12)'
                    : 'none',
              }}
            >
              {/* Pain Cell */}
              <div
                style={{
                  padding: '19px 20px',
                  borderRight: '1px solid rgba(148, 163, 184, 0.12)',
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: 12,
                  opacity: leftColOpacity,
                }}
              >
                <XCircle
                  size={26}
                  color="#f87171"
                  style={{ marginTop: 3, flexShrink: 0 }}
                />
                <div>
                  <div
                    style={{
                      fontSize: 27,
                      fontWeight: 800,
                      lineHeight: 1.22,
                      color: '#f8fafc',
                    }}
                  >
                    {row.painTitle}
                  </div>
                  <div
                    style={{
                      fontSize: 21,
                      fontWeight: 600,
                      lineHeight: 1.3,
                      color: '#94a3b8',
                      marginTop: 5,
                    }}
                  >
                    {row.painSub}
                  </div>
                </div>
              </div>

              {/* Artifact Cell */}
              <div
                style={{
                  padding: '19px 20px',
                  backgroundColor: rightActive
                    ? 'rgba(52, 211, 153, 0.065)'
                    : 'rgba(52, 211, 153, 0.025)',
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: 12,
                }}
              >
                <CheckCircle2
                  size={26}
                  color="#34d399"
                  style={{ marginTop: 3, flexShrink: 0 }}
                />
                <div>
                  <div
                    style={{
                      fontSize: 27,
                      fontWeight: 800,
                      lineHeight: 1.22,
                      color: '#f8fafc',
                    }}
                  >
                    {row.artTitle}
                  </div>
                  <div
                    style={{
                      fontSize: 21,
                      fontWeight: 600,
                      lineHeight: 1.3,
                      color: '#7dd3fc',
                      marginTop: 5,
                    }}
                  >
                    {row.artSub}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Summary Pill */}
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 12,
            padding: '14px 28px',
            borderRadius: 9999,
            backgroundColor: rightActive
              ? 'rgba(6, 78, 59, 0.88)'
              : 'rgba(15, 23, 42, 0.78)',
            border: rightActive
              ? '1.5px solid #34d399'
              : '1px solid rgba(148, 163, 184, 0.25)',
            boxShadow: rightActive
              ? '0 18px 46px rgba(0, 0, 0, 0.55), 0 0 30px rgba(52, 211, 153, 0.3)'
              : '0 14px 36px rgba(0, 0, 0, 0.45)',
            transform: rightActive
              ? `scale(${interpolate(summaryEnter, [0, 1], [0.97, 1])})`
              : 'scale(0.97)',
          }}
        >
          <CheckCircle2
            size={24}
            color={rightActive ? '#34d399' : '#7dd3fc'}
          />
          <span
            style={{
              fontSize: 24,
              fontWeight: 900,
              letterSpacing: '0.03em',
              color: rightActive ? '#ecfdf5' : '#cbd5e1',
            }}
          >
            ONE CLEAN SOURCE OF TRUTH OUTSIDE CHAT
          </span>
        </div>
      </div>

      <VT1Captions captions={sec.captions} />
    </AbsoluteFill>
  );
};
