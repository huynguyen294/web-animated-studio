import React from 'react';
import {
  AbsoluteFill,
  Img,
  interpolate,
  staticFile,
  useCurrentFrame,
} from 'remotion';
import { ArrowDown, GitBranch, Globe, Package } from 'lucide-react';
import { BackgroundCanvas } from '../../components/legacy/BackgroundCanvas.jsx';
import {
  GuideCaptions,
  GuideSectionAudio,
  GuideStandaloneBgm,
} from './GuideContext.jsx';
import { GUIDE_SECTIONS } from './guideData.js';

const DOWNLOAD_CHANNELS = [
  {
    id: 'marketplace',
    title: 'VS Code Marketplace',
    subtitle: 'Search "AI Artifacts" in Extensions',
    tag: 'huynguyen294.ai-artifacts',
    accent: '#38bdf8',
    activeStart: 60,
    activeEnd: 104,
    Icon: Package,
  },
  {
    id: 'openvsx',
    title: 'Open VSX',
    subtitle: 'Cursor · Windsurf · Antigravity · VSCodium',
    tag: 'open-vsx.org',
    accent: '#fbbf24',
    activeStart: 104,
    activeEnd: 131,
    Icon: Globe,
  },
  {
    id: 'github',
    title: 'GitHub',
    subtitle: 'Source Code · .vsix Releases · Issues',
    tag: 'github.com',
    accent: '#34d399',
    activeStart: 131,
    activeEnd: 168,
    Icon: GitBranch,
  },
];

export const Section5Outro = ({ withBgm = false }) => {
  const frame = useCurrentFrame();
  const { audio, captions } = GUIDE_SECTIONS.section5;

  const isAllLit = frame >= 168;
  const stripPhase =
    frame >= 236 ? 'thanks' : frame >= 168 ? 'links' : 'idle';
  const stripAccent =
    stripPhase === 'thanks'
      ? '#34d399'
      : stripPhase === 'links'
      ? '#fbbf24'
      : 'rgba(148, 163, 184, 0.35)';
  const stripTextColor =
    stripPhase === 'thanks'
      ? '#34d399'
      : stripPhase === 'links'
      ? '#fef3c7'
      : '#cbd5e1';

  return (
    <AbsoluteFill style={{ backgroundColor: '#06050d' }}>
      <BackgroundCanvas />
      <GuideStandaloneBgm withBgm={withBgm} />
      <GuideSectionAudio audio={audio} />

      <AbsoluteFill
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          paddingBottom: 120,
          paddingLeft: 120,
          paddingRight: 120,
        }}
      >
        {/* Brand Header */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 24,
            marginBottom: 48,
          }}
        >
          <Img
            src={staticFile('ai-artifacts-icon.png')}
            style={{
              width: 78,
              height: 78,
              borderRadius: 18,
              border: '1.5px solid rgba(148, 163, 184, 0.25)',
              boxShadow: '0 12px 32px rgba(0, 0, 0, 0.45)',
            }}
          />
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
              <span
                style={{
                  fontSize: 56,
                  fontWeight: 900,
                  lineHeight: 1.05,
                  letterSpacing: '-0.025em',
                  color: '#f8fafc',
                }}
              >
                AI Artifacts
              </span>
              <span
                style={{
                  padding: '6px 14px',
                  borderRadius: 9999,
                  backgroundColor: 'rgba(52, 211, 153, 0.12)',
                  border: '1.5px solid rgba(52, 211, 153, 0.48)',
                  color: '#34d399',
                  fontSize: 15,
                  fontWeight: 800,
                  letterSpacing: '0.1em',
                  fontFamily: "'JetBrains Mono', Consolas, monospace",
                }}
              >
                OPEN SOURCE · MIT
              </span>
            </div>
            <span
              style={{
                fontSize: 24,
                fontWeight: 500,
                color: '#94a3b8',
              }}
            >
              Download &amp; Install
            </span>
          </div>
        </div>

        {/* 3 Download Channel Cards */}
        <div
          style={{
            display: 'flex',
            alignItems: 'stretch',
            gap: 28,
            width: '100%',
            maxWidth: 1460,
          }}
        >
          {DOWNLOAD_CHANNELS.map((channel) => {
            const { Icon } = channel;
            const isSpotlight =
              frame >= channel.activeStart && frame < channel.activeEnd;

            const spotlightLift = isSpotlight
              ? interpolate(
                  frame,
                  [channel.activeStart, channel.activeStart + 8],
                  [0, -4],
                  { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
                )
              : 0;

            const borderColor = isSpotlight
              ? channel.accent
              : isAllLit
              ? `${channel.accent}88`
              : 'rgba(148, 163, 184, 0.22)';

            const bgColor = isSpotlight
              ? 'rgba(15, 23, 42, 0.92)'
              : 'rgba(15, 23, 42, 0.72)';

            return (
              <div
                key={channel.id}
                style={{
                  flex: 1,
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  gap: 22,
                  padding: '30px 32px',
                  borderRadius: 18,
                  backgroundColor: bgColor,
                  border: `2.5px solid ${borderColor}`,
                  transform: `translateY(${spotlightLift}px)`,
                  boxShadow: isSpotlight
                    ? `0 16px 36px rgba(0, 0, 0, 0.5), 0 0 24px ${channel.accent}22`
                    : '0 10px 28px rgba(0, 0, 0, 0.4)',
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                  }}
                >
                  <div
                    style={{
                      width: 54,
                      height: 54,
                      borderRadius: 14,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      backgroundColor: `${channel.accent}1a`,
                      border: `1.5px solid ${channel.accent}55`,
                    }}
                  >
                    <Icon size={28} color={channel.accent} strokeWidth={2.2} />
                  </div>

                  <span
                    style={{
                      padding: '5px 12px',
                      borderRadius: 6,
                      backgroundColor: 'rgba(10, 12, 22, 0.85)',
                      border: `1px solid ${channel.accent}44`,
                      color: channel.accent,
                      fontSize: 14,
                      fontWeight: 700,
                      fontFamily: "'JetBrains Mono', Consolas, monospace",
                    }}
                  >
                    {channel.tag}
                  </span>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                  <div
                    style={{
                      fontSize: 30,
                      fontWeight: 800,
                      letterSpacing: '-0.015em',
                      color: '#f8fafc',
                    }}
                  >
                    {channel.title}
                  </div>
                  <div
                    style={{
                      fontSize: 20,
                      fontWeight: 500,
                      lineHeight: 1.4,
                      color: '#cbd5e1',
                    }}
                  >
                    {channel.subtitle}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Description Strip */}
        <div
          style={{
            marginTop: 42,
            display: 'inline-flex',
            alignItems: 'center',
            gap: 12,
            padding: '14px 28px',
            borderRadius: 9999,
            backgroundColor: 'rgba(15, 23, 42, 0.82)',
            border: `2px solid ${stripAccent}`,
          }}
        >
          <ArrowDown
            size={22}
            color={stripPhase === 'idle' ? '#94a3b8' : stripAccent}
            strokeWidth={2.4}
          />
          <span
            style={{
              fontSize: 22,
              fontWeight: 700,
              color: stripTextColor,
              letterSpacing: '-0.01em',
            }}
          >
            All install links are in the description below
          </span>
        </div>
      </AbsoluteFill>

      <GuideCaptions captions={captions} />
    </AbsoluteFill>
  );
};
