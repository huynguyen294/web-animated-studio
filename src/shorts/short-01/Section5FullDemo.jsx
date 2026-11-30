import React from 'react';
import {
  AbsoluteFill,
  OffthreadVideo,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import {
  SectionAudio,
  StandaloneBgm,
  useShort1Locale,
} from './locales/LocaleContext.jsx';

const DEFAULT_DEMO_VIDEO_SRC = staticFile(
  'short-01/edited/short1-sec5-demo_9x16_v2.mp4'
);

const DEFAULT_HEADER_PHASES = [
  {
    start: 0,
    end: 395,
    step: '01 / 05',
    accent: '#38bdf8',
    line1: 'STEP 01 · PROMPT & PREVIEW',
    line2: 'AUTO-RENDER ARTIFACT',
  },
  {
    start: 395,
    end: 690,
    step: '02 / 05',
    accent: '#fbbf24',
    line1: 'STEP 02 · INLINE COMMENTS',
    line2: 'BATCH REVIEW & ROUND 2',
  },
  {
    start: 690,
    end: 830,
    step: '03 / 05',
    accent: '#a78bfa',
    line1: 'STEP 03 · TAB RECOVERY',
    line2: 'REOPEN INSTANTLY',
  },
  {
    start: 830,
    end: 1025,
    step: '04 / 05',
    accent: '#34d399',
    line1: 'STEP 04 · EXECUTE PLAN',
    line2: 'READ & IMPLEMENT CODE',
  },
  {
    start: 1025,
    end: 1392,
    step: '05 / 05',
    accent: '#38bdf8',
    line1: 'STEP 05 · CODE REVIEW',
    line2: 'CROSS-AGENT VERIFICATION',
  },
];

export const Section5FullDemo = ({ lang }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const locale = useShort1Locale(lang);
  const sec5Timing = locale.timings.section5 || {};
  const videoSrc = sec5Timing.videoSrc
    ? staticFile(sec5Timing.videoSrc)
    : DEFAULT_DEMO_VIDEO_SRC;
  const headerPhases = sec5Timing.headerPhases || DEFAULT_HEADER_PHASES;
  const playbackRate = sec5Timing.playbackRate ?? 1;

  const headerPhase =
    headerPhases.find((p) => frame >= p.start && frame < p.end) ||
    headerPhases[headerPhases.length - 1];

  const headerLocalFrame = Math.max(0, frame - headerPhase.start);
  const headerEnter = spring({
    frame: headerLocalFrame,
    fps,
    config: { damping: 15, stiffness: 135, mass: 0.75 },
  });

  const headerTranslateY = interpolate(headerEnter, [0, 1], [16, 0]);
  const headerBlurPx = interpolate(headerLocalFrame, [0, 9], [6, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const headerOpacity = interpolate(headerLocalFrame, [0, 7], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const captions = locale.sections.section5?.captions || [];
  const currentCaption =
    captions.find((c) => frame >= c.start && frame < c.end) ||
    captions[captions.length - 1] || {
      text: '',
      accent: '#38bdf8',
      start: 0,
      end: 1,
    };

  const captionWords = currentCaption.text ? currentCaption.text.split(' ') : [];
  const capDuration = Math.max(1, currentCaption.end - currentCaption.start);
  const capElapsed = Math.max(0, frame - currentCaption.start);
  const capProgress = Math.min(1, capElapsed / (capDuration * 0.9));
  const activeWordCount = Math.max(
    1,
    Math.ceil(capProgress * captionWords.length)
  );

  const captionBoxOpacity = interpolate(capElapsed, [0, 8], [0.4, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const sectionFadeIn = interpolate(frame, [0, 10], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#06050d',
        fontFamily:
          "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
      }}
    >
      <StandaloneBgm lang={lang} />
      {Array.isArray(locale.sections.section5?.audioSteps) &&
      locale.sections.section5.audioSteps.length > 0 ? (
        locale.sections.section5.audioSteps.map((stepAudio) =>
          stepAudio?.src ? (
            <Sequence
              key={`${stepAudio.from}-${stepAudio.src}`}
              from={stepAudio.from}
              durationInFrames={stepAudio.durationInFrames}
              layout="none"
            >
              <SectionAudio audio={stepAudio} />
            </Sequence>
          ) : null
        )
      ) : (
        locale.sections.section5?.audio && (
          <SectionAudio audio={locale.sections.section5.audio} />
        )
      )}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          opacity: sectionFadeIn,
        }}
      >
        <OffthreadVideo
          src={videoSrc}
          playbackRate={playbackRate}
          muted
          style={{
            width: 1080,
            height: 1920,
            objectFit: 'cover',
            display: 'block',
          }}
        />

        {/* Top & Bottom gradient scrims for crisp legibility */}
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            height: 320,
            background:
              'linear-gradient(to bottom, rgba(6,5,13,0.92) 0%, rgba(6,5,13,0.65) 50%, rgba(6,5,13,0) 100%)',
            pointerEvents: 'none',
          }}
        />
        <div
          style={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            right: 0,
            height: 360,
            background:
              'linear-gradient(to top, rgba(6,5,13,0.95) 0%, rgba(6,5,13,0.70) 55%, rgba(6,5,13,0) 100%)',
            pointerEvents: 'none',
          }}
        />

        {/* Top Kinetic Header matching Section 4 */}
        <div
          style={{
            position: 'absolute',
            top: 64,
            left: 48,
            right: 48,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            textAlign: 'center',
            transform: `translateY(${headerTranslateY}px)`,
            filter: `blur(${headerBlurPx}px)`,
            opacity: headerOpacity,
            zIndex: 20,
          }}
        >
          {/* Step pill */}
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 10,
              padding: '8px 22px',
              borderRadius: 9999,
              backgroundColor: 'rgba(10, 12, 22, 0.78)',
              backdropFilter: 'blur(12px)',
              border: `1.5px solid ${headerPhase.accent}55`,
              boxShadow: `0 8px 24px rgba(0, 0, 0, 0.4), 0 0 20px ${headerPhase.accent}25`,
              marginBottom: 10,
            }}
          >
            <div
              style={{
                width: 10,
                height: 10,
                borderRadius: 9999,
                backgroundColor: headerPhase.accent,
                boxShadow: `0 0 10px ${headerPhase.accent}`,
              }}
            />
            <span
              style={{
                fontSize: 20,
                fontWeight: 800,
                fontFamily: "'JetBrains Mono', Consolas, monospace",
                letterSpacing: '0.08em',
                color: headerPhase.accent,
              }}
            >
              {headerPhase.step}
            </span>
          </div>

          {/* Line 1: Accent action */}
          <div
            style={{
              fontSize: 64,
              fontWeight: 900,
              lineHeight: 1.05,
              letterSpacing: '-0.025em',
              color: headerPhase.accent,
              textTransform: 'uppercase',
              textShadow: '0 4px 20px rgba(0, 0, 0, 0.7)',
            }}
          >
            {headerPhase.line1}
          </div>

          {/* Line 2: White descriptive target */}
          <div
            style={{
              fontSize: 54,
              fontWeight: 900,
              lineHeight: 1.08,
              letterSpacing: '-0.025em',
              color: '#f8fafc',
              textTransform: 'uppercase',
              marginTop: 6,
              textShadow: '0 4px 20px rgba(0, 0, 0, 0.7)',
            }}
          >
            {headerPhase.line2}
          </div>
        </div>

        {/* Bottom Karaoke Captions matching Sections 1-4 & 6 */}
        {captionWords.length > 0 && (
          <div
            style={{
              position: 'absolute',
              bottom: 115,
              left: 54,
              right: 54,
              display: 'flex',
              justifyContent: 'center',
              zIndex: 30,
            }}
          >
            <div
              style={{
                maxWidth: 940,
                padding: '20px 30px',
                borderRadius: 22,
                backgroundColor: 'rgba(10, 12, 22, 0.8)',
                backdropFilter: 'blur(14px)',
                WebkitBackdropFilter: 'blur(14px)',
                border: '1px solid rgba(148, 163, 184, 0.16)',
                boxShadow: '0 16px 40px rgba(0, 0, 0, 0.55)',
                textAlign: 'center',
                opacity: captionBoxOpacity,
              }}
            >
              <p
                style={{
                  margin: 0,
                  fontSize: captionWords.length > 16 ? 31 : 35,
                  lineHeight: 1.38,
                  fontWeight: 800,
                  letterSpacing: '-0.01em',
                }}
              >
                {captionWords.map((word, idx) => {
                  const isActive = idx < activeWordCount;
                  const isCurrent = idx === activeWordCount - 1;

                  return (
                    <span
                      key={`${currentCaption.start}-${idx}`}
                      style={{
                        color: isCurrent
                          ? currentCaption.accent
                          : isActive
                          ? '#ffffff'
                          : 'rgba(203, 213, 225, 0.42)',
                        textShadow: isCurrent
                          ? `0 0 16px ${currentCaption.accent}66`
                          : 'none',
                        display: 'inline-block',
                        marginRight: 9,
                      }}
                    >
                      {word}
                    </span>
                  );
                })}
              </p>
            </div>
          </div>
        )}
      </div>
    </AbsoluteFill>
  );
};
