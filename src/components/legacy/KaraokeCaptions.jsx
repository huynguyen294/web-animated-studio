import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';

const CAPTION_PHRASES = [
  {
    start: 0,
    end: 120,
    accent: '#38bdf8',
    text: 'My AI opens a rendered preview page outside the chat',
  },
  {
    start: 120,
    end: 240,
    accent: '#38bdf8',
    text: 'so I can comment on exact sections',
  },
  {
    start: 240,
    end: 360,
    accent: '#38bdf8',
    text: 'and refine the plan in place—no cramped scrolling, no broken review flow after 2–3 chat replies, and no losing the plan in chat history.',
  },
  {
    start: 360,
    end: 480,
    accent: '#34d399',
    text: 'And because the plan lives outside the chat, the AI can read and execute directly from one complete, finalized plan.',
  },
];

export const KaraokeCaptions = ({
  frameOffset = 0,
  phrases = CAPTION_PHRASES,
}) => {
  const rawFrame = useCurrentFrame();
  const frame = rawFrame + frameOffset;

  const phrase =
    phrases.find((p) => frame >= p.start && frame < p.end) ||
    phrases[phrases.length - 1];

  const words = phrase.text.split(' ');
  const duration = phrase.end - phrase.start;
  const elapsed = Math.max(0, frame - phrase.start);
  const progress = Math.min(1, elapsed / (duration * 0.9));
  const activeWordCount = Math.max(1, Math.ceil(progress * words.length));

  const boxOpacity = interpolate(elapsed, [0, 8], [0.4, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <div
      style={{
        position: 'absolute',
        bottom: 120,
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
          opacity: boxOpacity,
        }}
      >
        <p
          style={{
            margin: 0,
            fontSize: words.length > 16 ? 31 : 35,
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
                key={`${phrase.start}-${idx}`}
                style={{
                  color: isCurrent
                    ? phrase.accent
                    : isActive
                    ? '#ffffff'
                    : 'rgba(203, 213, 225, 0.42)',
                  marginRight: idx === words.length - 1 ? 0 : 9,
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
  );
};
