import React from 'react';
import {
  AbsoluteFill,
  OffthreadVideo,
  interpolate,
  staticFile,
  useCurrentFrame,
} from 'remotion';
import { VT2_SECTIONS, VT2_TIMINGS } from './vt2Data.js';
import {
  VT2Captions,
  VT2Header,
  VT2SectionAudio,
  VT2StandaloneBgm,
} from './VT2Context.jsx';

export const Section2KeepContext = () => {
  const frame = useCurrentFrame();
  const timing = VT2_TIMINGS.section2;
  const sec = VT2_SECTIONS.section2;

  const sectionFadeIn = interpolate(frame, [0, 8], [0, 1], {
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
      <VT2StandaloneBgm />
      <VT2SectionAudio audio={sec.audio} />

      <div style={{ position: 'absolute', inset: 0, opacity: sectionFadeIn }}>
        <OffthreadVideo
          src={staticFile(timing.videoSrc)}
          playbackRate={timing.playbackRate}
          muted
          style={{
            width: 1080,
            height: 1920,
            objectFit: 'cover',
            display: 'block',
          }}
        />

        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            height: 320,
            background:
              'linear-gradient(to bottom, rgba(6,5,13,0.93) 0%, rgba(6,5,13,0.68) 52%, rgba(6,5,13,0) 100%)',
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
            height: 520,
            background:
              'linear-gradient(to top, rgba(6,5,13,0.95) 0%, rgba(6,5,13,0.72) 55%, rgba(6,5,13,0) 100%)',
            pointerEvents: 'none',
            zIndex: 10,
          }}
        />

        <VT2Header headerPhases={sec.headerPhases} />
        <VT2Captions captions={sec.captions} />
      </div>
    </AbsoluteFill>
  );
};
