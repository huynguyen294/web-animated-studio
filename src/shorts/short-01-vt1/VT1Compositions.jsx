import React from 'react';
import { Series } from 'remotion';
import { VT1Provider } from './VT1Context.jsx';
import { VT1_TIMINGS } from './vt1Data.js';
import { Section1WhatIsArtifact } from './Section1WhatIsArtifact.jsx';
import { Section2WhyYouNeedIt } from './Section2WhyYouNeedIt.jsx';
import { Section3HowToUse } from './Section3HowToUse.jsx';

const withVT1Provider = (Component) => ({
  withBgm = false,
  frameOffset = 0,
}) => (
  <VT1Provider withBgm={withBgm} frameOffset={frameOffset}>
    <Component />
  </VT1Provider>
);

export const VT1Section1 = withVT1Provider(Section1WhatIsArtifact);
export const VT1Section2 = withVT1Provider(Section2WhyYouNeedIt);
export const VT1Section3 = withVT1Provider(Section3HowToUse);

export const VT1PreviewSec1ToSec2 = ({ withBgm = false }) => {
  return (
    <VT1Provider withBgm={withBgm}>
      <Series>
        <Series.Sequence durationInFrames={VT1_TIMINGS.section1.durationInFrames}>
          <Section1WhatIsArtifact />
        </Series.Sequence>
        <Series.Sequence durationInFrames={VT1_TIMINGS.section2.durationInFrames}>
          <Section2WhyYouNeedIt />
        </Series.Sequence>
      </Series>
    </VT1Provider>
  );
};

export const VT1FullVideo = ({ withBgm = false }) => {
  return (
    <VT1Provider withBgm={withBgm}>
      <Series>
        <Series.Sequence durationInFrames={VT1_TIMINGS.section1.durationInFrames}>
          <Section1WhatIsArtifact />
        </Series.Sequence>
        <Series.Sequence durationInFrames={VT1_TIMINGS.section2.durationInFrames}>
          <Section2WhyYouNeedIt />
        </Series.Sequence>
        <Series.Sequence durationInFrames={VT1_TIMINGS.section3.durationInFrames}>
          <Section3HowToUse />
        </Series.Sequence>
      </Series>
    </VT1Provider>
  );
};
