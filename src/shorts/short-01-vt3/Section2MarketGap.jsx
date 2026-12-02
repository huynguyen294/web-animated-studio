import React from 'react';
import {
  AbsoluteFill,
  Img,
  OffthreadVideo,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { VT3_ASSETS, VT3_COPY, VT3_TIMINGS } from './vt3Data.js';
import {
  AntigravityLogo,
  ClaudeLogo,
  KineticWordLine,
  SparkStarIcon,
  VT3FlatGridBackground,
  VT3SfxPop,
  VT3StandaloneSectionAudio,
  VT3_FONT_FAMILY,
  VT3_SURFACE,
  YouTubePlayerCard,
} from './VT3Shared.jsx';

export const Section2MarketGap = ({ showBackground = true }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const timing = VT3_TIMINGS.section2;

  const isScreen2B = frame >= timing.screen2BStart;
  const local2B = Math.max(0, frame - timing.screen2BStart);
  const screen2BDuration = timing.durationInFrames - timing.screen2BStart;

  // Simple clean fade transition between Slide 2 (Screen 2A) -> Slide 3 (Screen 2B)
  const screen2AOpacity = interpolate(
    frame,
    [timing.screen2AEnd - 8, timing.screen2AEnd],
    [1, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );
  const screen2BOpacity = interpolate(local2B, [0, 8], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Subtle slow zoom for Google Antigravity image.png inside YouTube Player
  const agZoom = interpolate(local2B, [0, screen2BDuration], [1.0, 1.09], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Google dynamic intermediates highlight strip ("Agent's Intent" & "Live Progress")
  const hlLocalFrame = local2B - timing.agPillsAt;
  const showHighlights = hlLocalFrame >= 0;
  const hlOpacity = interpolate(hlLocalFrame, [0, 10], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: showBackground ? VT3_SURFACE.canvas : 'transparent',
        fontFamily: VT3_FONT_FAMILY,
        overflow: 'hidden',
      }}
    >
      <VT3StandaloneSectionAudio
        from={timing.from}
        durationInFrames={timing.durationInFrames}
      />

      {VT3_COPY.section2B.highlights.map((item) => (
        <VT3SfxPop key={item.text} from={timing.screen2BStart + item.at} />
      ))}

      {showBackground && <VT3FlatGridBackground />}

      {/* Screen 2A: Claude.ai Official YouTube Player (speed-ramped past prompt typing) */}
      {frame < timing.screen2AEnd && (
        <div
          style={{
            position: 'absolute',
            top: 190,
            bottom: 350,
            left: 60,
            right: 60,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 48,
            opacity: screen2AOpacity,
            zIndex: 20,
          }}
        >
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 16,
            }}
          >
            <KineticWordLine
              tokens={VT3_COPY.section2A.line1}
              localFrame={frame}
              fontSize={58}
              gap={16}
            />
            <KineticWordLine
              tokens={VT3_COPY.section2A.line2}
              localFrame={frame}
              fontSize={58}
              gap={16}
            />
          </div>

          <YouTubePlayerCard
            localFrame={frame}
            durationInFrames={timing.screen2AEnd}
            channelName={VT3_COPY.section2A.youtube.channelName}
            handle={VT3_COPY.section2A.youtube.handle}
            videoTitle={VT3_COPY.section2A.youtube.videoTitle}
            viewsMeta={VT3_COPY.section2A.youtube.viewsMeta}
            startTimeLabel={VT3_COPY.section2A.youtube.startTimeLabel}
            durationLabel={VT3_COPY.section2A.youtube.durationLabel}
            avatarBg="#1d202b"
            avatar={<ClaudeLogo size={32} color="#D97757" />}
          >
            {/* Segment 1: 2.2x speed past prompt typing (0.00s -> 2.64s in 36f) */}
            <Sequence from={0} durationInFrames={timing.claudeFastEnd} layout="none">
              <OffthreadVideo
                src={staticFile(VT3_ASSETS.claudeVideo)}
                trimBefore={0}
                playbackRate={2.2}
                muted
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  display: 'block',
                }}
              />
            </Sequence>

            {/* Segment 2: 0.82x smooth display of Artifact opening & rendering (2.63s -> 7.15s) */}
            <Sequence
              from={timing.claudeFastEnd}
              durationInFrames={timing.screen2AEnd - timing.claudeFastEnd}
              layout="none"
            >
              <OffthreadVideo
                src={staticFile(VT3_ASSETS.claudeVideo)}
                trimBefore={79}
                playbackRate={0.82}
                muted
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  display: 'block',
                }}
              />
            </Sequence>
          </YouTubePlayerCard>
        </div>
      )}

      {/* Screen 2B: Google Antigravity Official YouTube Player + Intent & Progress Pills */}
      {isScreen2B && (
        <div
          style={{
            position: 'absolute',
            top: 185,
            bottom: 350,
            left: 60,
            right: 60,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 38,
            opacity: screen2BOpacity,
            zIndex: 20,
          }}
        >
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 16,
            }}
          >
            <KineticWordLine
              tokens={VT3_COPY.section2B.line1}
              localFrame={local2B}
              fontSize={54}
              gap={14}
            />
            <KineticWordLine
              tokens={VT3_COPY.section2B.line2}
              localFrame={local2B}
              fontSize={54}
              gap={14}
            />
          </div>

          <YouTubePlayerCard
            localFrame={local2B}
            durationInFrames={screen2BDuration}
            channelName={VT3_COPY.section2B.youtube.channelName}
            handle={VT3_COPY.section2B.youtube.handle}
            videoTitle={VT3_COPY.section2B.youtube.videoTitle}
            viewsMeta={VT3_COPY.section2B.youtube.viewsMeta}
            startTimeLabel={VT3_COPY.section2B.youtube.startTimeLabel}
            durationLabel={VT3_COPY.section2B.youtube.durationLabel}
            avatarBg="#1d202b"
            avatar={<AntigravityLogo size={34} />}
          >
            <Img
              src={staticFile(VT3_ASSETS.antigravityImage)}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                display: 'block',
                transform: `scale(${agZoom})`,
              }}
            />
          </YouTubePlayerCard>

          {/* Bottom Highlights Strip synced to "dynamic intermediates -> intent and progress" */}
          <div
            style={{
              minHeight: 122,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 16,
              opacity: showHighlights ? hlOpacity : 0,
            }}
          >
            <div
              style={{
                fontSize: 20,
                fontWeight: 800,
                letterSpacing: '0.16em',
                textTransform: 'uppercase',
                color: '#94a3b8',
              }}
            >
              {VT3_COPY.section2B.highlightsLabel}
            </div>

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 22,
              }}
            >
              {VT3_COPY.section2B.highlights.map((item) => {
                const elapsed = local2B - item.at;
                const pop = spring({
                  frame: Math.max(0, elapsed),
                  fps,
                  config: { damping: 14, stiffness: 185, mass: 0.68 },
                });
                const opacity = interpolate(elapsed, [0, 6], [0, 1], {
                  extrapolateLeft: 'clamp',
                  extrapolateRight: 'clamp',
                });

                return (
                  <div
                    key={item.text}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 14,
                      padding: '15px 28px',
                      borderRadius: 9999,
                      backgroundColor: VT3_SURFACE.elevated,
                      border: `1.5px solid ${VT3_SURFACE.borderStrong}`,
                      boxShadow: VT3_SURFACE.shadowMd,
                      opacity,
                      transform: `translateY(${interpolate(pop, [0, 1], [18, 0])}px) scale(${interpolate(pop, [0, 1], [0.92, 1])})`,
                    }}
                  >
                    <SparkStarIcon size={24} color={item.accent} />
                    <span
                      style={{
                        fontSize: 26,
                        fontWeight: 800,
                        color: '#f8fafc',
                        letterSpacing: '-0.015em',
                      }}
                    >
                      {item.text}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};
