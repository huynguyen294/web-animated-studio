import React, { createContext, useContext } from 'react';
import {
  Audio,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { GUIDE_BGM } from './guideData.js';

const GuideContext = createContext({
  hasProvider: false,
  withBgm: false,
});

export const GuideBackgroundMusic = ({
  audio = GUIDE_BGM,
  frameOffset = 0,
}) => {
  const { fps } = useVideoConfig();

  if (!audio?.src) {
    return null;
  }

  const baseVolume = audio.volume ?? 0.04;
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

export const GuideProvider = ({
  withBgm = false,
  frameOffset = 0,
  children,
}) => {
  return (
    <GuideContext.Provider value={{ hasProvider: true, withBgm }}>
      {withBgm && (
        <GuideBackgroundMusic audio={GUIDE_BGM} frameOffset={frameOffset} />
      )}
      {children}
    </GuideContext.Provider>
  );
};

export const GuideStandaloneBgm = ({ frameOffset = 0, withBgm = false }) => {
  const { hasProvider } = useContext(GuideContext);
  if (hasProvider || !withBgm) {
    return null;
  }
  return <GuideBackgroundMusic audio={GUIDE_BGM} frameOffset={frameOffset} />;
};

export const GuideSectionAudio = ({ audio, frameOffset = 0 }) => {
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

export const GuideCaptions = ({ captions = [] }) => {
  const frame = useCurrentFrame();

  if (!captions.length) {
    return null;
  }

  let currentCaption = captions.find(
    (c) => frame >= c.start && frame < c.end
  );
  if (!currentCaption) {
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
  const accent = currentCaption.accent || '#38bdf8';

  const boxOpacity = interpolate(elapsed, [0, 8], [0.45, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <div
      style={{
        position: 'absolute',
        bottom: 24,
        left: currentCaption.leftOffset ?? 120,
        right: currentCaption.rightOffset ?? 120,
        display: 'flex',
        justifyContent: 'center',
        zIndex: 30,
      }}
    >
      <div
        style={{
          maxWidth: 1520,
          padding: '12px 26px',
          borderRadius: 14,
          backgroundColor: 'rgba(10, 12, 22, 0.84)',
          backdropFilter: 'blur(12px)',
          WebkitBackdropFilter: 'blur(12px)',
          border: '1px solid rgba(148, 163, 184, 0.18)',
          boxShadow: '0 12px 32px rgba(0, 0, 0, 0.55)',
          textAlign: 'center',
          opacity: boxOpacity,
        }}
      >
        <p
          style={{
            margin: 0,
            fontSize: words.length > 15 ? 28 : 30,
            lineHeight: 1.35,
            fontWeight: 700,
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
                    : 'rgba(203, 213, 225, 0.45)',
                  textShadow: isCurrent ? `0 0 14px ${accent}55` : 'none',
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
