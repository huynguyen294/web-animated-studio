import React from 'react';
import { Composition, Folder, Series } from 'remotion';
import { Section1Hook } from './shorts/short-01/Section1Hook.jsx';
import { Section2ExtensionReveal } from './shorts/short-01/Section2ExtensionReveal.jsx';
import { Section3UnderTheHood } from './shorts/short-01/Section3UnderTheHood.jsx';
import { Section4Installation } from './shorts/short-01/Section4Installation.jsx';
import { Section5FullDemo } from './shorts/short-01/Section5FullDemo.jsx';
import { Section6BonusTeaser } from './shorts/short-01/Section6BonusTeaser.jsx';
import { Section7CallToAction } from './shorts/short-01/Section7CallToAction.jsx';
import { LocaleProvider } from './shorts/short-01/locales/LocaleContext.jsx';
import { getShort1Locale } from './shorts/short-01/locales/index.js';
import { Section1HookV2 } from './shorts/short-01-v2/Section1HookV2.jsx';
import { Section2ExtensionRevealV2 } from './shorts/short-01-v2/Section2ExtensionRevealV2.jsx';
import { Section3UnderTheHoodV2 } from './shorts/short-01-v2/Section3UnderTheHoodV2.jsx';
import {
  VT1FullVideo,
  VT1PreviewSec1ToSec2,
  VT1Section1,
  VT1Section2,
  VT1Section3,
} from './shorts/short-01-vt1/VT1Compositions.jsx';
import { VT1_TIMINGS, VT1_TOTAL_FRAMES } from './shorts/short-01-vt1/vt1Data.js';
import {
  VT2FullVideo,
  VT2PreviewSec1ToSec2,
  VT2PreviewSec1ToSec3,
  VT2Section1,
  VT2Section2,
  VT2Section3,
  VT2Section4,
} from './shorts/short-01-vt2/VT2Compositions.jsx';
import {
  VT2_SEC1_TO_SEC2_FRAMES,
  VT2_SEC1_TO_SEC3_FRAMES,
  VT2_TIMINGS,
  VT2_TOTAL_FRAMES,
} from './shorts/short-01-vt2/vt2Data.js';
import {
  VT3FullVideo,
  VT3PreviewSec1ToSec2,
  VT3Section1,
  VT3Section2,
  VT3Section3,
  VT3Section4,
  VT3Section5,
} from './shorts/short-01-vt3/VT3Compositions.jsx';
import {
  VT3_SEC1_TO_SEC2_FRAMES,
  VT3_TIMINGS,
  VT3_TOTAL_FRAMES,
} from './shorts/short-01-vt3/vt3Data.js';
import {
  GuideFullVideo,
  GuidePreviewSec1ToSec2,
  GuidePreviewSec1ToSec3,
  GuidePreviewSec1ToSec4,
  GuideSection1,
  GuideSection2,
  GuideSection3,
  GuideSection4,
  GuideSection5,
} from './guides/installation-guide/GuideCompositions.jsx';
import {
  GUIDE_SEC1_TO_SEC2_FRAMES,
  GUIDE_SEC1_TO_SEC3_FRAMES,
  GUIDE_SEC1_TO_SEC4_FRAMES,
  GUIDE_TIMINGS,
  GUIDE_TOTAL_FRAMES,
} from './guides/installation-guide/guideData.js';

const getTimings = (props) => getShort1Locale(props?.lang).timings;

/**
 * Wraps a standalone Short 1 section with LocaleProvider so render props control BGM uniformly.
 */
const withShort1Locale = (Component) => ({
  lang = 'en',
  withBgm = false,
  ...props
}) => (
  <LocaleProvider
    lang={lang}
    withBgm={withBgm}
    frameOffset={props.frameOffset ?? 0}
  >
    <Component lang={lang} {...props} />
  </LocaleProvider>
);

const Short1Section1 = withShort1Locale(Section1Hook);
const Short1Section2 = withShort1Locale(Section2ExtensionReveal);
const Short1Section3 = withShort1Locale(Section3UnderTheHood);
const Short1Section4 = withShort1Locale(Section4Installation);
const Short1Section5 = withShort1Locale(Section5FullDemo);
const Short1Section6 = withShort1Locale(Section6BonusTeaser);
const Short1Section7 = withShort1Locale(Section7CallToAction);

const Short1PreviewSec1ToSec2 = ({ lang = 'en', withBgm = false }) => {
  const { timings } = getShort1Locale(lang);

  return (
    <LocaleProvider lang={lang} withBgm={withBgm}>
      <Series>
        <Series.Sequence durationInFrames={timings.section1.durationInFrames}>
          <Section1Hook frameOffset={0} />
        </Series.Sequence>
        <Series.Sequence durationInFrames={timings.section2.durationInFrames}>
          <Section2ExtensionReveal />
        </Series.Sequence>
      </Series>
    </LocaleProvider>
  );
};

const Short1PreviewSec1ToSec3 = ({ lang = 'en', withBgm = false }) => {
  const { timings } = getShort1Locale(lang);

  return (
    <LocaleProvider lang={lang} withBgm={withBgm}>
      <Series>
        <Series.Sequence durationInFrames={timings.section1.durationInFrames}>
          <Section1Hook frameOffset={0} />
        </Series.Sequence>
        <Series.Sequence durationInFrames={timings.section2.durationInFrames}>
          <Section2ExtensionReveal />
        </Series.Sequence>
        <Series.Sequence durationInFrames={timings.section3.durationInFrames}>
          <Section3UnderTheHood />
        </Series.Sequence>
      </Series>
    </LocaleProvider>
  );
};

const Short1PreviewSec1ToSec4 = ({ lang = 'en', withBgm = false }) => {
  const { timings } = getShort1Locale(lang);

  return (
    <LocaleProvider lang={lang} withBgm={withBgm}>
      <Series>
        <Series.Sequence durationInFrames={timings.section1.durationInFrames}>
          <Section1Hook frameOffset={0} />
        </Series.Sequence>
        <Series.Sequence durationInFrames={timings.section2.durationInFrames}>
          <Section2ExtensionReveal />
        </Series.Sequence>
        <Series.Sequence durationInFrames={timings.section3.durationInFrames}>
          <Section3UnderTheHood />
        </Series.Sequence>
        <Series.Sequence durationInFrames={timings.section4.durationInFrames}>
          <Section4Installation />
        </Series.Sequence>
      </Series>
    </LocaleProvider>
  );
};

const Short1PreviewSec1ToSec5 = ({ lang = 'en', withBgm = false }) => {
  const { timings } = getShort1Locale(lang);

  return (
    <LocaleProvider lang={lang} withBgm={withBgm}>
      <Series>
        <Series.Sequence durationInFrames={timings.section1.durationInFrames}>
          <Section1Hook frameOffset={0} />
        </Series.Sequence>
        <Series.Sequence durationInFrames={timings.section2.durationInFrames}>
          <Section2ExtensionReveal />
        </Series.Sequence>
        <Series.Sequence durationInFrames={timings.section3.durationInFrames}>
          <Section3UnderTheHood />
        </Series.Sequence>
        <Series.Sequence durationInFrames={timings.section4.durationInFrames}>
          <Section4Installation />
        </Series.Sequence>
        <Series.Sequence durationInFrames={timings.section5?.durationInFrames ?? 1392}>
          <Section5FullDemo lang={lang} />
        </Series.Sequence>
      </Series>
    </LocaleProvider>
  );
};

const Short1FullVideoSec1ToSec7 = ({ lang = 'en', withBgm = false }) => {
  const { timings } = getShort1Locale(lang);
  const sec7Duration = timings.section7?.durationInFrames ?? SECTION7_DURATION;

  return (
    <LocaleProvider lang={lang} withBgm={withBgm}>
      <Series>
        <Series.Sequence durationInFrames={timings.section1.durationInFrames}>
          <Section1Hook frameOffset={0} />
        </Series.Sequence>
        <Series.Sequence durationInFrames={timings.section2.durationInFrames}>
          <Section2ExtensionReveal />
        </Series.Sequence>
        <Series.Sequence durationInFrames={timings.section3.durationInFrames}>
          <Section3UnderTheHood />
        </Series.Sequence>
        <Series.Sequence durationInFrames={timings.section4.durationInFrames}>
          <Section4Installation />
        </Series.Sequence>
        <Series.Sequence durationInFrames={timings.section5?.durationInFrames ?? 1392}>
          <Section5FullDemo lang={lang} />
        </Series.Sequence>
        <Series.Sequence durationInFrames={timings.section6.durationInFrames}>
          <Section6BonusTeaser frameOffset={0} />
        </Series.Sequence>
        <Series.Sequence durationInFrames={sec7Duration}>
          <Section7CallToAction />
        </Series.Sequence>
      </Series>
    </LocaleProvider>
  );
};

const SECTION7_DURATION = 330;

const Short1PreviewSec6ToSec7 = ({ lang = 'en', withBgm = false }) => {
  const { timings } = getShort1Locale(lang);
  const sec7Duration = timings.section7?.durationInFrames ?? SECTION7_DURATION;

  return (
    <LocaleProvider lang={lang} withBgm={withBgm}>
      <Series>
        <Series.Sequence durationInFrames={timings.section6.durationInFrames}>
          <Section6BonusTeaser frameOffset={0} />
        </Series.Sequence>
        <Series.Sequence durationInFrames={sec7Duration}>
          <Section7CallToAction />
        </Series.Sequence>
      </Series>
    </LocaleProvider>
  );
};

const Short1V2PreviewSec1ToSec3 = () => {
  return (
    <Series>
      <Series.Sequence durationInFrames={450}>
        <Section1HookV2 />
      </Series.Sequence>
      <Series.Sequence durationInFrames={150}>
        <Section2ExtensionRevealV2 />
      </Series.Sequence>
      <Series.Sequence durationInFrames={540}>
        <Section3UnderTheHoodV2 />
      </Series.Sequence>
    </Series>
  );
};

export const RemotionRoot = () => {
  return (
    <>
      <Folder name="Short-01-VT3-Dark-SaaS">
        <Composition
          id="VT3-Full-Video"
          component={VT3FullVideo}
          durationInFrames={VT3_TOTAL_FRAMES}
          fps={30}
          width={1080}
          height={1920}
        />

        <Composition
          id="VT3-Preview-Sec1-to-Sec2"
          component={VT3PreviewSec1ToSec2}
          durationInFrames={VT3_SEC1_TO_SEC2_FRAMES}
          fps={30}
          width={1080}
          height={1920}
        />

        <Composition
          id="VT3-Section1-Hook"
          component={VT3Section1}
          durationInFrames={VT3_TIMINGS.section1.durationInFrames}
          fps={30}
          width={1080}
          height={1920}
        />

        <Composition
          id="VT3-Section2-MarketGap"
          component={VT3Section2}
          durationInFrames={VT3_TIMINGS.section2.durationInFrames}
          fps={30}
          width={1080}
          height={1920}
        />

        <Composition
          id="VT3-Section3-Reveal"
          component={VT3Section3}
          durationInFrames={VT3_TIMINGS.section3.durationInFrames}
          fps={30}
          width={1080}
          height={1920}
        />

        <Composition
          id="VT3-Section4-SameWorkflow"
          component={VT3Section4}
          durationInFrames={VT3_TIMINGS.section4.durationInFrames}
          fps={30}
          width={1080}
          height={1920}
        />

        <Composition
          id="VT3-Section5-OutsideChatLoop"
          component={VT3Section5}
          durationInFrames={VT3_TIMINGS.section5.durationInFrames}
          fps={30}
          width={1080}
          height={1920}
        />
      </Folder>

      <Folder name="Guide-01-Installation-Guide">
        <Composition
          id="Guide-Full-Video"
          component={GuideFullVideo}
          durationInFrames={GUIDE_TOTAL_FRAMES}
          fps={30}
          width={1920}
          height={1080}
          defaultProps={{ withBgm: true }}
        />

        <Composition
          id="Guide-Preview-Sec1-to-Sec4"
          component={GuidePreviewSec1ToSec4}
          durationInFrames={GUIDE_SEC1_TO_SEC4_FRAMES}
          fps={30}
          width={1920}
          height={1080}
          defaultProps={{ withBgm: false }}
        />

        <Composition
          id="Guide-Preview-Sec1-to-Sec3"
          component={GuidePreviewSec1ToSec3}
          durationInFrames={GUIDE_SEC1_TO_SEC3_FRAMES}
          fps={30}
          width={1920}
          height={1080}
          defaultProps={{ withBgm: false }}
        />

        <Composition
          id="Guide-Preview-Sec1-to-Sec2"
          component={GuidePreviewSec1ToSec2}
          durationInFrames={GUIDE_SEC1_TO_SEC2_FRAMES}
          fps={30}
          width={1920}
          height={1080}
          defaultProps={{ withBgm: false }}
        />

        <Composition
          id="Guide-Section1-Intro"
          component={GuideSection1}
          durationInFrames={GUIDE_TIMINGS.section1.durationInFrames}
          fps={30}
          width={1920}
          height={1080}
          defaultProps={{ withBgm: false }}
        />

        <Composition
          id="Guide-Section2-Install"
          component={GuideSection2}
          durationInFrames={GUIDE_TIMINGS.section2.durationInFrames}
          fps={30}
          width={1920}
          height={1080}
          defaultProps={{ withBgm: false }}
        />

        <Composition
          id="Guide-Section3-QuickStart"
          component={GuideSection3}
          durationInFrames={GUIDE_TIMINGS.section3.durationInFrames}
          fps={30}
          width={1920}
          height={1080}
          defaultProps={{ withBgm: false }}
        />

        <Composition
          id="Guide-Section4-Troubleshoot"
          component={GuideSection4}
          durationInFrames={GUIDE_TIMINGS.section4.durationInFrames}
          fps={30}
          width={1920}
          height={1080}
          defaultProps={{ withBgm: false }}
        />

        <Composition
          id="Guide-Section5-Outro"
          component={GuideSection5}
          durationInFrames={GUIDE_TIMINGS.section5.durationInFrames}
          fps={30}
          width={1920}
          height={1080}
          defaultProps={{ withBgm: false }}
        />
      </Folder>

      <Folder name="Short-01-VT2-How-To-Plan-Better">
        <Composition
          id="VT2-Full-Video"
          component={VT2FullVideo}
          durationInFrames={VT2_TOTAL_FRAMES}
          fps={30}
          width={1080}
          height={1920}
          defaultProps={{ withBgm: true }}
        />

        <Composition
          id="VT2-Preview-Sec1-to-Sec3"
          component={VT2PreviewSec1ToSec3}
          durationInFrames={VT2_SEC1_TO_SEC3_FRAMES}
          fps={30}
          width={1080}
          height={1920}
          defaultProps={{ withBgm: false }}
        />

        <Composition
          id="VT2-Preview-Sec1-to-Sec2"
          component={VT2PreviewSec1ToSec2}
          durationInFrames={VT2_SEC1_TO_SEC2_FRAMES}
          fps={30}
          width={1080}
          height={1920}
          defaultProps={{ withBgm: false }}
        />

        <Composition
          id="VT2-Section1-PlanOutsideChat"
          component={VT2Section1}
          durationInFrames={VT2_TIMINGS.section1.durationInFrames}
          fps={30}
          width={1080}
          height={1920}
          defaultProps={{ withBgm: false }}
        />

        <Composition
          id="VT2-Section2-KeepContext"
          component={VT2Section2}
          durationInFrames={VT2_TIMINGS.section2.durationInFrames}
          fps={30}
          width={1080}
          height={1920}
          defaultProps={{ withBgm: false }}
        />

        <Composition
          id="VT2-Section3-ProceedToCode"
          component={VT2Section3}
          durationInFrames={VT2_TIMINGS.section3.durationInFrames}
          fps={30}
          width={1080}
          height={1920}
          defaultProps={{ withBgm: false }}
        />

        <Composition
          id="VT2-Section4-ClosingScreen"
          component={VT2Section4}
          durationInFrames={VT2_TIMINGS.section4.durationInFrames}
          fps={30}
          width={1080}
          height={1920}
          defaultProps={{ withBgm: false }}
        />
      </Folder>

      <Folder name="Short-01-VT1-Artifact-La-Gi">
        <Composition
          id="VT1-Full-Video"
          component={VT1FullVideo}
          durationInFrames={VT1_TOTAL_FRAMES}
          fps={30}
          width={1080}
          height={1920}
          defaultProps={{ withBgm: true }}
        />

        <Composition
          id="VT1-Preview-Sec1-to-Sec2"
          component={VT1PreviewSec1ToSec2}
          durationInFrames={
            VT1_TIMINGS.section1.durationInFrames +
            VT1_TIMINGS.section2.durationInFrames
          }
          fps={30}
          width={1080}
          height={1920}
          defaultProps={{ withBgm: false }}
        />

        <Composition
          id="VT1-Section1-WhatIsArtifact"
          component={VT1Section1}
          durationInFrames={VT1_TIMINGS.section1.durationInFrames}
          fps={30}
          width={1080}
          height={1920}
          defaultProps={{ withBgm: false }}
        />

        <Composition
          id="VT1-Section2-WhyYouNeedIt"
          component={VT1Section2}
          durationInFrames={VT1_TIMINGS.section2.durationInFrames}
          fps={30}
          width={1080}
          height={1920}
          defaultProps={{ withBgm: false }}
        />

        <Composition
          id="VT1-Section3-HowToUse"
          component={VT1Section3}
          durationInFrames={VT1_TIMINGS.section3.durationInFrames}
          fps={30}
          width={1080}
          height={1920}
          defaultProps={{ withBgm: false }}
        />
      </Folder>

      <Folder name="Short-01-Artifact-Review">
        <Composition
          id="Short1-Full-Video-Sec1-to-Sec7"
          component={Short1FullVideoSec1ToSec7}
          durationInFrames={5312}
          fps={30}
          width={1080}
          height={1920}
          defaultProps={{ lang: 'en', withBgm: false }}
          calculateMetadata={({ props }) => {
            const t = getTimings(props);
            return {
              durationInFrames:
                t.section1.durationInFrames +
                t.section2.durationInFrames +
                t.section3.durationInFrames +
                t.section4.durationInFrames +
                (t.section5?.durationInFrames ?? 1392) +
                t.section6.durationInFrames +
                (t.section7?.durationInFrames ?? SECTION7_DURATION),
            };
          }}
        />

        <Composition
          id="Short1-Preview-Sec1-to-Sec5"
          component={Short1PreviewSec1ToSec5}
          durationInFrames={4112}
          fps={30}
          width={1080}
          height={1920}
          defaultProps={{ lang: 'en', withBgm: false }}
          calculateMetadata={({ props }) => {
            const t = getTimings(props);
            return {
              durationInFrames:
                t.section1.durationInFrames +
                t.section2.durationInFrames +
                t.section3.durationInFrames +
                t.section4.durationInFrames +
                (t.section5?.durationInFrames ?? 1392),
            };
          }}
        />

        <Composition
          id="Short1-Section5-FullDemo"
          component={Short1Section5}
          durationInFrames={1392}
          fps={30}
          width={1080}
          height={1920}
          defaultProps={{ lang: 'en', withBgm: false }}
          calculateMetadata={({ props }) => ({
            durationInFrames:
              getTimings(props).section5?.durationInFrames ?? 1392,
          })}
        />

        <Composition
          id="Short1-Preview-Sec1-to-Sec4"
          component={Short1PreviewSec1ToSec4}
          durationInFrames={2235}
          fps={30}
          width={1080}
          height={1920}
          defaultProps={{ lang: 'en', withBgm: false }}
          calculateMetadata={({ props }) => {
            const t = getTimings(props);
            return {
              durationInFrames:
                t.section1.durationInFrames +
                t.section2.durationInFrames +
                t.section3.durationInFrames +
                t.section4.durationInFrames,
            };
          }}
        />

        <Composition
          id="Short1-Preview-Sec6-to-Sec7"
          component={Short1PreviewSec6ToSec7}
          durationInFrames={1190}
          fps={30}
          width={1080}
          height={1920}
          defaultProps={{ lang: 'en', withBgm: false }}
          calculateMetadata={({ props }) => {
            const t = getTimings(props);
            return {
              durationInFrames:
                t.section6.durationInFrames +
                (t.section7?.durationInFrames ?? SECTION7_DURATION),
            };
          }}
        />

        <Composition
          id="Short1-Preview-Sec1-to-Sec3"
          component={Short1PreviewSec1ToSec3}
          durationInFrames={1755}
          fps={30}
          width={1080}
          height={1920}
          defaultProps={{ lang: 'en', withBgm: false }}
          calculateMetadata={({ props }) => {
            const t = getTimings(props);
            return {
              durationInFrames:
                t.section1.durationInFrames +
                t.section2.durationInFrames +
                t.section3.durationInFrames,
            };
          }}
        />

        <Composition
          id="Short1-Preview-Sec1-to-Sec2"
          component={Short1PreviewSec1ToSec2}
          durationInFrames={1050}
          fps={30}
          width={1080}
          height={1920}
          defaultProps={{ lang: 'en', withBgm: false }}
          calculateMetadata={({ props }) => {
            const t = getTimings(props);
            return {
              durationInFrames:
                t.section1.durationInFrames + t.section2.durationInFrames,
            };
          }}
        />

        <Composition
          id="Short1-Section1-Hook"
          component={Short1Section1}
          durationInFrames={690}
          fps={30}
          width={1080}
          height={1920}
          defaultProps={{ frameOffset: 0, lang: 'en', withBgm: false }}
          calculateMetadata={({ props }) => ({
            durationInFrames: getTimings(props).section1.durationInFrames,
          })}
        />

        <Composition
          id="Short1-Section2-ExtensionReveal"
          component={Short1Section2}
          durationInFrames={360}
          fps={30}
          width={1080}
          height={1920}
          defaultProps={{ lang: 'en', withBgm: false }}
          calculateMetadata={({ props }) => ({
            durationInFrames: getTimings(props).section2.durationInFrames,
          })}
        />

        <Composition
          id="Short1-Section3-UnderTheHood"
          component={Short1Section3}
          durationInFrames={705}
          fps={30}
          width={1080}
          height={1920}
          defaultProps={{ frameOffset: 0, lang: 'en', withBgm: false }}
          calculateMetadata={({ props }) => ({
            durationInFrames: getTimings(props).section3.durationInFrames,
          })}
        />

        <Composition
          id="Short1-Section4-Installation"
          component={Short1Section4}
          durationInFrames={480}
          fps={30}
          width={1080}
          height={1920}
          defaultProps={{ lang: 'en', withBgm: false }}
          calculateMetadata={({ props }) => ({
            durationInFrames: getTimings(props).section4.durationInFrames,
          })}
        />

        <Composition
          id="Short1-Section6-BonusTeaser"
          component={Short1Section6}
          durationInFrames={860}
          fps={30}
          width={1080}
          height={1920}
          defaultProps={{ frameOffset: 0, lang: 'en', withBgm: false }}
          calculateMetadata={({ props }) => ({
            durationInFrames: getTimings(props).section6.durationInFrames,
          })}
        />

        <Composition
          id="Short1-Section7-CallToAction"
          component={Short1Section7}
          durationInFrames={330}
          fps={30}
          width={1080}
          height={1920}
          defaultProps={{ lang: 'en', withBgm: false }}
          calculateMetadata={({ props }) => ({
            durationInFrames:
              getTimings(props).section7?.durationInFrames ?? SECTION7_DURATION,
          })}
        />

        <Composition
          id="Short1-Beat1-Preview"
          component={Short1Section1}
          durationInFrames={138}
          fps={30}
          width={1080}
          height={1920}
          defaultProps={{ frameOffset: 0, lang: 'en', withBgm: false }}
          calculateMetadata={({ props }) => {
            const beats = getTimings(props).section1.beats;
            return {
              durationInFrames: beats[1] - beats[0],
              props: { ...props, frameOffset: beats[0] },
            };
          }}
        />

        <Composition
          id="Short1-Beat2-Comments"
          component={Short1Section1}
          durationInFrames={156}
          fps={30}
          width={1080}
          height={1920}
          defaultProps={{ frameOffset: 138, lang: 'en', withBgm: false }}
          calculateMetadata={({ props }) => {
            const beats = getTimings(props).section1.beats;
            return {
              durationInFrames: beats[2] - beats[1],
              props: { ...props, frameOffset: beats[1] },
            };
          }}
        />

        <Composition
          id="Short1-Beat3-RefineInPlace"
          component={Short1Section1}
          durationInFrames={216}
          fps={30}
          width={1080}
          height={1920}
          defaultProps={{ frameOffset: 294, lang: 'en', withBgm: false }}
          calculateMetadata={({ props }) => {
            const beats = getTimings(props).section1.beats;
            return {
              durationInFrames: beats[3] - beats[2],
              props: { ...props, frameOffset: beats[2] },
            };
          }}
        />

        <Composition
          id="Short1-Beat4-Execute"
          component={Short1Section1}
          durationInFrames={180}
          fps={30}
          width={1080}
          height={1920}
          defaultProps={{ frameOffset: 510, lang: 'en', withBgm: false }}
          calculateMetadata={({ props }) => {
            const beats = getTimings(props).section1.beats;
            return {
              durationInFrames: beats[4] - beats[3],
              props: { ...props, frameOffset: beats[3] },
            };
          }}
        />
      </Folder>

      <Folder name="Short-01-V2-Experimental-Backup">
        <Composition
          id="Short1-V2-Preview-Sec1-to-Sec3"
          component={Short1V2PreviewSec1ToSec3}
          durationInFrames={1140}
          fps={30}
          width={1080}
          height={1920}
        />

        <Composition
          id="Short1-V2-Section1-Hook"
          component={Section1HookV2}
          durationInFrames={450}
          fps={30}
          width={1080}
          height={1920}
        />

        <Composition
          id="Short1-V2-Section2-ExtensionReveal"
          component={Section2ExtensionRevealV2}
          durationInFrames={150}
          fps={30}
          width={1080}
          height={1920}
        />

        <Composition
          id="Short1-V2-Section3-UnderTheHood"
          component={Section3UnderTheHoodV2}
          durationInFrames={540}
          fps={30}
          width={1080}
          height={1920}
        />
      </Folder>
    </>
  );
};
