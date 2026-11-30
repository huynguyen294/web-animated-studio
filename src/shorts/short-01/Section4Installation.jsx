import React from 'react';
import {
  AbsoluteFill,
  Freeze,
  OffthreadVideo,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { CheckCircle2 } from 'lucide-react';
import {
  SectionAudio,
  StandaloneBgm,
  useShort1Locale,
} from './locales/LocaleContext.jsx';

const INSTALL_VIDEO_SRC = staticFile(
  'short-01/edited/ai-artifacts-install_9x16_v2_with-install-click.mp4'
);

const DEFAULT_HEADER_PHASES = [
  {
    start: 0,
    end: 160,
    step: '01 / 04',
    accent: '#38bdf8',
    line1: 'STEP 01 · INSTALL',
    line2: 'SEARCH AI ARTIFACTS',
  },
  {
    start: 160,
    end: 255,
    step: '02 / 04',
    accent: '#38bdf8',
    line1: 'STEP 02 · SETUP',
    line2: 'CLICK RUN INSTALLER',
  },
  {
    start: 255,
    end: 356,
    step: '03 / 04',
    accent: '#fbbf24',
    line1: 'STEP 03 · CONNECT',
    line2: 'SELECT YOUR AI CLIENTS',
  },
  {
    start: 356,
    end: 435,
    step: '04 / 04',
    accent: '#38bdf8',
    line1: 'STEP 04 · RELOAD',
    line2: 'RELOAD WINDOW',
  },
  {
    start: 435,
    end: 480,
    step: '✓ READY',
    accent: '#34d399',
    line1: "YOU'RE ALL SET",
    line2: 'READY TO REVIEW ARTIFACTS',
  },
];

const HoldFrameSegment = ({
  videoSrc,
  holdSrcFrame,
  durationInFrames,
  zoomPeak = 1.018,
}) => {
  const localFrame = useCurrentFrame();
  const scale =
    zoomPeak > 1
      ? interpolate(
          localFrame,
          [0, Math.round(durationInFrames / 2), durationInFrames],
          [1, zoomPeak, 1],
          {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          }
        )
      : 1;

  return (
    <Freeze frame={holdSrcFrame}>
      <div
        style={{
          width: 1080,
          height: 1920,
          transform: `scale(${scale})`,
          transformOrigin: 'center center',
        }}
      >
        <OffthreadVideo
          src={videoSrc}
          muted
          style={{
            width: 1080,
            height: 1920,
            objectFit: 'cover',
            display: 'block',
          }}
        />
      </div>
    </Freeze>
  );
};

export const Section4Installation = ({ lang }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const locale = useShort1Locale(lang);
  const sec4Timing = locale.timings.section4 || {};
  const videoSrc = sec4Timing.videoSrc
    ? staticFile(sec4Timing.videoSrc)
    : INSTALL_VIDEO_SRC;
  const headerPhases = sec4Timing.headerPhases || DEFAULT_HEADER_PHASES;
  const videoSegments = sec4Timing.videoSegments;
  const playbackRate = sec4Timing.playbackRate ?? 0.825;
  const readyAt = sec4Timing.readyAt ?? 435;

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

  const captions = locale.sections.section4.captions;
  const currentCaption =
    captions.find((c) => frame >= c.start && frame < c.end) ||
    captions[captions.length - 1];

  const captionWords = currentCaption.text.split(' ');
  const capDuration = currentCaption.end - currentCaption.start;
  const capElapsed = Math.max(0, frame - currentCaption.start);
  const capProgress = Math.min(1, capElapsed / (capDuration * 0.9));
  const activeWordCount = Math.max(
    1,
    Math.ceil(capProgress * captionWords.length)
  );
  const captionAccent =
    currentCaption.readyAt && frame >= currentCaption.readyAt
      ? currentCaption.readyAccent
      : currentCaption.accent;

  const captionBoxOpacity = interpolate(capElapsed, [0, 8], [0.4, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const sectionFadeIn = interpolate(frame, [0, 10], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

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
      <StandaloneBgm lang={lang} />
      <SectionAudio audio={locale.sections.section4.audio} />
      <div
        style={{
          position: 'absolute',
          inset: 0,
          opacity: sectionFadeIn,
        }}
      >
        {/* Segmented or direct vertical screen recording */}
        {videoSegments ? (
          videoSegments.map((seg) => (
            <Sequence
              key={`${seg.outFrom}-${seg.outDuration}`}
              from={seg.outFrom}
              durationInFrames={seg.outDuration}
              layout="none"
            >
              {seg.holdSrcFrame !== undefined ? (
                <HoldFrameSegment
                  videoSrc={videoSrc}
                  holdSrcFrame={seg.holdSrcFrame}
                  durationInFrames={seg.outDuration}
                  zoomPeak={seg.zoomPeak}
                />
              ) : (
                <OffthreadVideo
                  src={videoSrc}
                  trimBefore={seg.srcFrom}
                  playbackRate={seg.playbackRate}
                  muted
                  style={{
                    width: 1080,
                    height: 1920,
                    objectFit: 'cover',
                    display: 'block',
                  }}
                />
              )}
            </Sequence>
          ))
        ) : (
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
        )}

        {/* Top & Bottom subtle dark gradient scrims for crisp header and caption contrast */}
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
            height: 360,
            background:
              'linear-gradient(0deg, rgba(6, 5, 13, 0.94) 0%, rgba(6, 5, 13, 0.65) 55%, rgba(6, 5, 13, 0) 100%)',
            pointerEvents: 'none',
            zIndex: 10,
          }}
        />

        {/* Top Kinetic Header matching Sections 1-3 */}
        <div
          style={{
            position: 'absolute',
            top: 32,
            left: 48,
            right: 48,
            height: 225,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            textAlign: 'center',
            zIndex: 20,
          }}
        >
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 12,
              padding: '8px 20px',
              borderRadius: 9999,
              backgroundColor: 'rgba(15, 23, 42, 0.78)',
              border: '1px solid rgba(148, 163, 184, 0.24)',
              marginBottom: 18,
            }}
          >
            <span
              style={{
                width: 9,
                height: 9,
                borderRadius: '9999px',
                backgroundColor: headerPhase.accent,
              }}
            />
            <span
              style={{
                color: '#cbd5e1',
                fontSize: 20,
                fontWeight: 700,
                letterSpacing: '0.12em',
              }}
            >
              VS CODE · AI ARTIFACTS
            </span>
            <span
              style={{
                color: headerPhase.accent,
                fontSize: 20,
                fontWeight: 800,
                fontFamily: "'JetBrains Mono', Consolas, monospace",
              }}
            >
              {headerPhase.step}
            </span>
          </div>

          <div
            style={{
              transform: `translateY(${headerTranslateY}px)`,
              filter: `blur(${headerBlurPx}px)`,
              opacity: headerOpacity,
            }}
          >
            <div
              style={{
                fontSize: 64,
                fontWeight: 900,
                lineHeight: 1.05,
                letterSpacing: '-0.025em',
                color: headerPhase.accent,
                textShadow: `0 0 24px ${headerPhase.accent}28`,
                textTransform: 'uppercase',
              }}
            >
              {headerPhase.line1}
            </div>
            <div
              style={{
                fontSize: 54,
                fontWeight: 900,
                lineHeight: 1.08,
                letterSpacing: '-0.025em',
                color: '#f8fafc',
                textTransform: 'uppercase',
                marginTop: 6,
              }}
            >
              {headerPhase.line2}
            </div>
          </div>
        </div>

        {/* Emerald "YOU'RE ALL SET!" Badge in clean space below reloaded IDE */}
        {frame >= readyAt + 1 && (
          <div
            style={{
              position: 'absolute',
              top: 1275,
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

        {/* Bottom Karaoke Captions matching Sections 1-3 */}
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
                        ? captionAccent
                        : isActive
                        ? '#ffffff'
                        : 'rgba(203, 213, 225, 0.42)',
                      marginRight: idx === captionWords.length - 1 ? 0 : 9,
                      display: 'inline-block',
                    }}
                  >
                    {word}
                  </span>
                );
              })}
            </p>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
