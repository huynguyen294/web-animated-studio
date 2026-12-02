import React from 'react';
import {
  AbsoluteFill,
  Easing,
  OffthreadVideo,
  interpolate,
  staticFile,
  useCurrentFrame,
} from 'remotion';
import { BackgroundCanvas } from '../../components/legacy/BackgroundCanvas.jsx';
import {
  GuideCaptions,
  GuideSectionAudio,
  GuideStandaloneBgm,
} from './GuideContext.jsx';
import { GUIDE_SECTIONS, GUIDE_TIMINGS } from './guideData.js';

const TROUBLESHOOT_HIGHLIGHTS = [
  {
    start: 340,
    end: 445,
    accent: '#34d399',
    boxes: [
      {
        left: 610,
        top: 452,
        width: 950,
        height: 64,
        label: 'MCP ENABLED',
      },
    ],
  },
  {
    start: 850,
    end: 955,
    accent: '#fbbf24',
    boxes: [
      {
        left: 606,
        top: 44,
        width: 708,
        height: 34,
        label: 'COPY MCP CONFIG',
        badgeRight: true,
      },
    ],
  },
  {
    start: 1090,
    end: 1245,
    accent: '#38bdf8',
    boxes: [
      {
        left: 240,
        top: 66,
        width: 740,
        height: 48,
        label: '~/.agents/skills/',
      },
    ],
  },
  {
    start: 1465,
    end: 1675,
    accent: '#34d399',
    boxes: [
      {
        left: 376,
        top: 478,
        width: 1054,
        height: 46,
        label: 'SKILL 1 · create-review-artifact',
        badgeRight: true,
      },
      {
        left: 376,
        top: 732,
        width: 1054,
        height: 46,
        label: 'SKILL 2 · work-session',
        badgeRight: true,
      },
    ],
  },
];

const TroubleshootBridgeCard = ({ frame }) => {
  if (frame > 194) {
    return null;
  }

  const cardFadeOut = interpolate(frame, [178, 194], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const pillsReveal = interpolate(frame, [52, 72], [0, 1], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const pillsY = interpolate(pillsReveal, [0, 1], [18, 0]);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#06050d',
        opacity: cardFadeOut,
        zIndex: 15,
      }}
    >
      <BackgroundCanvas />
      <AbsoluteFill
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          paddingBottom: 110,
          paddingLeft: 120,
          paddingRight: 120,
          textAlign: 'center',
        }}
      >
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 12,
            padding: '10px 22px',
            borderRadius: 9999,
            backgroundColor: 'rgba(10, 12, 22, 0.85)',
            border: '1.5px solid rgba(251, 191, 36, 0.5)',
            marginBottom: 26,
          }}
        >
          <span
            style={{
              width: 10,
              height: 10,
              borderRadius: '9999px',
              backgroundColor: '#fbbf24',
            }}
          />
          <span
            style={{
              fontSize: 18,
              fontWeight: 800,
              letterSpacing: '0.12em',
              color: '#fbbf24',
              fontFamily: "'JetBrains Mono', Consolas, monospace",
            }}
          >
            BONUS · TROUBLESHOOTING
          </span>
        </div>

        <div
          style={{
            fontSize: 68,
            fontWeight: 900,
            lineHeight: 1.08,
            letterSpacing: '-0.025em',
            color: '#f8fafc',
            marginBottom: 18,
          }}
        >
          Can&apos;t Open an Artifact?
        </div>

        <div
          style={{
            fontSize: 28,
            fontWeight: 500,
            lineHeight: 1.38,
            color: '#cbd5e1',
            marginBottom: 42,
          }}
        >
          Check two things in your AI client — or configure them manually.
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'stretch',
            justifyContent: 'center',
            gap: 24,
            opacity: pillsReveal,
            transform: `translateY(${pillsY}px)`,
          }}
        >
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'flex-start',
              gap: 8,
              padding: '20px 28px',
              borderRadius: 14,
              backgroundColor: 'rgba(15, 23, 42, 0.78)',
              border: '1.5px solid rgba(56, 189, 248, 0.45)',
              minWidth: 340,
              textAlign: 'left',
            }}
          >
            <span
              style={{
                fontSize: 14,
                fontWeight: 800,
                letterSpacing: '0.1em',
                color: '#38bdf8',
                fontFamily: "'JetBrains Mono', Consolas, monospace",
              }}
            >
              01 · MCP SERVER
            </span>
            <span
              style={{
                fontSize: 24,
                fontWeight: 700,
                color: '#f8fafc',
                fontFamily: "'JetBrains Mono', Consolas, monospace",
              }}
            >
              ai_artifacts
            </span>
          </div>

          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'flex-start',
              gap: 8,
              padding: '20px 28px',
              borderRadius: 14,
              backgroundColor: 'rgba(15, 23, 42, 0.78)',
              border: '1.5px solid rgba(52, 211, 153, 0.45)',
              minWidth: 460,
              textAlign: 'left',
            }}
          >
            <span
              style={{
                fontSize: 14,
                fontWeight: 800,
                letterSpacing: '0.1em',
                color: '#34d399',
                fontFamily: "'JetBrains Mono', Consolas, monospace",
              }}
            >
              02 · AGENT SKILLS
            </span>
            <span
              style={{
                fontSize: 24,
                fontWeight: 700,
                color: '#f8fafc',
                fontFamily: "'JetBrains Mono', Consolas, monospace",
              }}
            >
              create-review-artifact &amp; work-session
            </span>
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

const TroubleshootHighlightOverlay = ({ frame }) => {
  const active = TROUBLESHOOT_HIGHLIGHTS.find(
    (item) => frame >= item.start && frame <= item.end
  );
  if (!active) {
    return null;
  }

  const fadeIn = interpolate(frame, [active.start, active.start + 8], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const fadeOut = interpolate(frame, [active.end - 8, active.end], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const opacity = Math.min(fadeIn, fadeOut);

  return (
    <>
      {active.boxes.map((box) => (
        <div
          key={box.label}
          style={{
            position: 'absolute',
            left: box.left,
            top: box.top,
            width: box.width,
            height: box.height,
            borderRadius: 6,
            border: `3px solid ${active.accent}`,
            boxShadow: 'none',
            opacity,
            pointerEvents: 'none',
            zIndex: 12,
          }}
        >
          <div
            style={{
              position: 'absolute',
              top: -28,
              ...(box.badgeRight ? { right: 0 } : { left: 0 }),
              padding: '3px 9px',
              borderRadius: 4,
              backgroundColor: 'rgba(10, 12, 22, 0.94)',
              border: `1.5px solid ${active.accent}`,
              color: active.accent,
              fontSize: 12,
              fontWeight: 800,
              letterSpacing: '0.08em',
              whiteSpace: 'nowrap',
              fontFamily: "'JetBrains Mono', Consolas, monospace",
              boxShadow: 'none',
            }}
          >
            {box.label}
          </div>
        </div>
      ))}
    </>
  );
};

export const Section4Troubleshoot = ({ withBgm = false }) => {
  const frame = useCurrentFrame();
  const { videoSrc, playbackRate } = GUIDE_TIMINGS.section4;
  const { audio, captions } = GUIDE_SECTIONS.section4;

  return (
    <AbsoluteFill style={{ backgroundColor: '#06050d' }}>
      <BackgroundCanvas />
      <GuideStandaloneBgm withBgm={withBgm} />
      <GuideSectionAudio audio={audio} />

      <AbsoluteFill>
        <OffthreadVideo
          src={staticFile(videoSrc)}
          playbackRate={playbackRate ?? 1}
          muted
          style={{
            width: 1920,
            height: 1080,
            objectFit: 'contain',
          }}
        />
      </AbsoluteFill>

      <TroubleshootHighlightOverlay frame={frame} />
      <TroubleshootBridgeCard frame={frame} />
      <GuideCaptions captions={captions} />
    </AbsoluteFill>
  );
};
