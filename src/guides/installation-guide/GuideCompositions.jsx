import React from 'react';
import {
  AbsoluteFill,
  Easing,
  Sequence,
  interpolate,
  useCurrentFrame,
} from 'remotion';
import { GuideProvider } from './GuideContext.jsx';
import { GUIDE_TIMINGS, GUIDE_TRANSITION_FRAMES } from './guideData.js';
import { Section1Intro } from './Section1Intro.jsx';
import { Section2Install } from './Section2Install.jsx';
import { Section3QuickStart } from './Section3QuickStart.jsx';
import { Section4Troubleshoot } from './Section4Troubleshoot.jsx';
import { Section5Outro } from './Section5Outro.jsx';

const withGuideProvider = (Component) => ({
  withBgm = false,
  frameOffset = 0,
}) => (
  <GuideProvider withBgm={withBgm} frameOffset={frameOffset}>
    <Component />
  </GuideProvider>
);

export const GuideSection1 = withGuideProvider(Section1Intro);
export const GuideSection2 = withGuideProvider(Section2Install);
export const GuideSection3 = withGuideProvider(Section3QuickStart);
export const GuideSection4 = withGuideProvider(Section4Troubleshoot);
export const GuideSection5 = withGuideProvider(Section5Outro);

const SlidingScene = ({
  durationInFrames,
  transitionFrames,
  slideIn = false,
  slideOut = false,
  children,
}) => {
  const frame = useCurrentFrame();
  let x = 0;

  if (slideIn && frame < transitionFrames) {
    x += interpolate(frame, [0, transitionFrames], [1920, 0], {
      easing: Easing.inOut(Easing.cubic),
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
  }

  const exitStart = durationInFrames - transitionFrames;
  if (slideOut && frame >= exitStart) {
    x += interpolate(frame, [exitStart, durationInFrames], [0, -1920], {
      easing: Easing.inOut(Easing.cubic),
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
  }

  const isEntering = slideIn && frame < transitionFrames;

  return (
    <AbsoluteFill
      style={{
        transform: `translateX(${x}px)`,
        boxShadow: isEntering ? '-24px 0 48px rgba(0, 0, 0, 0.55)' : 'none',
      }}
    >
      {children}
    </AbsoluteFill>
  );
};

export const GuidePreviewSec1ToSec2 = ({ withBgm = false }) => {
  const sec1Dur = GUIDE_TIMINGS.section1.durationInFrames;
  const sec2Dur = GUIDE_TIMINGS.section2.durationInFrames;

  return (
    <GuideProvider withBgm={withBgm}>
      <AbsoluteFill style={{ backgroundColor: '#06050d', overflow: 'hidden' }}>
        <Sequence from={0} durationInFrames={sec1Dur}>
          <SlidingScene
            durationInFrames={sec1Dur}
            transitionFrames={GUIDE_TRANSITION_FRAMES}
            slideOut
          >
            <Section1Intro />
          </SlidingScene>
        </Sequence>

        <Sequence
          from={sec1Dur - GUIDE_TRANSITION_FRAMES}
          durationInFrames={sec2Dur}
        >
          <SlidingScene
            durationInFrames={sec2Dur}
            transitionFrames={GUIDE_TRANSITION_FRAMES}
            slideIn
          >
            <Section2Install />
          </SlidingScene>
        </Sequence>
      </AbsoluteFill>
    </GuideProvider>
  );
};

export const GuidePreviewSec1ToSec3 = ({ withBgm = false }) => {
  const sec1Dur = GUIDE_TIMINGS.section1.durationInFrames;
  const sec2Dur = GUIDE_TIMINGS.section2.durationInFrames;
  const sec3Dur = GUIDE_TIMINGS.section3.durationInFrames;
  const sec2Start = sec1Dur - GUIDE_TRANSITION_FRAMES;
  const sec3Start = sec2Start + sec2Dur - GUIDE_TRANSITION_FRAMES;

  return (
    <GuideProvider withBgm={withBgm}>
      <AbsoluteFill style={{ backgroundColor: '#06050d', overflow: 'hidden' }}>
        <Sequence from={0} durationInFrames={sec1Dur}>
          <SlidingScene
            durationInFrames={sec1Dur}
            transitionFrames={GUIDE_TRANSITION_FRAMES}
            slideOut
          >
            <Section1Intro />
          </SlidingScene>
        </Sequence>

        <Sequence from={sec2Start} durationInFrames={sec2Dur}>
          <SlidingScene
            durationInFrames={sec2Dur}
            transitionFrames={GUIDE_TRANSITION_FRAMES}
            slideIn
            slideOut
          >
            <Section2Install />
          </SlidingScene>
        </Sequence>

        <Sequence from={sec3Start} durationInFrames={sec3Dur}>
          <SlidingScene
            durationInFrames={sec3Dur}
            transitionFrames={GUIDE_TRANSITION_FRAMES}
            slideIn
          >
            <Section3QuickStart />
          </SlidingScene>
        </Sequence>
      </AbsoluteFill>
    </GuideProvider>
  );
};

export const GuidePreviewSec1ToSec4 = ({ withBgm = false }) => {
  const sec1Dur = GUIDE_TIMINGS.section1.durationInFrames;
  const sec2Dur = GUIDE_TIMINGS.section2.durationInFrames;
  const sec3Dur = GUIDE_TIMINGS.section3.durationInFrames;
  const sec4Dur = GUIDE_TIMINGS.section4.durationInFrames;
  const sec2Start = sec1Dur - GUIDE_TRANSITION_FRAMES;
  const sec3Start = sec2Start + sec2Dur - GUIDE_TRANSITION_FRAMES;
  const sec4Start = sec3Start + sec3Dur - GUIDE_TRANSITION_FRAMES;

  return (
    <GuideProvider withBgm={withBgm}>
      <AbsoluteFill style={{ backgroundColor: '#06050d', overflow: 'hidden' }}>
        <Sequence from={0} durationInFrames={sec1Dur}>
          <SlidingScene
            durationInFrames={sec1Dur}
            transitionFrames={GUIDE_TRANSITION_FRAMES}
            slideOut
          >
            <Section1Intro />
          </SlidingScene>
        </Sequence>

        <Sequence from={sec2Start} durationInFrames={sec2Dur}>
          <SlidingScene
            durationInFrames={sec2Dur}
            transitionFrames={GUIDE_TRANSITION_FRAMES}
            slideIn
            slideOut
          >
            <Section2Install />
          </SlidingScene>
        </Sequence>

        <Sequence from={sec3Start} durationInFrames={sec3Dur}>
          <SlidingScene
            durationInFrames={sec3Dur}
            transitionFrames={GUIDE_TRANSITION_FRAMES}
            slideIn
            slideOut
          >
            <Section3QuickStart />
          </SlidingScene>
        </Sequence>

        <Sequence from={sec4Start} durationInFrames={sec4Dur}>
          <SlidingScene
            durationInFrames={sec4Dur}
            transitionFrames={GUIDE_TRANSITION_FRAMES}
            slideIn
          >
            <Section4Troubleshoot />
          </SlidingScene>
        </Sequence>
      </AbsoluteFill>
    </GuideProvider>
  );
};

export const GuideFullVideo = ({ withBgm = false }) => {
  const sec1Dur = GUIDE_TIMINGS.section1.durationInFrames;
  const sec2Dur = GUIDE_TIMINGS.section2.durationInFrames;
  const sec3Dur = GUIDE_TIMINGS.section3.durationInFrames;
  const sec4Dur = GUIDE_TIMINGS.section4.durationInFrames;
  const sec5Dur = GUIDE_TIMINGS.section5.durationInFrames;
  const sec2Start = sec1Dur - GUIDE_TRANSITION_FRAMES;
  const sec3Start = sec2Start + sec2Dur - GUIDE_TRANSITION_FRAMES;
  const sec4Start = sec3Start + sec3Dur - GUIDE_TRANSITION_FRAMES;
  const sec5Start = sec4Start + sec4Dur - GUIDE_TRANSITION_FRAMES;

  return (
    <GuideProvider withBgm={withBgm}>
      <AbsoluteFill style={{ backgroundColor: '#06050d', overflow: 'hidden' }}>
        <Sequence from={0} durationInFrames={sec1Dur}>
          <SlidingScene
            durationInFrames={sec1Dur}
            transitionFrames={GUIDE_TRANSITION_FRAMES}
            slideOut
          >
            <Section1Intro />
          </SlidingScene>
        </Sequence>

        <Sequence from={sec2Start} durationInFrames={sec2Dur}>
          <SlidingScene
            durationInFrames={sec2Dur}
            transitionFrames={GUIDE_TRANSITION_FRAMES}
            slideIn
            slideOut
          >
            <Section2Install />
          </SlidingScene>
        </Sequence>

        <Sequence from={sec3Start} durationInFrames={sec3Dur}>
          <SlidingScene
            durationInFrames={sec3Dur}
            transitionFrames={GUIDE_TRANSITION_FRAMES}
            slideIn
            slideOut
          >
            <Section3QuickStart />
          </SlidingScene>
        </Sequence>

        <Sequence from={sec4Start} durationInFrames={sec4Dur}>
          <SlidingScene
            durationInFrames={sec4Dur}
            transitionFrames={GUIDE_TRANSITION_FRAMES}
            slideIn
            slideOut
          >
            <Section4Troubleshoot />
          </SlidingScene>
        </Sequence>

        <Sequence from={sec5Start} durationInFrames={sec5Dur}>
          <SlidingScene
            durationInFrames={sec5Dur}
            transitionFrames={GUIDE_TRANSITION_FRAMES}
            slideIn
          >
            <Section5Outro />
          </SlidingScene>
        </Sequence>
      </AbsoluteFill>
    </GuideProvider>
  );
};
