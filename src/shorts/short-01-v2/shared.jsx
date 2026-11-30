import React from 'react';
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';

export const MinimalBackdrop = ({
  slideLabel = '01 / 08',
  totalFrames = 300,
  accent = '#ec4899',
}) => {
  const frame = useCurrentFrame();
  const progressPct = Math.min(100, Math.max(0, (frame / totalFrames) * 100));

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#070410',
        backgroundImage: `radial-gradient(circle at 50% 34%, #170b2e 0%, #090514 58%, #040208 100%)`,
        overflow: 'hidden',
        fontFamily:
          "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
      }}
    >
      {/* Soft center ambient glow */}
      <div
        style={{
          position: 'absolute',
          top: '28%',
          left: '50%',
          width: 820,
          height: 820,
          transform: 'translate(-50%, -50%)',
          background: `radial-gradient(circle, ${accent}1a 0%, transparent 68%)`,
          pointerEvents: 'none',
        }}
      />

      {/* Minimal top-left slide counter */}
      <div
        style={{
          position: 'absolute',
          top: 66,
          left: 58,
          fontFamily: "'JetBrains Mono', Consolas, monospace",
          fontSize: 20,
          fontWeight: 700,
          letterSpacing: '0.08em',
          color: 'rgba(226, 232, 240, 0.42)',
        }}
      >
        {slideLabel}
      </div>

      {/* Subtle bottom progress bar */}
      <div
        style={{
          position: 'absolute',
          bottom: 52,
          left: 96,
          right: 96,
          height: 3,
          borderRadius: 9999,
          backgroundColor: 'rgba(255, 255, 255, 0.08)',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            width: `${progressPct}%`,
            height: '100%',
            borderRadius: 9999,
            background: `linear-gradient(90deg, ${accent}, #a855f7)`,
          }}
        />
      </div>
    </AbsoluteFill>
  );
};

export const InlineTitle = ({
  whiteText,
  accentText,
  accent = '#ec4899',
  enterFrame = 0,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const local = Math.max(0, frame - enterFrame);

  const pop = spring({
    frame: local,
    fps,
    config: { damping: 15, stiffness: 135, mass: 0.75 },
  });
  const blurPx = interpolate(local, [0, 10], [8, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const opacity = interpolate(local, [0, 8], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <div
      style={{
        textAlign: 'center',
        marginBottom: 46,
        transform: `translateY(${interpolate(pop, [0, 1], [18, 0])}px)`,
        filter: `blur(${blurPx}px)`,
        opacity,
      }}
    >
      <span
        style={{
          fontSize: 54,
          fontWeight: 900,
          letterSpacing: '-0.025em',
          color: '#f8fafc',
        }}
      >
        {whiteText}{' '}
      </span>
      <span
        style={{
          fontSize: 54,
          fontWeight: 900,
          letterSpacing: '-0.025em',
          color: accent,
          textShadow: `0 0 28px ${accent}44`,
        }}
      >
        {accentText}
      </span>
    </div>
  );
};

export const ChunkedKaraoke = ({ phrases, defaultAccent = '#ec4899' }) => {
  const frame = useCurrentFrame();

  const activePhrase =
    phrases.find((p) => frame >= p.start && frame < p.end) ||
    phrases[phrases.length - 1];

  const allWords = activePhrase.text.split(' ');
  const chunkSize = 3;
  const chunks = [];
  for (let i = 0; i < allWords.length; i += chunkSize) {
    chunks.push(allWords.slice(i, i + chunkSize));
  }

  const phraseDuration = Math.max(1, activePhrase.end - activePhrase.start);
  const phraseElapsed = Math.max(0, frame - activePhrase.start);
  const phraseProgress = Math.min(0.999, phraseElapsed / phraseDuration);

  const wordIndexGlobal = Math.min(
    allWords.length - 1,
    Math.floor(phraseProgress * allWords.length)
  );
  const currentChunkIndex = Math.floor(wordIndexGlobal / chunkSize);
  const currentWordInChunk = wordIndexGlobal % chunkSize;
  const activeChunk = chunks[currentChunkIndex] || chunks[0];
  const accent = activePhrase.accent || defaultAccent;

  return (
    <div
      style={{
        position: 'absolute',
        bottom: 225,
        left: 72,
        right: 72,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        textAlign: 'center',
        zIndex: 40,
        pointerEvents: 'none',
      }}
    >
      <div
        style={{
          fontSize: 48,
          fontWeight: 900,
          lineHeight: 1.25,
          letterSpacing: '-0.015em',
          textShadow: '0 6px 24px rgba(0, 0, 0, 0.92), 0 2px 6px rgba(0,0,0,0.85)',
        }}
      >
        {activeChunk.map((word, idx) => {
          const isCurrent = idx === currentWordInChunk;
          return (
            <span
              key={`${activePhrase.start}-${currentChunkIndex}-${idx}`}
              style={{
                color: isCurrent ? accent : '#ffffff',
                marginRight: idx === activeChunk.length - 1 ? 0 : 14,
                display: 'inline-block',
              }}
            >
              {word}
            </span>
          );
        })}
      </div>
    </div>
  );
};
