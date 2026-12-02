import React from 'react';
import { AbsoluteFill, OffthreadVideo, staticFile } from 'remotion';
import { BackgroundCanvas } from '../../components/legacy/BackgroundCanvas.jsx';
import {
  GuideCaptions,
  GuideSectionAudio,
  GuideStandaloneBgm,
} from './GuideContext.jsx';
import { GUIDE_SECTIONS, GUIDE_TIMINGS } from './guideData.js';

export const Section1Intro = ({ withBgm = false }) => {
  const { videoSrc, playbackRate } = GUIDE_TIMINGS.section1;
  const { audio, captions } = GUIDE_SECTIONS.section1;

  return (
    <AbsoluteFill style={{ backgroundColor: '#06050d' }}>
      <BackgroundCanvas />
      <GuideStandaloneBgm withBgm={withBgm} />
      <GuideSectionAudio audio={audio} />

      {videoSrc ? (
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
      ) : (
        <AbsoluteFill
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 18,
            color: '#f8fafc',
            textAlign: 'center',
            padding: 80,
          }}
        >
          <div
            style={{
              fontSize: 22,
              fontWeight: 700,
              letterSpacing: '0.14em',
              color: '#38bdf8',
              textTransform: 'uppercase',
            }}
          >
            AI ARTIFACTS · INSTALLATION GUIDE (16:9)
          </div>
          <div
            style={{
              fontSize: 54,
              fontWeight: 800,
              letterSpacing: '-0.02em',
            }}
          >
            Section 1 — Intro & Overview
          </div>
          <div
            style={{
              fontSize: 24,
              color: '#94a3b8',
              fontFamily: "'JetBrains Mono', Consolas, monospace",
            }}
          >
            Drop audio at public/installation-guide/audio/en/sec1.mp3
          </div>
        </AbsoluteFill>
      )}

      <GuideCaptions captions={captions} />
    </AbsoluteFill>
  );
};
