import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { KineticWordLine } from './KineticWordLine.jsx';
import { ElevatedBulletRow } from './ElevatedBulletRow.jsx';
import { FloatingLogoDisc } from './FloatingLogoDisc.jsx';
import { SparkStarIcon } from './SparkStarIcon.jsx';

const KineticWordLineDemo = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', padding: '0 64px' }}>
      <KineticWordLine
        fontSize={64}
        localFrame={frame}
        words={[
          { text: 'Plans', at: 0, bold: true },
          { text: 'live', at: 6 },
          { text: 'outside', at: 12, bold: true, accent: true },
          { text: 'the chat', at: 18, box: true, elevatedDark: true },
        ]}
      />
    </AbsoluteFill>
  );
};

const ElevatedBulletRowDemo = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
        <ElevatedBulletRow text="Preview Markdown" at={0} localFrame={frame} />
        <ElevatedBulletRow text="Comment inline" at={10} localFrame={frame} />
        <ElevatedBulletRow text="Refine in place" at={20} localFrame={frame} />
      </div>
    </AbsoluteFill>
  );
};

const FloatingLogoDiscDemo = () => (
  <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center' }}>
    <FloatingLogoDisc size={236} style={{ position: 'relative' }}>
      <SparkStarIcon size={150} />
    </FloatingLogoDisc>
  </AbsoluteFill>
);

export const SHARED_CATALOG = [
  { id: 'background', label: 'Background', durationInFrames: 90, Demo: () => null },
  {
    id: 'kinetic-word-line',
    label: 'KineticWordLine',
    durationInFrames: 90,
    Demo: KineticWordLineDemo,
  },
  {
    id: 'elevated-bullet-row',
    label: 'ElevatedBulletRow',
    durationInFrames: 90,
    Demo: ElevatedBulletRowDemo,
  },
  {
    id: 'floating-logo-disc',
    label: 'FloatingLogoDisc',
    durationInFrames: 90,
    Demo: FloatingLogoDiscDemo,
  },
];
