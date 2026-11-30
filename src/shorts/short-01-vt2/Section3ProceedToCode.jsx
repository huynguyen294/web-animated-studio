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
import { VT2_SECTIONS, VT2_TIMINGS } from './vt2Data.js';
import {
  VT2Captions,
  VT2Header,
  VT2SectionAudio,
  VT2StandaloneBgm,
} from './VT2Context.jsx';

export const Section3ProceedToCode = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const timing = VT2_TIMINGS.section3;
  const sec = VT2_SECTIONS.section3;

  const sectionFadeIn = interpolate(frame, [0, 8], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const pillStart = timing.passedPillAt ?? 312;
  const showPassedPill = frame >= pillStart;
  const pillEnter = spring({
    frame: Math.max(0, frame - pillStart),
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
      <VT2StandaloneBgm />
      <VT2SectionAudio audio={sec.audio} />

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

        <VT2Header headerPhases={sec.headerPhases} />

        {showPassedPill && (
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
                  7/7 TESTS PASSED
                </span>
                <span
                  style={{
                    fontSize: 22,
                    fontWeight: 700,
                    color: '#e2e8f0',
                  }}
                >
                  Built from final approved plan
                </span>
              </div>
            </div>
          </div>
        )}

        <VT2Captions captions={sec.captions} />
      </div>
    </AbsoluteFill>
  );
};
