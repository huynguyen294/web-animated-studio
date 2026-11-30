import React from 'react';
import {
  AbsoluteFill,
  OffthreadVideo,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { CheckCircle2 } from 'lucide-react';
import { VT1_SECTIONS, VT1_TIMINGS } from './vt1Data.js';
import {
  VT1Captions,
  VT1Header,
  VT1SectionAudio,
  VT1StandaloneBgm,
} from './VT1Context.jsx';

const SUPPORTED_CLIENTS = ['Codex', 'Cursor', 'Claude Code', 'VS Code'];

export const Section3HowToUse = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const timing = VT1_TIMINGS.section3;
  const sec = VT1_SECTIONS.section3;
  const readyAt = timing.readyAt ?? 378;
  const { start: calloutStart, end: calloutEnd } = timing.clientsCallout;

  const sectionFadeIn = interpolate(frame, [0, 8], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const showClientsCallout = frame >= calloutStart && frame < calloutEnd;
  const calloutEnter = spring({
    frame: Math.max(0, frame - calloutStart),
    fps,
    config: { damping: 15, stiffness: 160, mass: 0.7 },
  });
  const calloutFadeOut = interpolate(
    frame,
    [calloutEnd - 8, calloutEnd],
    [1, 0],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    }
  );

  const readyBadgePop = spring({
    frame: Math.max(0, frame - (readyAt + 1)),
    fps,
    config: { damping: 13, stiffness: 150, mass: 0.7 },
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

      <div style={{ position: 'absolute', inset: 0, opacity: sectionFadeIn }}>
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

        {/* Top & Bottom subtle dark gradient scrims */}
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            height: 320,
            background:
              'linear-gradient(180deg, rgba(6, 5, 13, 0.94) 0%, rgba(6, 5, 13, 0.68) 60%, rgba(6, 5, 13, 0) 100%)',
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
              'linear-gradient(0deg, rgba(6, 5, 13, 0.94) 0%, rgba(6, 5, 13, 0.65) 55%, rgba(6, 5, 13, 0) 100%)',
            pointerEvents: 'none',
            zIndex: 10,
          }}
        />

        <VT1Header headerPhases={sec.headerPhases} />

        {/* Client Chips Callout cleanly below the Select AI Clients dialog */}
        {showClientsCallout && (
          <div
            style={{
              position: 'absolute',
              top: 1185,
              left: 54,
              right: 54,
              display: 'flex',
              justifyContent: 'center',
              pointerEvents: 'none',
              zIndex: 25,
              opacity: calloutFadeOut,
              transform: `translateY(${interpolate(calloutEnter, [0, 1], [16, 0])}px) scale(${interpolate(calloutEnter, [0, 1], [0.96, 1])})`,
            }}
          >
            <div
              style={{
                padding: '18px 28px',
                borderRadius: 20,
                backgroundColor: 'rgba(10, 12, 22, 0.9)',
                backdropFilter: 'blur(14px)',
                WebkitBackdropFilter: 'blur(14px)',
                border: '1px solid rgba(56, 189, 248, 0.38)',
                boxShadow:
                  '0 18px 44px rgba(0, 0, 0, 0.65), 0 0 24px rgba(56, 189, 248, 0.16)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 12,
              }}
            >
              <div
                style={{
                  fontSize: 18,
                  fontWeight: 800,
                  letterSpacing: '0.12em',
                  color: '#94a3b8',
                  textTransform: 'uppercase',
                }}
              >
                WORKS WITH YOUR AI CLIENTS
              </div>
              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 10,
                }}
              >
                {SUPPORTED_CLIENTS.map((client) => (
                  <span
                    key={client}
                    style={{
                      padding: '8px 16px',
                      borderRadius: 9999,
                      backgroundColor: 'rgba(56, 189, 248, 0.12)',
                      border: '1px solid rgba(56, 189, 248, 0.42)',
                      color: '#f8fafc',
                      fontSize: 22,
                      fontWeight: 800,
                    }}
                  >
                    {client}
                  </span>
                ))}
                <span
                  style={{
                    padding: '8px 12px',
                    fontSize: 20,
                    fontWeight: 700,
                    color: '#94a3b8',
                  }}
                >
                  + more
                </span>
              </div>
            </div>
          </div>
        )}

        {/* Emerald "YOU'RE ALL SET!" Badge */}
        {frame >= readyAt + 1 && (
          <div
            style={{
              position: 'absolute',
              top: 1250,
              left: 0,
              right: 0,
              display: 'flex',
              justifyContent: 'center',
              pointerEvents: 'none',
              zIndex: 25,
            }}
          >
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 14,
                padding: '18px 34px',
                borderRadius: 9999,
                backgroundColor: 'rgba(6, 78, 59, 0.92)',
                border: '2px solid #34d399',
                boxShadow:
                  '0 22px 60px rgba(0, 0, 0, 0.7), 0 0 38px rgba(52, 211, 153, 0.38)',
                color: '#ecfdf5',
                fontSize: 32,
                fontWeight: 900,
                letterSpacing: '0.02em',
                transform: `scale(${readyBadgePop})`,
              }}
            >
              <CheckCircle2 size={32} color="#34d399" />
              <span>YOU&apos;RE ALL SET!</span>
            </div>
          </div>
        )}

        <VT1Captions captions={sec.captions} />
      </div>
    </AbsoluteFill>
  );
};
