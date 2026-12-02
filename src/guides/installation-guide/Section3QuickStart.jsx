import React from 'react';
import {
  AbsoluteFill,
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

const GENERAL_FEEDBACK_HIGHLIGHT = {
  start: 753,
  end: 868,
  box: { left: 696, top: 166, width: 176, height: 48 },
  accent: '#fbbf24',
  label: 'GENERAL FEEDBACK',
};

const GeneralFeedbackHighlight = ({ frame }) => {
  const { start, end, box, accent, label } = GENERAL_FEEDBACK_HIGHLIGHT;
  if (frame < start || frame > end) {
    return null;
  }

  const fadeIn = interpolate(frame, [start, start + 8], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const fadeOut = interpolate(frame, [end - 8, end], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const opacity = Math.min(fadeIn, fadeOut);

  return (
    <div
      style={{
        position: 'absolute',
        left: box.left,
        top: box.top,
        width: box.width,
        height: box.height,
        borderRadius: 6,
        border: `3px solid ${accent}`,
        boxShadow: 'none',
        opacity,
        pointerEvents: 'none',
        zIndex: 20,
      }}
    >
      <div
        style={{
          position: 'absolute',
          top: -28,
          left: 0,
          padding: '3px 9px',
          borderRadius: 4,
          backgroundColor: 'rgba(10, 12, 22, 0.94)',
          border: `1.5px solid ${accent}`,
          color: accent,
          fontSize: 12,
          fontWeight: 800,
          letterSpacing: '0.08em',
          whiteSpace: 'nowrap',
          fontFamily: "'JetBrains Mono', Consolas, monospace",
          boxShadow: 'none',
        }}
      >
        {label}
      </div>
    </div>
  );
};

export const Section3QuickStart = ({ withBgm = false }) => {
  const frame = useCurrentFrame();
  const { videoSrc, playbackRate } = GUIDE_TIMINGS.section3;
  const { audio, captions } = GUIDE_SECTIONS.section3;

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

      <GeneralFeedbackHighlight frame={frame} />
      <GuideCaptions captions={captions} />
    </AbsoluteFill>
  );
};
