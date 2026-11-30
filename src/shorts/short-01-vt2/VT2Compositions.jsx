import React from 'react';
import { Series } from 'remotion';
import { VT2Provider } from './VT2Context.jsx';
import { VT2_TIMINGS } from './vt2Data.js';
import { Section1PlanOutsideChat } from './Section1PlanOutsideChat.jsx';
import { Section2KeepContext } from './Section2KeepContext.jsx';
import { Section3ProceedToCode } from './Section3ProceedToCode.jsx';
import { Section4ClosingScreen } from './Section4ClosingScreen.jsx';

const withVT2Provider = (Component) => ({
  withBgm = false,
  frameOffset = 0,
}) => (
  <VT2Provider withBgm={withBgm} frameOffset={frameOffset}>
    <Component />
  </VT2Provider>
);

export const VT2Section1 = withVT2Provider(Section1PlanOutsideChat);
export const VT2Section2 = withVT2Provider(Section2KeepContext);
export const VT2Section3 = withVT2Provider(Section3ProceedToCode);
export const VT2Section4 = withVT2Provider(Section4ClosingScreen);

export const VT2PreviewSec1ToSec2 = ({ withBgm = false }) => {
  return (
    <VT2Provider withBgm={withBgm}>
      <Series>
        <Series.Sequence durationInFrames={VT2_TIMINGS.section1.durationInFrames}>
          <Section1PlanOutsideChat />
        </Series.Sequence>
        <Series.Sequence durationInFrames={VT2_TIMINGS.section2.durationInFrames}>
          <Section2KeepContext />
        </Series.Sequence>
      </Series>
    </VT2Provider>
  );
};

export const VT2PreviewSec1ToSec3 = ({ withBgm = false }) => {
  return (
    <VT2Provider withBgm={withBgm}>
      <Series>
        <Series.Sequence durationInFrames={VT2_TIMINGS.section1.durationInFrames}>
          <Section1PlanOutsideChat />
        </Series.Sequence>
        <Series.Sequence durationInFrames={VT2_TIMINGS.section2.durationInFrames}>
          <Section2KeepContext />
        </Series.Sequence>
        <Series.Sequence durationInFrames={VT2_TIMINGS.section3.durationInFrames}>
          <Section3ProceedToCode />
        </Series.Sequence>
      </Series>
    </VT2Provider>
  );
};

export const VT2FullVideo = ({ withBgm = false }) => {
  return (
    <VT2Provider withBgm={withBgm}>
      <Series>
        <Series.Sequence durationInFrames={VT2_TIMINGS.section1.durationInFrames}>
          <Section1PlanOutsideChat />
        </Series.Sequence>
        <Series.Sequence durationInFrames={VT2_TIMINGS.section2.durationInFrames}>
          <Section2KeepContext />
        </Series.Sequence>
        <Series.Sequence durationInFrames={VT2_TIMINGS.section3.durationInFrames}>
          <Section3ProceedToCode />
        </Series.Sequence>
        <Series.Sequence durationInFrames={VT2_TIMINGS.section4.durationInFrames}>
          <Section4ClosingScreen />
        </Series.Sequence>
      </Series>
    </VT2Provider>
  );
};
