import React from 'react';
import {
  AbsoluteFill,
  Sequence,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import {
  VT3_SEC1_TO_SEC2_FRAMES,
  VT3_TIMINGS,
  VT3_TOTAL_FRAMES,
} from './vt3Data.js';
import {
  VT3FlatGridBackground,
  VT3MasterAudioProvider,
  VT3SfxWhoosh,
  VT3_SURFACE,
} from './VT3Shared.jsx';
import { Section1Hook } from './Section1Hook.jsx';
import { Section2MarketGap } from './Section2MarketGap.jsx';
import { Section3Reveal } from './Section3Reveal.jsx';
import { Section4SameWorkflow } from './Section4SameWorkflow.jsx';
import { Section5OutsideChatLoop } from './Section5OutsideChatLoop.jsx';

const SLIDE_SPRING_CONFIG = { damping: 18, stiffness: 175, mass: 0.78 };

const SlidingLayer = ({
  durationInFrames,
  hasEnterSlide = false,
  hasExitSlide = false,
  children,
}) => {
  const localFrame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const tFrames = VT3_TIMINGS.transitionFrames;

  const enterProgress = hasEnterSlide
    ? spring({
        frame: Math.max(0, localFrame),
        fps,
        config: SLIDE_SPRING_CONFIG,
      })
    : 1;
  const enterX = hasEnterSlide
    ? interpolate(enterProgress, [0, 1], [1080, 0])
    : 0;

  const exitStart = durationInFrames - tFrames;
  const exitProgress =
    hasExitSlide && localFrame >= exitStart
      ? spring({
          frame: Math.max(0, localFrame - exitStart),
          fps,
          config: SLIDE_SPRING_CONFIG,
        })
      : 0;
  const exitX = hasExitSlide
    ? interpolate(exitProgress, [0, 1], [0, -1080])
    : 0;

  return (
    <AbsoluteFill style={{ transform: `translateX(${enterX + exitX}px)` }}>
      {children}
    </AbsoluteFill>
  );
};

export const VT3Section1 = () => <Section1Hook />;
export const VT3Section2 = () => <Section2MarketGap />;
export const VT3Section3 = () => <Section3Reveal />;
export const VT3Section4 = () => <Section4SameWorkflow />;
export const VT3Section5 = () => <Section5OutsideChatLoop />;

export const VT3PreviewSec1ToSec2 = () => {
  const s1 = VT3_TIMINGS.section1;
  const s2 = VT3_TIMINGS.section2;

  return (
    <VT3MasterAudioProvider totalFrames={VT3_SEC1_TO_SEC2_FRAMES}>
      <AbsoluteFill
        style={{
          backgroundColor: VT3_SURFACE.canvas,
          overflow: 'hidden',
        }}
      >
        <VT3FlatGridBackground />
        <VT3SfxWhoosh from={s2.from} />

        <Sequence from={s1.from} durationInFrames={s1.durationInFrames}>
          <SlidingLayer durationInFrames={s1.durationInFrames} hasExitSlide>
            <Section1Hook showBackground={false} />
          </SlidingLayer>
        </Sequence>

        <Sequence from={s2.from} durationInFrames={s2.durationInFrames}>
          <SlidingLayer durationInFrames={s2.durationInFrames} hasEnterSlide>
            <Section2MarketGap showBackground={false} />
          </SlidingLayer>
        </Sequence>
      </AbsoluteFill>
    </VT3MasterAudioProvider>
  );
};

export const VT3FullVideo = () => {
  const s1 = VT3_TIMINGS.section1;
  const s2 = VT3_TIMINGS.section2;
  const s3 = VT3_TIMINGS.section3;
  const s4 = VT3_TIMINGS.section4;
  const s5 = VT3_TIMINGS.section5;

  return (
    <VT3MasterAudioProvider totalFrames={VT3_TOTAL_FRAMES}>
      <AbsoluteFill
        style={{
          backgroundColor: VT3_SURFACE.canvas,
          overflow: 'hidden',
        }}
      >
        <VT3FlatGridBackground />

        {/* Transition Whoosh SFX at every horizontal slide boundary */}
        <VT3SfxWhoosh from={s2.from} />
        <VT3SfxWhoosh from={s3.from} />
        <VT3SfxWhoosh from={s4.from} />
        <VT3SfxWhoosh from={s5.from} />

        <Sequence from={s1.from} durationInFrames={s1.durationInFrames}>
          <SlidingLayer durationInFrames={s1.durationInFrames} hasExitSlide>
            <Section1Hook showBackground={false} />
          </SlidingLayer>
        </Sequence>

        <Sequence from={s2.from} durationInFrames={s2.durationInFrames}>
          <SlidingLayer
            durationInFrames={s2.durationInFrames}
            hasEnterSlide
            hasExitSlide
          >
            <Section2MarketGap showBackground={false} />
          </SlidingLayer>
        </Sequence>

        <Sequence from={s3.from} durationInFrames={s3.durationInFrames}>
          <SlidingLayer
            durationInFrames={s3.durationInFrames}
            hasEnterSlide
            hasExitSlide
          >
            <Section3Reveal showBackground={false} />
          </SlidingLayer>
        </Sequence>

        <Sequence from={s4.from} durationInFrames={s4.durationInFrames}>
          <SlidingLayer
            durationInFrames={s4.durationInFrames}
            hasEnterSlide
            hasExitSlide
          >
            <Section4SameWorkflow showBackground={false} />
          </SlidingLayer>
        </Sequence>

        <Sequence from={s5.from} durationInFrames={s5.durationInFrames}>
          <SlidingLayer durationInFrames={s5.durationInFrames} hasEnterSlide>
            <Section5OutsideChatLoop showBackground={false} />
          </SlidingLayer>
        </Sequence>
      </AbsoluteFill>
    </VT3MasterAudioProvider>
  );
};
