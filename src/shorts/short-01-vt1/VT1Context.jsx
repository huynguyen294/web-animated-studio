import React, { createContext, useContext } from 'react';
import {
  Audio,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { VT1_BGM } from './vt1Data.js';

const VT1Context = createContext({
  hasProvider: false,
  withBgm: false,
});

export const VT1BackgroundMusic = ({ audio = VT1_BGM, frameOffset = 0 }) => {
  const { fps } = useVideoConfig();

  if (!audio?.src) {
    return null;
  }

  const baseVolume = audio.volume ?? 0.02;
  const fadeInFrames = audio.fadeInFrames ?? 30;
  const startOffsetFrames = Math.round((audio.startFromSeconds ?? 0) * fps);
  const endOffsetFrames =
    audio.endAtSeconds !== undefined
      ? Math.round(audio.endAtSeconds * fps)
      : undefined;
  const loopSpan =
    endOffsetFrames !== undefined && endOffsetFrames > startOffsetFrames
      ? endOffsetFrames - startOffsetFrames
      : undefined;
  const effectiveFrameOffset =
    loopSpan !== undefined ? frameOffset % loopSpan : frameOffset;

  return (
    <Audio
      src={staticFile(audio.src)}
      loop
      trimBefore={startOffsetFrames + effectiveFrameOffset}
      trimAfter={endOffsetFrames}
      volume={(f) =>
        fadeInFrames > 0
          ? interpolate(f, [0, fadeInFrames], [0, baseVolume], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            })
          : baseVolume
      }
    />
  );
};

export const VT1Provider = ({
  withBgm = false,
  frameOffset = 0,
  children,
}) => {
  return (
    <VT1Context.Provider value={{ hasProvider: true, withBgm }}>
      {withBgm && (
        <VT1BackgroundMusic audio={VT1_BGM} frameOffset={frameOffset} />
      )}
      {children}
    </VT1Context.Provider>
  );
};

export const VT1StandaloneBgm = ({ frameOffset = 0, withBgm = false }) => {
  const { hasProvider } = useContext(VT1Context);
  if (hasProvider || !withBgm) {
    return null;
  }
  return <VT1BackgroundMusic audio={VT1_BGM} frameOffset={frameOffset} />;
};

export const VT1SectionAudio = ({ audio, frameOffset = 0 }) => {
  if (!audio?.src) {
    return null;
  }

  const playbackRate = audio.playbackRate ?? 1;

  return (
    <Audio
      src={staticFile(audio.src)}
      playbackRate={playbackRate}
      trimBefore={Math.round(frameOffset * playbackRate)}
    />
  );
};

export const VT1Header = ({ headerPhases }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const headerPhase =
    headerPhases.find((p) => frame >= p.start && frame < p.end) ||
    headerPhases[headerPhases.length - 1];

  const localFrame = Math.max(0, frame - headerPhase.start);
  const enter = spring({
    frame: localFrame,
    fps,
    config: { damping: 15, stiffness: 135, mass: 0.75 },
  });

  const translateY = interpolate(enter, [0, 1], [16, 0]);
  const blurPx = interpolate(localFrame, [0, 9], [6, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const opacity = interpolate(localFrame, [0, 7], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <div
      style={{
        position: 'absolute',
        top: 52,
        left: 48,
        right: 48,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        textAlign: 'center',
        transform: `translateY(${translateY}px)`,
        filter: `blur(${blurPx}px)`,
        opacity,
        zIndex: 20,
      }}
    >
      <div
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: 12,
          padding: '8px 22px',
          borderRadius: 9999,
          backgroundColor: 'rgba(10, 12, 22, 0.78)',
          backdropFilter: 'blur(12px)',
          WebkitBackdropFilter: 'blur(12px)',
          border: `1.5px solid ${headerPhase.accent}55`,
          boxShadow: `0 8px 24px rgba(0, 0, 0, 0.4), 0 0 20px ${headerPhase.accent}25`,
          marginBottom: 14,
        }}
      >
        <span
          style={{
            width: 10,
            height: 10,
            borderRadius: '9999px',
            backgroundColor: headerPhase.accent,
            boxShadow: `0 0 10px ${headerPhase.accent}`,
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
          AI ARTIFACTS
        </span>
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

      <div
        style={{
          fontSize: 50,
          fontWeight: 900,
          lineHeight: 1.1,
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
  );
};

export const VT1Captions = ({ captions = [] }) => {
  const frame = useCurrentFrame();

  if (!captions.length) {
    return null;
  }

  let currentCaption = captions.find(
    (c) => frame >= c.start && frame < c.end
  );
  if (!currentCaption) {
    // Hold the latest started caption smoothly through short inter-sentence pauses
    const started = captions.filter((c) => frame >= c.start);
    currentCaption = started[started.length - 1] || captions[0];
  }

  const words = currentCaption.text ? currentCaption.text.split(' ') : [];
  if (!words.length) {
    return null;
  }

  const duration = Math.max(1, currentCaption.end - currentCaption.start);
  const elapsed = Math.max(0, frame - currentCaption.start);
  const progress = Math.min(1, elapsed / (duration * 0.9));
  const activeWordCount = Math.max(1, Math.ceil(progress * words.length));

  const accent =
    currentCaption.readyAt && frame >= currentCaption.readyAt
      ? currentCaption.readyAccent
      : currentCaption.accent;

  const boxOpacity = interpolate(elapsed, [0, 8], [0.45, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <div
      style={{
        position: 'absolute',
        bottom: 330,
        left: 54,
        right: 54,
        display: 'flex',
        justifyContent: 'center',
        zIndex: 30,
      }}
    >
      <div
        style={{
          maxWidth: 960,
          padding: '18px 28px',
          borderRadius: 22,
          backgroundColor: 'rgba(10, 12, 22, 0.82)',
          backdropFilter: 'blur(14px)',
          WebkitBackdropFilter: 'blur(14px)',
          border: '1px solid rgba(148, 163, 184, 0.16)',
          boxShadow: '0 16px 40px rgba(0, 0, 0, 0.55)',
          textAlign: 'center',
          opacity: boxOpacity,
        }}
      >
        <p
          style={{
            margin: 0,
            fontSize: words.length > 18 ? 33 : 36,
            lineHeight: 1.38,
            fontWeight: 800,
            letterSpacing: '-0.01em',
          }}
        >
          {words.map((word, idx) => {
            const isActive = idx < activeWordCount;
            const isCurrent = idx === activeWordCount - 1;

            return (
              <span
                key={`${currentCaption.start}-${idx}`}
                style={{
                  color: isCurrent
                    ? accent
                    : isActive
                    ? '#ffffff'
                    : 'rgba(203, 213, 225, 0.42)',
                  textShadow: isCurrent ? `0 0 16px ${accent}66` : 'none',
                  display: 'inline-block',
                  marginRight: idx === words.length - 1 ? 0 : 9,
                }}
              >
                {word}
              </span>
            );
          })}
        </p>
      </div>
    </div>
  );
};
