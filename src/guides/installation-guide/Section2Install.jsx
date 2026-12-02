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

const TOAST_HIGHLIGHTS = [
  {
    start: 316,
    end: 509,
    box: { left: 4, top: 970, width: 534, height: 104 },
    accent: '#38bdf8',
    label: 'RUN INSTALLER',
  },
  {
    start: 907,
    end: 1054,
    box: { left: 4, top: 894, width: 534, height: 180 },
    accent: '#34d399',
    label: 'RELOAD WINDOW',
  },
];

const ToastHighlightOverlay = ({ frame }) => {
  const active = TOAST_HIGHLIGHTS.find(
    (t) => frame >= t.start && frame <= t.end
  );
  if (!active) {
    return null;
  }

  const fadeIn = interpolate(frame, [active.start, active.start + 10], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const fadeOut = interpolate(frame, [active.end - 8, active.end], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const opacity = Math.min(fadeIn, fadeOut);

  return (
    <div
      style={{
        position: 'absolute',
        left: active.box.left,
        top: active.box.top,
        width: active.box.width,
        height: active.box.height,
        borderRadius: 6,
        border: `3px solid ${active.accent}`,
        boxShadow: 'none',
        opacity,
        pointerEvents: 'none',
        zIndex: 20,
      }}
    >
      <div
        style={{
          position: 'absolute',
          top: -30,
          left: 8,
          padding: '4px 10px',
          borderRadius: 4,
          backgroundColor: 'rgba(10, 12, 22, 0.94)',
          border: `1.5px solid ${active.accent}`,
          color: active.accent,
          fontSize: 13,
          fontWeight: 800,
          letterSpacing: '0.08em',
          fontFamily: "'JetBrains Mono', Consolas, monospace",
          boxShadow: 'none',
        }}
      >
        {active.label}
      </div>
    </div>
  );
};

export const Section2Install = ({ withBgm = false }) => {
  const frame = useCurrentFrame();
  const { videoSrc, playbackRate } = GUIDE_TIMINGS.section2;
  const { audio, captions } = GUIDE_SECTIONS.section2;

  const zoomIn = interpolate(frame, [20, 95], [1, 1.4], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const zoomOut = interpolate(frame, [250, 312], [1.4, 1], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const scale = frame < 250 ? zoomIn : zoomOut;

  return (
    <AbsoluteFill style={{ backgroundColor: '#06050d', overflow: 'hidden' }}>
      <BackgroundCanvas />
      <GuideStandaloneBgm withBgm={withBgm} />
      <GuideSectionAudio audio={audio} />

      <AbsoluteFill
        style={{
          transform: `scale(${scale})`,
          transformOrigin: '0% 2%',
        }}
      >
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

      <ToastHighlightOverlay frame={frame} />
      <GuideCaptions captions={captions} />
    </AbsoluteFill>
  );
};
