import React from 'react';
import {
  AbsoluteFill,
  Img,
  OffthreadVideo,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { CheckCircle2 } from 'lucide-react';
import { BackgroundCanvas } from '../../components/legacy/BackgroundCanvas.jsx';
import { VT1_SECTIONS, VT1_TIMINGS } from './vt1Data.js';
import {
  VT1Captions,
  VT1Header,
  VT1SectionAudio,
  VT1StandaloneBgm,
} from './VT1Context.jsx';

const TITLE_CARD_CLIENTS = ['Codex', 'Cursor', 'Claude Code', 'VS Code'];

const OpeningTitleCard = ({ frame }) => {
  if (frame >= 56) {
    return null;
  }

  const cardOpacity = interpolate(frame, [46, 56], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const cardScale = interpolate(frame, [0, 56], [1.0, 1.03], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        zIndex: 24,
        opacity: cardOpacity,
        pointerEvents: 'none',
      }}
    >
      <BackgroundCanvas frameOffset={0} />
      <div
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '0 64px 280px',
          textAlign: 'center',
          transform: `scale(${cardScale})`,
        }}
      >
        <div
          style={{
            padding: 14,
            borderRadius: 34,
            backgroundColor: 'rgba(15, 23, 42, 0.72)',
            border: '1.5px solid rgba(56, 189, 248, 0.35)',
            boxShadow:
              '0 22px 60px rgba(0, 0, 0, 0.65), 0 0 42px rgba(56, 189, 248, 0.2)',
            marginBottom: 34,
          }}
        >
          <Img
            src={staticFile('ai-artifacts-icon.png')}
            style={{
              width: 112,
              height: 112,
              borderRadius: 26,
              display: 'block',
            }}
          />
        </div>

        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 10,
            padding: '10px 26px',
            borderRadius: 9999,
            backgroundColor: 'rgba(10, 12, 22, 0.84)',
            border: '1.5px solid rgba(56, 189, 248, 0.45)',
            boxShadow: '0 8px 28px rgba(0, 0, 0, 0.45)',
            marginBottom: 28,
          }}
        >
          <span
            style={{
              width: 10,
              height: 10,
              borderRadius: '9999px',
              backgroundColor: '#38bdf8',
              boxShadow: '0 0 12px #38bdf8',
            }}
          />
          <span
            style={{
              color: '#e2e8f0',
              fontSize: 22,
              fontWeight: 800,
              letterSpacing: '0.14em',
            }}
          >
            AI ARTIFACTS
          </span>
        </div>

        <div
          style={{
            fontSize: 76,
            fontWeight: 900,
            lineHeight: 1.06,
            letterSpacing: '-0.03em',
            color: '#f8fafc',
            textTransform: 'uppercase',
            textShadow: '0 6px 26px rgba(0, 0, 0, 0.75)',
          }}
        >
          WHAT IS AN
        </div>
        <div
          style={{
            fontSize: 92,
            fontWeight: 900,
            lineHeight: 1.04,
            letterSpacing: '-0.03em',
            color: '#38bdf8',
            textTransform: 'uppercase',
            marginTop: 6,
            textShadow:
              '0 6px 30px rgba(0, 0, 0, 0.75), 0 0 38px rgba(56, 189, 248, 0.32)',
          }}
        >
          ARTIFACT?
        </div>

        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'center',
            gap: 12,
            marginTop: 38,
          }}
        >
          {TITLE_CARD_CLIENTS.map((client) => (
            <span
              key={client}
              style={{
                padding: '9px 20px',
                borderRadius: 9999,
                backgroundColor: 'rgba(15, 23, 42, 0.78)',
                border: '1px solid rgba(148, 163, 184, 0.28)',
                color: '#cbd5e1',
                fontSize: 22,
                fontWeight: 700,
              }}
            >
              {client}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

export const Section1WhatIsArtifact = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const timing = VT1_TIMINGS.section1;
  const sec = VT1_SECTIONS.section1;

  const showRound2Pill = frame >= 522;
  const pillEnter = spring({
    frame: Math.max(0, frame - 522),
    fps,
    config: { damping: 14, stiffness: 165, mass: 0.68 },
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

      <div style={{ position: 'absolute', inset: 0 }}>
        <OffthreadVideo
          src={staticFile(timing.videoSrc)}
          playbackRate={timing.playbackRate}
          muted
          style={{
            width: 1080,
            height: 1920,
            objectFit: 'cover',
            display: 'block',
          }}
        />

        {/* Top & Bottom gradient scrims for crisp safe-zone legibility */}
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            height: 320,
            background:
              'linear-gradient(to bottom, rgba(6,5,13,0.93) 0%, rgba(6,5,13,0.68) 52%, rgba(6,5,13,0) 100%)',
            pointerEvents: 'none',
            zIndex: 10,
          }}
        />
        <div
          style={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            right: 0,
            height: 520,
            background:
              'linear-gradient(to top, rgba(6,5,13,0.95) 0%, rgba(6,5,13,0.72) 55%, rgba(6,5,13,0) 100%)',
            pointerEvents: 'none',
            zIndex: 10,
          }}
        />

        <OpeningTitleCard frame={frame} />

        {frame >= (timing.introEndFrame ?? 54) && (
          <VT1Header headerPhases={sec.headerPhases} />
        )}

        {/* Single general Round 2 callout */}
        {showRound2Pill && (
          <div
            style={{
              position: 'absolute',
              top: 1330,
              left: 54,
              right: 54,
              display: 'flex',
              justifyContent: 'center',
              pointerEvents: 'none',
              zIndex: 25,
              transform: `translateY(${interpolate(pillEnter, [0, 1], [14, 0])}px) scale(${interpolate(pillEnter, [0, 1], [0.95, 1])})`,
            }}
          >
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 14,
                padding: '14px 28px',
                borderRadius: 9999,
                backgroundColor: 'rgba(10, 12, 22, 0.9)',
                backdropFilter: 'blur(14px)',
                WebkitBackdropFilter: 'blur(14px)',
                border: '1.5px solid rgba(52, 211, 153, 0.55)',
                boxShadow:
                  '0 18px 42px rgba(0, 0, 0, 0.65), 0 0 26px rgba(52, 211, 153, 0.25)',
              }}
            >
              <CheckCircle2 size={26} color="#34d399" />
              <div
                style={{
                  display: 'flex',
                  alignItems: 'baseline',
                  gap: 12,
                }}
              >
                <span
                  style={{
                    fontSize: 25,
                    fontWeight: 900,
                    letterSpacing: '0.04em',
                    color: '#34d399',
                  }}
                >
                  ROUND 2
                </span>
                <span
                  style={{
                    fontSize: 22,
                    fontWeight: 700,
                    color: '#e2e8f0',
                  }}
                >
                  Updated in place from your comments
                </span>
              </div>
            </div>
          </div>
        )}

        <VT1Captions captions={sec.captions} />
      </div>
    </AbsoluteFill>
  );
};
